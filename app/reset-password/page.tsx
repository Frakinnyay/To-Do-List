"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Authlayout from "@/components/Authlayout";
import Passwordfield from "@/components/Passwordfield";
import { useRouter } from "next/navigation";

export default function ResetPassword() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.updateUser({
      password,
    });

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Password updated successfully");
      router.push("/login");
    }
  };

  return (
    <form onSubmit={handleResetPassword}>
      <Authlayout
        title="Reset password"
        subtitle="Enter a new password for your account."
      >
        <Passwordfield
          label="New Password"
          placeholder="Enter new password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <Passwordfield
          label="Confirm Password"
          placeholder="Re-enter new password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-full hover:bg-blue-700"
        >
          {loading ? "Updating..." : "Reset password"}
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
