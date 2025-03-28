"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter, usePathname } from "next/navigation";
import { checkIfUserHasSubscription, createUserIfNew } from "@/lib/db/prod";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [authInitialized, setAuthInitialized] = useState(false);
  const router = useRouter();
  const path = usePathname();

  // routes
  const protectedRoutes = [
    "/dashboard",
    "/settings",
    "/modules",
    "/mocks",
    "/past-attempts",
    "/onboarding",
    "/results",
  ];
  const publicPages = ["/", "/auth/login"];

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

    // For SIGNED_IN (or any other event) we set our session/user state
    setSession(session);
    setUser(session?.user ?? null);
    setAuthInitialized(true);

    // Check if it's a new user
    const isNewUser = await createUserIfNew(session?.user);

    if (isNewUser) {
      // Brand-new user => go to onboarding
      router.push("/onboarding");
      return;
    }

    // Otherwise, if it's a SIGNED_IN event for an existing user => check subscription
    if (event === "SIGNED_IN" && !isNewUser) {
      const isSubbed = await checkIfUserHasSubscription(session?.user.id);
      console.log({ isSubbed });

      if (isSubbed) {
        router.push("/dashboard");
      } else {
        router.push("/paywall");
      }
    }
  }
);


    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  //Protect pages directly inside the AuthContext
  useEffect(() => {
    if (!authInitialized) return; // Wait until authentication is ready

    const isProtected = protectedRoutes.includes(path);
    const isPublicPage = publicPages.includes(path);

    if (!user && isProtected) {
      router.replace("/auth/login");
    } else if (user && isPublicPage) {
      router.replace("/dashboard");
    }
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
