"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-white/70 backdrop-blur-xl border-b z-50">
      <div className="container flex justify-between items-center py-4">
        
        <Link href="/" className="font-semibold text-lg">
          NuroStore
        </Link>

        <div className="flex gap-6 text-sm text-gray-600">
          <Link href="/products">Shop</Link>
          <Link href="/products">New</Link>
          <Link href="/products">Men</Link>
          <Link href="/products">Women</Link>
        </div>
      </div>
    </div>
  );
}