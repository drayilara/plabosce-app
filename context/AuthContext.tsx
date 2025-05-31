
"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter, usePathname } from "next/navigation";
import {
  getUserSubscriptionStatus,
  getUserCompletedSessions,
} from "@/lib/db/prod";
import {
  FREE_STATION_COUNT,
  EXTENDED_STATION_LIMIT,
} from "@/lib/constants";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [authInitialized, setAuthInitialized] = useState(false);

  const router = useRouter();
  const path = usePathname();

  /* ───────────────────────────── ROUTE MAPS ──────────────────────────── */
  const protectedRoutes = [
    "/modules",
    "/mocks",
    "/past-attempts",
    "/onboarding",
    "/results",
    "/new-station",
    "/studio",
  ];
  const adminRoutes = ["/dashboard", "/settings"];
  const publicPages = ["/", "/auth/login"];

  /* ─────────────────── HELPER THAT RUNS AFTER TOKEN IS SET ───────────── */
  const handleAuthEvent = async (event, session) => {
    console.log({ event });

    /* Events that only touch local state (no network access) */
    if (event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") {
      setSession(session);
      setUser(session?.user ?? null);
      setAuthInitialized(true);
      return;
    }

    /* Other events (may query DB) */
    setSession(session);
    setUser(session?.user ?? null);

    if (event === "SIGNED_IN") {
      // Safe to hit the database here — token is already persisted
      const status = await getUserSubscriptionStatus(session.user.id);
      const completed = await getUserCompletedSessions(session.user.id);
      const onPublic  = publicPages.includes(path); 
      const overTrialLimit    = status === "trial"    && completed.length > FREE_STATION_COUNT;
      const overExtendedLimit = status === "extended" && completed.length > EXTENDED_STATION_LIMIT;

      if (
        status === "paid" ||
        status === "tester" ||
        (!overTrialLimit && !overExtendedLimit)
      ) {
        if (onPublic) router.push("/dashboard");
      } else if (
        status === "expired" ||
        overTrialLimit ||
        overExtendedLimit
      ) {
        router.push("/paywall");
      }

      setAuthInitialized(true);
    }
  };

  /* ─────────────────── SUPABASE AUTH SUBSCRIPTION ───────────────────────
     We defer EVERY auth event by one macrotask so the fresh access-token
     is written to localStorage before any DB call runs. */
  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setTimeout(() => handleAuthEvent(event, session), 0);
      },
    );

    return () => authListener.subscription.unsubscribe();
  }, []);

  /* ───────────────────────── ROUTE GUARD ─────────────────────────────── */
  useEffect(() => {
    if (!authInitialized) return; // wait until auth finished

    const isProtected = protectedRoutes.includes(path);
    const isPublic    = publicPages.includes(path);
    const isAdmin     = adminRoutes.includes(path);

    // 1. Un-authed user on protected/admin route → login
    if (!user && (isProtected || isAdmin)) {
      router.replace("/auth/login");
      return;
    }

    // 2. Authed user on a public page → dashboard
    if (user && isPublic) {
      router.replace("/dashboard");
      return;
    }

    // 3. Authed user on protected (non-admin) page → subscription check
    if (user && isProtected && !isAdmin) {
      (async () => {
        const status = await getUserSubscriptionStatus(user.id);
        if (status === "expired") {
          router.push("/paywall");
        }
      })();
    }
    // Admin pages need no extra checks
  }, [user, path, authInitialized]);

  /* ────────────────────────── LOGOUT HELPER ──────────────────────────── */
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

  /* ───────────────────────── CONTEXT PROVIDER ────────────────────────── */
  return (
    <AuthContext.Provider value={{ user, session, authInitialized, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

/* ─────────────────────────── HELPER HOOK ─────────────────────────────── */
export const useAuth = () => useContext(AuthContext);
