"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthLayout from "@/components/Authlayout";
import Inputfield from "@/components/Inputfield";
import Passwordfield from "@/components/Passwordfield";
import {
  loginUser,
  loginWithGoogle,
  resendConfirmationEmail,
} from "@/services/authServices";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showResend, setShowResend] = useState(false);
  const [resending, setResending] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setShowResend(false); // reset on every attempt

    const { error } = await loginUser(email, password);

    setLoading(false);

    if (error) {
      if (error.message.toLowerCase().includes("email not confirmed")) {
        setShowResend(true);
      }
      alert(error.message);
    } else {
      router.push("/dashboard");
    }
  };

  const handleResendEmail = async () => {
    if (!email) {
      alert("Please enter your email first.");
      return;
    }

    setResending(true);

    const { error } = await resendConfirmationEmail(email);

    setResending(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Confirmation email resent. Check your inbox.");
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await loginWithGoogle(
      `${window.location.origin}/dashboard`
    );

    if (error) {
      alert(error.message);
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <AuthLayout
        title="Log in"
        subtitle={
          <>
            Don’t have an account?{" "}
            <a href="/register">
              <span className="hover:underline">Create an Account</span>
            </a>
          </>
        }
      >
        <Inputfield
          label="Email Address"
          type="email"
          placeholder="Email Address"
          onChange={(e) => setEmail(e.target.value)}
        />

        <Passwordfield onChange={(e) => setPassword(e.target.value)} />

        <a href="/forgetpass">
          <p className="px-2 py-1 text-sm text-right hover:underline text-gray-600">
            Forgot Password?
          </p>
        </a>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-full"
        >
          {loading ? "Logging in..." : "Log in"}
        </button>
        {showResend && (
          <button
            type="button"
            onClick={handleResendEmail}
            disabled={resending}
            className="mt-2 text-sm text-blue-600 hover:underline w-full text-center"
          >
            {resending
              ? "Resending confirmation email..."
              : "Resend confirmation email"}
          </button>
        )}

        <label className="flex items-center gap-2 text-sm text-gray-600 py-2 px-4">
          <input type="checkbox" required />
          I agree to the{" "}
          <a href="/">
            <span className="hover:underline">Terms & Condition</span>
          </a>
        </label>

        <p className="flex justify-center text-gray-600">Or</p>

        <button
          type="button"
          onClick={handleGoogleLogin}
          className="flex justify-center w-full rounded-3xl p-3 bg-blue-500 hover:bg-blue-800 cursor-pointer text-white"
        >
          Continue with Google
        </button>
      </AuthLayout>
    </form>
  );
}
