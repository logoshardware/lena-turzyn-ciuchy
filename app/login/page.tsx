"use client";

import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔥 AUTO REDIRECT IF ALREADY LOGGED IN
  useEffect(() => {
    if (status === "authenticated") {
      router.push("/admin");
    }
  }, [status]);

  async function handleLogin() {
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    console.log(res);
    alert(res);
    if (res?.ok) {
      router.push("/admin");
    } else {
      alert("Login failed");
    }
  }
    return (
      <div className="h-screen flex items-center justify-center bg-black text-white">
        <div className="space-y-3 w-[320px]">
          <h1 className="text-xl font-bold">Login</h1>

          <input
            className="w-full p-2 bg-zinc-800"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            className="w-full p-2 bg-zinc-800"
            placeholder="Password"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            onClick={handleLogin}
            className="w-full bg-purple-600 p-2 rounded"
          >
            Sign in
          </button>
        </div>
      </div>
    );
  }