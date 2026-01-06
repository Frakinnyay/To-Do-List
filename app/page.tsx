import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center space-y-6 space-x-4 bg-blue-50">
        <h1 className="py-4 text-4xl font-semibold text-gray-600">Welcome</h1>
        <p className="text-gray-600 px-6">
          Please log in or create an account to continue
        </p>

        <div className="flex gap-4 justify-center  py-10">
          <Link
            href="/login"
            className="px-6 py-3 border rounded-full bg-black"
          >
            Log in
          </Link>

          <Link
            href="/register"
            className="px-6 py-3 bg-black text-white rounded-full"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
