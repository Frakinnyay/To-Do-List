import { supabase } from "@/lib/supabaseClient";

export async function registerUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string
) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        first_name: firstName,
        last_name: lastName,
      },
    },
  });

  return { data, error };
}

export async function loginWithGoogle(redirectUrl: string) {
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: redirectUrl,
    },
  });

  return { data, error };
}

export async function loginUser(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  return { data, error };
}
export async function resendConfirmationEmail(email: string) {
  const { data, error } = await supabase.auth.resend({
    type: "signup",
    email,
  });

  return { data, error };
}
