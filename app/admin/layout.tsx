"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Menu,
} from "lucide-react";

import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(true);
  const pathname = usePathname();

  const nav = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Products", href: "/admin/products", icon: Package },
    { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
    { name: "Users", href: "/admin/users", icon: Users },
    { name: "Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">
      {/* SIDEBAR */}
      <div
        className={`bg-black border-r border-zinc-800 transition-all duration-300 ${
          open ? "w-64" : "w-20"
        }`}
      >
        <div className="p-4 flex items-center justify-between">
          {open && (
            <h1 className="text-lg font-bold">Shopify Admin</h1>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="p-2 hover:bg-zinc-900 rounded"
          >
            <Menu size={18} />
          </button>
        </div>

        <nav className="mt-6 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 text-sm transition ${
                  active
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {open && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* TOP NAVBAR */}
        <header className="h-14 border-b border-zinc-800 flex items-center justify-between px-6 bg-black">
          <div className="text-sm text-zinc-400">
            Admin Panel / {pathname.replace("/admin", "") || "dashboard"}
          </div>

          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-purple-600" />
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}