"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import {
  ShoppingCart,
  Package,
  Users,
  DollarSign,
  Plus,
  TrendingUp,
  Activity,
  BarChart3,
  Sparkles,
  Shield,
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    orders: 0,
    products: 0,
    users: 0,
    revenue: 0,
  });

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    specs: "",
  });

  useEffect(() => {
    loadStats();
  }, []);

  async function safeFetch(url: string) {
    try {
      const res = await fetch(url);
      if (!res.ok) return [];
      const text = await res.text();
      if (!text) return [];
      return JSON.parse(text);
    } catch {
      return [];
    }
  }

  async function loadStats() {
    const [p, o] = await Promise.all([
      safeFetch("/api/products"),
      safeFetch("/api/orders"),
    ]);

    setStats({
      products: Array.isArray(p) ? p.length : 0,
      orders: Array.isArray(o) ? o.length : 0,
      users: 128,
      revenue: Array.isArray(o)
        ? o.reduce((a, b) => a + (b.total || 0), 0)
        : 0,
    });
  }

  async function createProduct() {
    setLoading(true);

    try {
      await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          price: Number(form.price),
          description: form.description,
          image: form.image,
          specs: form.specs,
        }),
      });

      setForm({ name: "", price: "", description: "", image: "", specs: "" });
      setOpen(false);
      loadStats();
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-950 to-black text-white flex">
      {/* SIDEBAR */}
      <div className="w-72 bg-zinc-950 border-r border-zinc-800 p-6 hidden md:flex flex-col">
        <div className="flex items-center gap-2 mb-10">
          <Sparkles className="text-purple-400" />
          <h1 className="text-xl font-bold">Elite Admin</h1>
        </div>

        <nav className="space-y-4 text-sm text-zinc-400">
          <p className="text-white flex items-center gap-2"><BarChart3 size={16}/> Dashboard</p>
          <p className="flex items-center gap-2"><Package size={16}/> Products</p>
          <p className="flex items-center gap-2"><ShoppingCart size={16}/> Orders</p>
          <p className="flex items-center gap-2"><Users size={16}/> Users</p>
          <p className="flex items-center gap-2"><Shield size={16}/> Security</p>
        </nav>

        <div className="mt-auto text-xs text-zinc-600">
          v1.0 • SaaS Core Engine
        </div>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-8 space-y-8">
        {/* HEADER */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-4xl font-extrabold tracking-tight">
              Command Center
            </h2>
            <p className="text-zinc-400 mt-1">
              Real-time control of your entire system
            </p>
          </div>

          <Button
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 bg-purple-500 hover:bg-purple-600"
          >
            <Plus size={16} /> New Product
          </Button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <GlassStat icon={<ShoppingCart />} label="Orders" value={stats.orders} />
          <GlassStat icon={<Package />} label="Products" value={stats.products} />
          <GlassStat icon={<Users />} label="Users" value={stats.users} />
          <GlassStat icon={<DollarSign />} label="Revenue" value={`$${stats.revenue}`} />
        </div>

        {/* ANALYTICS + ACTIVITY */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 bg-zinc-900/60 border-zinc-800 backdrop-blur-xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <TrendingUp /> Growth Analytics
                </h3>
              </div>

              <div className="h-72 rounded-xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 flex items-center justify-center text-zinc-400">
                📊 Live chart space (connect Recharts / ApexCharts)
              </div>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900/60 border-zinc-800 backdrop-blur-xl">
            <CardContent className="p-6">
              <h3 className="flex items-center gap-2 text-lg font-semibold mb-4">
                <Activity /> System Feed
              </h3>

              <div className="space-y-3 text-sm text-zinc-300">
                <p>🟢 Order #1042 completed</p>
                <p>🟣 New product created</p>
                <p>🔵 User registered</p>
                <p>🟡 Payment processed</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* MODAL */}
        {open && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center backdrop-blur">
            <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl w-[420px] space-y-3">
              <h3 className="text-xl font-bold">Create Product</h3>

              {Object.entries(form).map(([key, value]) => (
                key !== "specs" ? (
                  <input
                    key={key}
                    className="w-full p-2 bg-zinc-800 rounded"
                    placeholder={key}
                    value={value}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                ) : (
                  <textarea
                    key={key}
                    className="w-full p-2 bg-zinc-800 rounded"
                    placeholder="Specs"
                    value={value}
                    onChange={(e) => setForm({ ...form, specs: e.target.value })}
                  />
                )
              ))}

              <div className="flex justify-end gap-2 pt-2">
                <Button onClick={() => setOpen(false)}>Cancel</Button>
                <Button onClick={createProduct} disabled={loading} className="bg-purple-500 hover:bg-purple-600">
                  {loading ? "Creating..." : "Create"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function GlassStat({ icon, label, value }: any) {
  return (
    <motion.div whileHover={{ scale: 1.04 }}>
      <Card className="bg-zinc-900/60 border-zinc-800 backdrop-blur-xl">
        <CardContent className="p-5 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-white/5">
            {icon}
          </div>
          <div>
            <p className="text-zinc-400 text-sm">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
