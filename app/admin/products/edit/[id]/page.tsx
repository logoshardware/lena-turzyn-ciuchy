"use client";

import { useState } from "react";
import { addProduct } from "@/store/adminProducts";
import { useRouter } from "next/navigation";

export default function NewProduct() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    sku: "",
    price: 0,
    category: "Men",
    image: "",
  });

  function handleSubmit() {
    const newProduct = {
      id: Date.now(),
      slug: form.name.toLowerCase().replace(/\s+/g, "-"),
      rating: 0,
      reviews: 0,
      sizes: [],
      colors: [],
      brand: "Custom",
      description: "",
      material: "",
      features: [],
      ...form,
    };

    addProduct(newProduct);
    router.push("/admin/products");
  }

  return (
    <div className="max-w-xl">

      <h1 className="text-2xl font-semibold mb-6">
        Add Product
      </h1>

      <div className="space-y-4">

        <input
          placeholder="Name"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="SKU"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({ ...form, sku: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              price: Number(e.target.value),
            })
          }
        />

        <input
          placeholder="Image URL"
          className="border p-3 w-full"
          onChange={(e) =>
            setForm({ ...form, image: e.target.value })
          }
        />

        <button
          onClick={handleSubmit}
          className="bg-black text-white w-full py-3 rounded-lg"
        >
          Create Product
        </button>

      </div>
    </div>
  );
}