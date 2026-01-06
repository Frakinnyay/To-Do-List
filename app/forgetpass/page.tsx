"use client";

import { useState } from "react";
import Authlayout from "@/components/Authlayout";
import Inputfield from "@/components/Inputfield";
import { resetPassword } from "@/services/authServices";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      alert("Please enter your email");
      return;
    }

    setLoading(true);

    const { error } = await resetPassword(email);

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Password reset email sent. Check your inbox.");
    }
  };

  return (
    <form onSubmit={handleReset}>
      <Authlayout
        title="Forgot password?"
        subtitle="No worries, we’ll send you reset instructions."
      >
        <Inputfield
          label="Email"
          type="email"
          placeholder="Enter your email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700"
        >
          {loading ? "Sending..." : "Reset password"}
        </button>

        <a
          href="/login"
          className="flex justify-center mt-4 text-sm text-gray-600 hover:underline"
        >
          ← Back to log in
        </a>
      </Authlayout>
    </form>
  );
}
