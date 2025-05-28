"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter, usePathname } from "next/navigation";
import { checkIfUserHasSubscription, isNewUser, getUserSubscriptionStatus, getUserCompletedSessions } from "@/lib/db/prod";
import {FREE_STATION_COUNT, EXTENDED_STATION_LIMIT} from "@/lib/constants";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [authInitialized, setAuthInitialized] = useState(false);
  const router = useRouter();
  const path = usePathname();

  // routes
  const protectedRoutes = [
    "/modules",
    "/mocks",
    "/past-attempts",
    "/onboarding",
    "/results",
    "/new-station",
    "/studio"
  ];

  const adminRoutes = ["/dashboard", "/settings"];
  
  const publicPages = ["/", "/auth/login"];

   const getInitialSession = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setSession(session);
    setUser(session?.user ?? null);
    setAuthInitialized(true);
  };

  useEffect(() => {
  const { data: authListener } = supabase.auth.onAuthStateChange(
  async (event, session) => {
    console.log({ event });


    if (event === "INITIAL_SESSION") {
      setSession(session);
      setUser(session?.user?? null);
      setAuthInitialized(true);
      return;
    }


    if (event === "TOKEN_REFRESHED") {
      setSession(session);
      setUser(session?.user?? null);
      setAuthInitialized(true);
      return;
    }

    setSession(session);
    setUser(session?.user ?? null);

    // Check if it's a new user
    const newUser = await isNewUser(session?.user);

    if (newUser) {
      router.push("/onboarding");
      setAuthInitialized(true);
      return;
    }

    if (event === "SIGNED_IN" && !newUser) {
      const status = await getUserSubscriptionStatus(session?.user.id);
      const completed_stations = await getUserCompletedSessions(session?.user.id);

       if (status === "paid" || status === "tester") {
          router.push("/dashboard");
        } else if (
          status === "expired" ||
          (status === "trial"    && completed_stations.length > FREE_STATION_COUNT) ||
          (status === "extended" && completed_stations.length > EXTENDED_STATION_LIMIT)
        ) {
          router.push("/paywall");
        }


      setAuthInitialized(true);
    }
  }
);


    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

    // Route-guard that runs when path changes or authentication state changes
  useEffect(() => {
    if (!authInitialized) return; // Wait until authentication is ready

    const isProtected = protectedRoutes.includes(path);
    const isPublic = publicPages.includes(path);
    const isAdmin = adminRoutes.includes(path);

    // If no user & route is protected or admin, go to login
    if (!user && (isProtected || isAdmin)) {
      router.replace("/auth/login");
      return;
    }

    // If user is logged in but on a public route -> redirect to /dashboard
    if (user && isPublic) {
      router.replace("/dashboard");
      return;
    }

    // If user is logged in & route is protected (not admin), check subscription
    if (user && isProtected && !isAdmin) {
      (async () => {
        const isSubbed = await checkIfUserHasSubscription(user.id);
        if (!isSubbed) {
          router.replace("/paywall");
        }
      })();
    }

    // If user is logged in & route is admin, do nothing special (no sub check needed).
    // The user is allowed as long as they're authenticated.
    
  }, [user, path, authInitialized]);

  const logout = async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;

      setSession(null);
      setUser(null);
      router.push("/auth/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, session, authInitialized, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
