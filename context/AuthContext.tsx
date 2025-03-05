"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import supabase from "@/lib/supabaseClient";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // 1. On mount, check for an existing session
    const getInitialSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      setSession(session);
      setUser(session?.user ?? null);
    };

    getInitialSession();

    // 2. Listen for auth state changes (sign in, sign out, etc.)
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        setUser(session?.user ?? null);

        // When user signs in, insert into DB if this is their first time
        if (event === "SIGNED_IN" && session?.user) {
          await createUserIfNew(session.user);
        }
      }
    );

    return () => {
      // Clean up listener when component unmounts
      authListener.subscription.unsubscribe();
    };
  }, []);


  const createUserIfNew = async (newUser) => {
    try {
      const { error } = await supabase.from("users").upsert({
        id: newUser.id,
        email: newUser.email,
      });

      if (error) throw error;
    } catch (error) {
      console.log("Error creating/updating user:", error);
    }
  };


  return (
    <AuthContext.Provider
      value={{
        user,
        session,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Convenience hook so that you can do `const { user, session } = useAuth();`
export const useAuth = () => {
  return useContext(AuthContext);
};
