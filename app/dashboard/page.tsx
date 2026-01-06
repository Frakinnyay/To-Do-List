"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [firstName, setFirstName] = useState("");

const fetchProfile = async () => {
  const { data, error } = await supabase
    .from("profiles")
    .select("first_name")
    .single();

  if (!error && data) {
    setFirstName(data.first_name);
  }
};
  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        router.push("/login");
      } else {
        setLoading(false);
        fetchProfile();
      }
    };

    checkSession();
  }, [router]);

  if (loading) {
    return <p>Checking session...</p>;
  }
  


  return(
    <div className="bg-blue-200 min-h-screen flex items-center justify-center   ">
         <div className="max-w-4xl m-50 mr-60 p-20 py-10 bg-amber-100   rounded-2xl text-gray-950 ">
         <h1 className="text-2xl">Welcome {firstName}</h1>
        <button
          onClick={async () => {
          await supabase.auth.signOut();
          router.push("/login");
        }}
    className="mt-4 px-4 py-2 bg-red-500 text-white rounded-4xl hover:bg-red-600 cursor-pointer"
>
  Logout
    </button>
    <button
      className="mt-4 px-4 py-2 bg-red-500 text-white rounded-4xl hover:bg-red-600 cursor-pointer ml-4">
      <a href="/todo">To-Do List</a>
    </button>
</div>
    </div>
    
    

  );
   
}
