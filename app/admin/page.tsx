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
  Trash2,
} from "lucide-react";

export default function AdminDashboard() {
  const [products, setProducts] = useState<any[]>([]);
  const [stats, setStats] = useState({
    orders: 0,
    products: 0,
    users: 0,
    revenue: 0,
  });

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    specs: "",
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  // =========================
  // SAFE FETCH
  // =========================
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

  // =========================
  // LOAD DATA
  // =========================
  async function loadDashboard() {
    const [p, o] = await Promise.all([
      safeFetch("/api/products"),
      safeFetch("/api/orders"),
    ]);

    setProducts(Array.isArray(p) ? p : []);

    setStats({
      products: Array.isArray(p) ? p.length : 0,
      orders: Array.isArray(o) ? o.length : 0,
      users: 128,
      revenue: Array.isArray(o)
        ? o.reduce((a: number, b: any) => a + (b.total || 0), 0)
        : 0,
    });
  }

  // =========================
  // CREATE PRODUCT
  // =========================
  async function createProduct() {
    setLoading(true);

    try {
      const res = await fetch("/api/products", {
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

      if (!res.ok) {
        alert("Failed to create product");
        return;
      }

      setForm({ name: "", price: "", description: "", image: "", specs: "" });
      setOpen(false);
      loadDashboard();
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // =========================
  // DELETE PRODUCT (FIXED)
  // =========================
  async function deleteProduct(id: number | string) {
    if (!id) {
      alert("Missing product ID");
      return;
    }

    const numericId = Number(id);
    if (isNaN(numericId)) {
      alert("Invalid product ID");
      return;
    }

    setDeletingId(numericId);

    try {
      const res = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: numericId }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || data?.message || "Delete failed");
      }

      // Optimistic update + refresh
      setProducts((prev) => prev.filter((p) => p.id !== numericId));
      loadDashboard();
    } catch (err: any) {
      console.error("Delete error:", err);
      alert(err.message || "Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="p-8 space-y-8">
        {/* HEADER */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-extrabold">Command Center</h1>
            <p className="mt-1 text-zinc-400">Real-time control of your store</p>
          </div>

          <Button
            onClick={() => setOpen(true)}
            className="bg-purple-500 hover:bg-purple-600"
          >
            <Plus className="mr-2 h-4 w-4" />
            New Product
          </Button>
        </div>

        {/* STATS */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
          <GlassStat icon={<ShoppingCart />} label="Orders" value={stats.orders} />
          <GlassStat icon={<Package />} label="Products" value={stats.products} />
          <GlassStat icon={<Users />} label="Users" value={stats.users} />
          <GlassStat icon={<DollarSign />} label="Revenue" value={`$${stats.revenue}`} />
        </div>

        {/* PRODUCTS */}
        <Card className="border-zinc-800 bg-zinc-900/60">
          <CardContent className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Products</h2>
              <div className="flex items-center gap-2 text-zinc-400">
                <TrendingUp className="h-4 w-4" />
                Live inventory
              </div>
            </div>

            <div className="space-y-4">
              {products.length === 0 ? (
                <div className="rounded-2xl border border-zinc-800 p-8 text-center text-zinc-500">
                  No products found
                </div>
              ) : (
                products.map((product) => (
                  <motion.div
                    key={product.id}
                    whileHover={{ scale: 1.01 }}
                    className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/40 p-4"
                  >
                    <div className="flex items-center gap-4">
                      {product.image && (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-20 w-20 rounded-xl object-cover"
                        />
                      )}

                      <div>
                        <h3 className="text-lg font-semibold">{product.name}</h3>
                        <p className="text-sm text-zinc-400">{product.description}</p>
                        <div className="mt-2 flex items-center gap-3">
                          <span className="rounded-full bg-purple-500/10 px-3 py-1 text-sm text-purple-400">
                            ${product.price}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* FIXED DELETE BUTTON */}
                    <button
                      onClick={() => deleteProduct(product.id)}
                      disabled={deletingId === product.id}
                      className="bg-red-500 hover:bg-red-600 disabled:bg-gray-500 disabled:cursor-not-allowed px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all active:scale-95"
                    >
                      <Trash2 className="h-4 w-4" />
                      {deletingId === product.id ? "Deleting..." : "Delete"}
                    </button>
                  </motion.div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* ANALYTICS + FEED */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Card className="border-zinc-800 bg-zinc-900/60 lg:col-span-2">
            <CardContent className="p-6">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold">
                <Activity />
                Analytics
              </h3>
              <div className="flex h-72 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 text-zinc-500">
                📊 Connect Recharts here
              </div>
            </CardContent>
          </Card>

          <Card className="border-zinc-800 bg-zinc-900/60">
            <CardContent className="p-6">
              <h3 className="mb-4 text-lg font-semibold">System Feed</h3>
              <div className="space-y-3 text-sm text-zinc-300">
                <p>🟢 Product inventory synced</p>
                <p>🟣 New order placed</p>
                <p>🔵 Payment confirmed</p>
                <p>🟡 User registered</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* CREATE PRODUCT MODAL */}
        {open && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur">
            <div className="w-[420px] space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="text-2xl font-bold">Create Product</h3>

              {Object.entries(form).map(([key, value]) =>
                key !== "specs" ? (
                  <input
                    key={key}
                    className="w-full rounded-xl bg-zinc-800 p-3 outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder={key.charAt(0).toUpperCase() + key.slice(1)}
                    value={value}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                ) : (
                  <textarea
                    key={key}
                    className="w-full rounded-xl bg-zinc-800 p-3 outline-none focus:ring-2 focus:ring-purple-500 h-24"
                    placeholder="Specs (optional)"
                    value={value}
                    onChange={(e) => setForm({ ...form, specs: e.target.value })}
                  />
                )
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button onClick={() => setOpen(false)} variant="outline">
                  Cancel
                </Button>
                <Button
                  onClick={createProduct}
                  disabled={loading}
                  className="bg-purple-500 hover:bg-purple-600"
                >
                  {loading ? "Creating..." : "Create Product"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function GlassStat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
}) {
  return (
    <motion.div whileHover={{ scale: 1.03 }}>
      <Card className="border-zinc-800 bg-zinc-900/60">
        <CardContent className="flex items-center gap-4 p-5">
          <div className="rounded-2xl bg-white/5 p-3">{icon}</div>
          <div>
            <p className="text-sm text-zinc-400">{label}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}