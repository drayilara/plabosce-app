"use client"

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import supabase from "@/lib/supabaseClient";
import { Session } from "@supabase/supabase-js";



const AuthContext = createContext(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);

  console.log("session: ", session);

  useEffect(() => {
    const checkUser = async (session: Session | null) => {
      if (!session?.user) {
        setUser(null);
        return;
      }

      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("id", session.user.id)
        .single();

      if (data) {
        // If the user exists in your "users" table, store them in state
        setUser(data);
      } else if (error && error.code === "PGRST116") {
        // This error means zero rows found => user not in DB yet
        const { data: insertedData, error: insertError } = await supabase
          .from("users")
          .insert([{ id: session.user.id, email: session.user.email }])
          .single();

        if (insertError) {
          console.error("Error inserting user:", insertError);
        } else {
          // Store the newly inserted user
          setUser({ id: session.user.id, email: session.user.email });
        }
      } else if (error) {
        // Some other error occurred
        console.error("Error fetching user:", error);
      }
    };


    // Listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        setSession(session);
        await checkUser(session);
      }
    );

    // Cleanup subscription on unmount
    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, session }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use the Auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
