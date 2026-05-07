"use client";

import { Card, CardContent } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white p-8">
      {/* HEADER */}
      <div className="mb-6">
        <h1 className="text-4xl font-bold">Admin Dashboard</h1>
        <p className="text-zinc-400">Control your store</p>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <p className="text-zinc-400">Revenue</p>
            <h2 className="text-2xl font-bold">$12,400</h2>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <p className="text-zinc-400">Orders</p>
            <h2 className="text-2xl font-bold">128</h2>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6">
            <p className="text-zinc-400">Products</p>
            <h2 className="text-2xl font-bold">54</h2>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}