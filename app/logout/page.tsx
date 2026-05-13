"use client";

import { useEffect } from "react";
import { signOut } from "next-auth/react";

export default function LogoutPage() {
  useEffect(() => {
    signOut({
      callbackUrl: "/",
    });
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-black text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold">
          Logging out...
        </h1>

        <p className="mt-4 text-zinc-500">
          Please wait while we sign you out.
        </p>
      </div>
    </main>
  );
}