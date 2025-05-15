"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter, usePathname } from "next/navigation";
import {
  checkIfUserHasSubscription,
  createUserIfNew,
} from "@/lib/db/prod";
import { toast } from "react-hot-toast";

type AuthCtx = {
  user: any;
  session: any;
  authInitialized: boolean;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx | null>(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState<any>(null);
  const [user, setUser]       = useState<any>(null);
  const [authInitialized, setAuthInitialized] = useState(false);

  const router = useRouter();
  const path   = usePathname();

  /* ---------- helpers ---------- */

  const protectedRoutes = ["/modules", "/mocks", "/past-attempts", "/onboarding", "/results"];
  const adminRoutes     = ["/dashboard", "/settings"];
  const publicPages     = ["/", "/auth/login"];

  /** Reads the session from localStorage.
   *  If the access token is expired Supabase will automatically
   *  use the refresh token and return a fresh session */
  const refreshSession = async () => {
    try {
      const { data: { session: fresh }, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error('Error refreshing session:', error);
        // If there's an error, we should clear the session
        setSession(null);
        setUser(null);
        return;
      }

      // Only update if we actually got a new session
      if (fresh) {
        setSession(fresh);
        setUser(fresh.user ?? null);
      } else {
        // If no session, clear the state
        setSession(null);
        setUser(null);
      }
    } catch (err) {
      console.error('Unexpected error during session refresh:', err);
      setSession(null);
      setUser(null);
    }
  };

  /* ---------- mount / unmount ---------- */
  useEffect(() => {
    let isMounted = true;

    // 1️⃣  bootstrap immediately
    refreshSession().finally(() => {
      if (isMounted) {
        setAuthInitialized(true);
      }
    });

    // 2️⃣  stay in sync with Supabase's built-in events
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, newSession) => {
        if (!isMounted) return;

        setSession(newSession);
        setUser(newSession?.user ?? null);

        /* onboarding & sub checks only on SIGNED_IN */
        if (event === "SIGNED_IN") {
          const isNewUser = await createUserIfNew(newSession.user);
          if (isNewUser) return router.push("/onboarding");

          const isSubbed = await checkIfUserHasSubscription(newSession.user.id);
          return router.push(isSubbed ? "/dashboard" : "/paywall");
        }

        /* signed out – always go home */
        if (event === "SIGNED_OUT") router.push("/auth/login");
      }
    );

    // 3️⃣  every time the window regains focus, make sure we still have a valid token
    const onResume = () => {
      if (!isMounted) return;
      refreshSession();
    };

    // Handle visibility change
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        onResume();
      }
    };

    window.addEventListener("focus", onResume);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    
    // Add a periodic refresh (every 5 minutes) to keep the session fresh
    const refreshInterval = setInterval(() => {
      if (document.visibilityState === "visible") {
        onResume();
      }
    }, 5 * 60 * 1000);

    return () => {
      isMounted = false;
      subscription.unsubscribe();
      window.removeEventListener("focus", onResume);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      clearInterval(refreshInterval);
    };
  }, [router]);

  /* ---------- route guard ---------- */
  useEffect(() => {
    if (!authInitialized) return;

    const isProtected = protectedRoutes.some((r) => path.startsWith(r));
    const isAdmin     = adminRoutes.some((r)     => path.startsWith(r));
    const isPublic    = publicPages.includes(path);

    if (!user && (isProtected || isAdmin))
      return router.replace("/auth/login");

    if (user && isPublic)
      return router.replace("/dashboard");

    if (user && isProtected && !isAdmin) {
      (async () => {
        const ok = await checkIfUserHasSubscription(user.id);
        if (!ok) router.replace("/paywall");
      })();
    }
  }, [user, path, authInitialized, router]);

  /* ---------- misc ---------- */

  const logout = async () => {
  try {
    await supabase.auth.signOut();
    setSession(null);
    setUser(null);
    router.push("/auth/login");
  } catch (err) {
    toast.error("Logout failed. Please try again.");
  }
};

  return (
    <AuthContext.Provider value={{ user, session, authInitialized, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};
