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
  const [deletingId, setDeletingId] = useState<string | null>(null);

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

      if (!res.ok) throw new Error("Failed to create");

      setForm({ name: "", price: "", description: "", image: "", specs: "" });
      setOpen(false);
      loadDashboard();
    } catch (err) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function deleteProduct(id: string) {
    if (!id) return;

    if (!confirm("Czy na pewno chcesz usunąć ten produkt?")) return;

    setDeletingId(id);

    try {
      const res = await fetch("/api/products", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data.error || "Delete failed");

      setProducts((prev) => prev.filter((p) => p.id !== id));
      loadDashboard();
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="p-8 space-y-8">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-extrabold">Command Center</h1>
            <p className="mt-1 text-zinc-400">Real-time control of your store</p>
          </div>

          <Button onClick={() => setOpen(true)} className="bg-purple-500 hover:bg-purple-600">
            <Plus className="mr-2 h-4 w-4" />
            New Product
          </Button>
        </div>

        {/* Stats & Products list... (reszta bez zmian) */}
        {/* ... */}

        <Card className="border-zinc-800 bg-zinc-900/60">
          <CardContent className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">Products</h2>
              <div className="flex items-center gap-2 text-zinc-400">
                <TrendingUp className="h-4 w-4" /> Live inventory
              </div>
            </div>

            <div className="space-y-4">
              {products.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ scale: 1.01 }}
                  className="flex items-center justify-between rounded-2xl border border-zinc-800 bg-black/40 p-4"
                >
                  <div className="flex items-center gap-4">
                    {product.image && (
                      <img src={product.image} alt={product.name} className="h-20 w-20 rounded-xl object-cover" />
                    )}
                    <div>
                      <h3 className="text-lg font-semibold">{product.name}</h3>
                      <p className="text-sm text-zinc-400 line-clamp-2">{product.description}</p>
                      <span className="mt-2 inline-block rounded-full bg-purple-500/10 px-3 py-1 text-sm text-purple-400">
                        ${product.price}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteProduct(product.id)}
                    disabled={deletingId === product.id}
                    className="bg-red-500 hover:bg-red-600 disabled:bg-gray-500 px-6 py-2.5 rounded-xl font-medium flex items-center gap-2 transition-all"
                  >
                    <Trash2 className="h-4 w-4" />
                    {deletingId === product.id ? "Deleting..." : "Delete"}
                  </button>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Reszta strony (modal, analytics) bez zmian */}
      </div>
    </div>
  );
}