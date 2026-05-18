"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password");
      return;
    }

    window.location.href = "/admin";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-100 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-white to-zinc-200" />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-10 shadow-xl"
      >
        {/* header */}
        <h1 className="mb-2 text-center text-3xl font-bold text-zinc-900">
          Welcome Back
        </h1>

        <p className="mb-8 text-center text-sm text-zinc-500">
          Sign in to continue to your dashboard
        </p>

        {/* email */}
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="mb-4 w-full rounded-xl border border-zinc-200 bg-white p-4 text-zinc-900 outline-none focus:border-zinc-400"
          required
        />

        {/* password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="mb-4 w-full rounded-xl border border-zinc-200 bg-white p-4 text-zinc-900 outline-none focus:border-zinc-400"
          required
        />

        {/* error */}
        {error && (
          <p className="mb-4 text-sm text-red-500">{error}</p>
        )}

        {/* button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-xl bg-black py-4 font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Signing in..." : "Sign In"}
        </button>

        {/* demo */}
        <p className="mt-6 text-center text-sm text-zinc-400">
          User: admin@test.com
          Password: 1234"
        </p>
      </form>
    </div>
  );
}