"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();

      if (!data.session) {
        router.push("/login");
      } else {
        setLoading(false);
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
         <h1 className="text-2xl">My dashboard</h1>
        <button
          onClick={async () => {
          await supabase.auth.signOut();
          router.push("/login");
        }}
    className="mt-4 px-4 py-2 bg-black text-white rounded-4xl hover:bg-gray-800 cursor-pointer"
>
  Logout
    </button>
</div>
    </div>
    
    

  );
   
}
