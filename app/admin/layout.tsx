"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Menu,
  LogOut,
  Settings,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const [open, setOpen] = useState(true);

  const nav = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
    },

    {
      name: "Products",
      href: "/admin/products",
      icon: Package,
    },

    {
      name: "Orders",
      href: "/admin/orders",
      icon: ShoppingCart,
    },

    {
      name: "Users",
      href: "/admin/users",
      icon: Users,
    },

    {
      name: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">

      {/* SIDEBAR */}
      <aside
        className={`border-r border-zinc-800 bg-black transition-all duration-300 ${
          open ? "w-64" : "w-20"
        }`}
      >
        {/* HEADER */}
        <div className="flex items-center justify-between p-4">
          {open && (
            <h1 className="text-xl font-black">
              Admin Panel
            </h1>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 hover:bg-zinc-900"
          >
            <Menu size={18} />
          </button>
        </div>

        {/* NAVIGATION */}
        <nav className="mt-6 flex flex-col gap-1 px-2">
          {nav.map((item) => {
            const IconComponent = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  pathname === item.href
                    ? "bg-purple-600 text-white"
                    : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                }`}
              >
                <IconComponent size={18} />

                {open && (
                  <span className="text-sm font-medium">
                    {item.name}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* LOGOUT */}
        <div className="absolute bottom-6 left-0 w-full px-2">
          <Link
            href="/logout"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-zinc-400 transition hover:bg-red-500 hover:text-white"
          >
            <LogOut size={18} />

            {open && (
              <span className="text-sm font-medium">
                Logout
              </span>
            )}
          </Link>
        </div>
      </aside>

      {/* CONTENT */}
      <div className="flex flex-1 flex-col">

        {/* TOPBAR */}
        <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-black px-6">
          <div className="text-sm text-zinc-500">
            Shopify-Level Admin Dashboard
          </div>

          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-purple-600" />

            <div className="hidden md:block">
              <p className="text-sm font-semibold">
                Admin
              </p>

              <p className="text-xs text-zinc-500">
                Super Admin
              </p>
            </div>
          </div>
        </header>

        {/* PAGE */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}