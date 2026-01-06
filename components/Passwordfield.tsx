"use client";

import { useState } from "react";

type PasswordfieldProps = {
  label?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

export default function Passwordfield({
  label = "Password",
  placeholder = "Password",
  onChange,
}: PasswordfieldProps) {
  const [show, setShow] = useState(false);

  return (
    <div className="px-4">
      <label className="text-sm text-gray-600">{label}</label>

      <div className="relative">
        <input
          type={show ? "text" : "password"}
          placeholder={placeholder}
          onChange={onChange}
          className="w-full p-3 border rounded-full outline-none text-gray-600"
        />

        <button
          type="button"
          onClick={() => setShow(!show)}
          className="absolute right-4 top-3 text-sm text-gray-600"
        >
          👁
        </button>
      </div>
    </div>
  );
}
