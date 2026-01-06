"use client";
import { useState } from "react";
import Authlayout from "@/components/Authlayout";
import Inputfield from "@/components/Inputfield";
import Passwordfield from "@/components/Passwordfield";
import { registerUser, loginWithGoogle } from "@/services/authServices";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); 
  const [confirmPassword, setConfirmPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    setLoading(true);

    const { error } = await registerUser(
      email,
      password,
      firstName,
      lastName
    );

    setLoading(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Account created! Check your email.");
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
    <form onSubmit={handleRegister}>
      <Authlayout
        title="Create an Account"
        subtitle={
          <>
            Already have an account?{" "}
            <a href="/login">
              <span className="underline">Log in</span>
            </a>
          </>
        }
      >
        <div className="grid grid-cols-2 gap-4">
          <Inputfield
            label="First Name"
            placeholder="First Name"
            onChange={(e) => setFirstName(e.target.value)}
          />
          <Inputfield
            label="Last Name"
            placeholder="Last Name"
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>

        <Inputfield
          label="Email Address"
          type="email"
          placeholder="Email Address"
          onChange={(e) => setEmail(e.target.value)}
        />

        
        <Passwordfield
          label="Password"
          placeholder="Enter password"
          onChange={(e) => setPassword(e.target.value)}
        />

        
        <Passwordfield
          label="Confirm Password"
          placeholder="Re-enter password"
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded-full cursor-pointer"
        >
          {loading ? "Creating..." : "Create Account"}
        </button>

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
      </Authlayout>
    </form>
  );
}
