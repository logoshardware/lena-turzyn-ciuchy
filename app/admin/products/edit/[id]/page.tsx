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
    category: "",
    image: "",
  });


  function handleSubmit() {
    const newProduct = {
      id: crypto.randomUUID(),
      name: form.name,
      sku: form.sku,
      price: form.price,
      category: form.category,
      image: form.image,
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
          value={form.sku}
          onChange={(e) =>
            setForm({
              ...form,
              sku: e.target.value,
            })
          }
          placeholder="SKU"
          className="border p-3 rounded-xl"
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