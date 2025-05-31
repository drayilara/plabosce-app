"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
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
const adminRoutes  = ["/dashboard", "/settings"];
const publicPages  = ["/", "/auth/login"];

/* ────────────────────────── CONTEXT SETUP ──────────────────────────── */
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  /* ---------- reactive state ---------- */
  const [session, setSession]           = useState(null);
  const [user,    setUser]              = useState(null);
  const [authInitialized, setInit]      = useState(false);

  const router  = useRouter();
  const path    = usePathname();           // reactive pathname
  const pathRef = useRef(path);            // holds latest pathname

  /* keep the ref in sync with each navigation */
  useEffect(() => { pathRef.current = path; }, [path]);

  /* ─────────────────── HELPER THAT RUNS AFTER TOKEN IS SET ───────────── */
  const handleAuthEvent = async (event, session) => {
    if (event === "INITIAL_SESSION" || event === "TOKEN_REFRESHED") {
      setSession(session);
      setUser(session?.user ?? null);
      setInit(true);
      return;
    }

    /* events that may hit the database */
    setSession(session);
    setUser(session?.user ?? null);

    if (event === "SIGNED_IN") {
      const status    = await getUserSubscriptionStatus(session.user.id);
      const completed = await getUserCompletedSessions(session.user.id);

      const overTrialLimit =
        status === "trial" &&
        completed.length > FREE_STATION_COUNT;

      const overExtendedLimit =
        status === "extended" &&
        completed.length > EXTENDED_STATION_LIMIT;

      const currentPath = pathRef.current;              // ← up-to-date path
      const onPublic    = publicPages.includes(currentPath);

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

      setInit(true);
    }
  };

  /* ─────────────────── SUPABASE AUTH SUBSCRIPTION ───────────────────────
     Defer every auth event by one macrotask so the fresh access-token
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
    if (!authInitialized) return;

    const isProtected = protectedRoutes.includes(path);
    const isPublic    = publicPages.includes(path);
    const isAdmin     = adminRoutes.includes(path);

    /* unauthenticated user on protected/admin → login */
    if (!user && (isProtected || isAdmin)) {
      router.replace("/auth/login");
      return;
    }

    /* authenticated user on public page → dashboard */
    if (user && isPublic) {
      router.replace("/dashboard");
      return;
    }

    /* authenticated user on protected (non-admin) → subscription check */
    if (user && isProtected && !isAdmin) {
      (async () => {
        const status = await getUserSubscriptionStatus(user.id);
        if (status === "expired") router.push("/paywall");
      })();
    }
    /* admin routes need no extra checks */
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
