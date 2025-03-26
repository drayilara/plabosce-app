"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter, usePathname } from "next/navigation";
import { checkSubscriptionStatus } from "@/lib/db/prod";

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

  console.log("session: ", session);

  useEffect(() => {
    const getInitialSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        await checkSubscriptionStatus(session.user.id, router);
      }

      setAuthInitialized(true);
    };

    getInitialSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        setAuthInitialized(true);

        if (event === "SIGNED_IN" && session?.user) {
          await createUserIfNew(session.user);
          router.push("/onboarding");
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

  const createUserIfNew = async (newUser) => {
    try {
      const { error } = await supabase.from("users").upsert({
        id: newUser.id,
        email: newUser.email,
      });

      if (error) throw error;
    } catch (error) {
      console.error("Error creating/updating user:", error);
    }
  };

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
