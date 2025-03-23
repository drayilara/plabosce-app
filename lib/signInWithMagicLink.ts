import {supabase} from "./supabaseClient";

export default async function signInWithMagicLink(email) {
  const { error, data } = await supabase.auth.signInWithOtp({ 
    email,
    options: {
      emailRedirectTo: `${window.location.origin}/auth/callback`,
      shouldCreateUser: true,
    },
   });

  if (error) {
    console.error("Error sending magic link:", error.message);
    return { success: false, message: error.message };
  } else {
    console.log("Magic link sent! Check your email.");
    return { success: true, message: "Check your email for a magic link!" };
  }
}
