"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

type Order = {
  id: string;
  customer?: string;
  total: number;
  status: "pending" | "paid" | "shipped";
  createdAt: string;
  items?: {
    name: string;
    price: number;
    qty: number;
  }[];
};

export default function OrderDetailsPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrder();
  }, []);

  async function loadOrder() {
    try {
      const res = await fetch(`/api/orders/${id}`);
      const data = await res.json();
      setOrder(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  // =========================
  // 🚚 UPDATE SHIPPING STATUS
  // =========================
  async function updateStatus(status: Order["status"]) {
    if (!order) return;

    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    const data = await res.json();
    setOrder(data);
  }

  if (loading) {
    return <div className="p-6">Loading order...</div>;
  }

  if (!order) {
    return <div className="p-6">Order not found</div>;
  }

  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-semibold">
          Order #{order.id.slice(0, 6)}
        </h1>
        <p className="text-gray-500">
          {order.customer || "Guest"} •{" "}
          {new Date(order.createdAt).toLocaleString()}
        </p>
      </div>

      {/* STATUS BOX */}
      <div className="p-4 border rounded-xl flex items-center justify-between">

        <div>
          <p className="text-gray-500 text-sm">Status</p>
          <h2 className="text-xl font-semibold">{order.status}</h2>
        </div>

        <div className="flex gap-2">

          <button
            onClick={() => updateStatus("pending")}
            className="px-4 py-2 rounded-xl border"
          >
            Pending
          </button>

          <button
            onClick={() => updateStatus("paid")}
            className="px-4 py-2 rounded-xl border"
          >
            Paid
          </button>

          <button
            onClick={() => updateStatus("shipped")}
            className="px-4 py-2 rounded-xl bg-black text-white"
          >
            Mark Shipped
          </button>

        </div>
      </div>

      {/* ORDER ITEMS */}
      <div className="border rounded-xl overflow-hidden">

        <div className="grid grid-cols-3 bg-gray-50 p-4 text-sm font-medium">
          <div>Product</div>
          <div>Qty</div>
          <div>Price</div>
        </div>

        {(order.items || []).map((item, i) => (
          <div key={i} className="grid grid-cols-3 p-4 border-t text-sm">
            <div>{item.name}</div>
            <div>{item.qty}</div>
            <div>€{item.price}</div>
          </div>
        ))}

      </div>

      {/* TOTAL */}
      <div className="text-right">
        <p className="text-gray-500">Total</p>
        <h2 className="text-2xl font-semibold">€{order.total}</h2>
      </div>

    </div>
  );
}