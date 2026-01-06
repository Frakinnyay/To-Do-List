import { supabase } from "@/lib/supabaseClient";

export async function registerUser(
  email: string,
  password: string,
  firstName: string,
  lastName: string
) {
  // 1️⃣ Create user in Supabase Auth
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

  if (error) {
    return { error };
  }

  const user = data.user;

  if (!user) {
    return { error: { message: "User not created" } };
  }

  // 2️⃣ Create profile in profiles table
  const { error: profileError } = await supabase
    .from("profiles")
    .insert([
      {
        id: user.id,
        first_name: firstName,
        last_name: lastName,
        role: "user",
      },
    ]);

  if (profileError) {
    return { error: profileError };
  }

  return { error: null };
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
export async function resetPassword(email: string) {
  const { data, error } = await supabase.auth.resetPasswordForEmail(
    email,
    {
      redirectTo: `${window.location.origin}/reset-password`,
    }
  );

  return { data, error };
}
