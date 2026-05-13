"use client";

import { useEffect, useState } from "react";
export default function ProductsPage() {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  // =========================
  // STATES
  // =========================
  const [products, setProducts] = useState<any[]>([]);

  const [open, setOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  const [editId, setEditId] = useState<string | null>(null);

  // =========================
  // PRODUCT FORM
  // =========================
  const [form, setForm] = useState({
    name: "",
    price: "",
    stock: "",
    description: "",
  });

  // =========================
  // IMAGES
  // =========================
  const [images, setImages] = useState<string[]>([]);

  // =========================
  // VARIANTS
  // =========================
  const [variants, setVariants] = useState([
    {
      name: "Default",
      sku: "",
      price: 0,
      stock: 0,
    },
  ]);

  // =========================
  // LOAD PRODUCTS
  // =========================
  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      const res = await fetch("/api/products");

      if (!res.ok) {
        console.error("API ERROR:", res.status);
        setProducts([]);
        return;
      }

      const data = await res.json();

      setProducts(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error("FETCH ERROR:", err);
      setProducts([]);
    }
  }

  // =========================
  // SAVE PRODUCT
  // =========================
  async function saveProduct() {
    try {
      setLoading(true);

      const res = await fetch("/api/products", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: form.name,
          description: form.description,
          price: Number(form.price),
          stock: Number(form.stock),

          images,
          variants,
        }),
      });

      const data = await res.json();

      console.log("CREATED:", data);

      if (!res.ok) {
        alert(data.error || "Failed to save product");
        return;
      }

      // RESET FORM
      setForm({
        name: "",
        price: "",
        stock: "",
        description: "",
      });

      setImages([]);

      setVariants([
        {
          name: "Default",
          sku: "",
          price: 0,
          stock: 0,
        },
      ]);

      setEditId(null);

      setOpen(false);

      loadProducts();

    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  // =========================
  // DELETE PRODUCT
  // =========================
  async function deleteProduct(id: number) {
    const confirmed = confirm("Delete this product?");
    if (!confirmed) return;

    setDeletingId(String(id));

    try {
      const res = await fetch("/api/products", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
      });

      const data = await res.json().catch(() => null);

      if (!res.ok) {
        throw new Error(data?.error || "Delete failed");
      }

      // instant UI update
      setProducts((prev) =>
        prev.filter((p) => p.id !== id)
      );

    } catch (err: any) {
      console.error(err);
      alert(err.message || "Delete failed");
    } finally {
      setDeletingId(null);
    }
  }
  // =========================
  // EDIT PRODUCT
  // =========================
  function startEdit(p: any) {
    setForm({
      name: p.name || "",
      price: String(p.price || ""),
      stock: String(p.stock || ""),
      description: p.description || "",
    });

    setImages(
      Array.isArray(p.images)
        ? p.images.map((i: any) => i.url || i)
        : []
    );

    setVariants(
      Array.isArray(p.variants) &&
        p.variants.length > 0
        ? p.variants
        : [
          {
            name: "Default",
            sku: "",
            price: 0,
            stock: 0,
          },
        ]
    );

    setEditId(p.id);

    setOpen(true);
  }

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Products
          </h1>

          <p className="text-zinc-400 mt-1">
            Manage inventory and products
          </p>
        </div>

        <button
          onClick={() => {
            setEditId(null);

            setForm({
              name: "",
              price: "",
              stock: "",
              description: "",
            });

            setImages([]);

            setOpen(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-xl"
        >
          + Add Product
        </button>

      </div>

      {/* PRODUCTS TABLE */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-zinc-950 text-zinc-400">
            <tr>
              <th className="p-4 text-left">
                Product
              </th>

              <th className="text-left">
                Price
              </th>

              <th className="text-left">
                Stock
              </th>

              <th className="text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="p-6 text-center text-zinc-500"
                >
                  No products found
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr
                  key={p.id}
                  className="border-t border-zinc-800"
                >

                  {/* PRODUCT */}
                  <td className="p-4">

                    <div className="flex items-center gap-3">

                      {p.image && (
                        <img
                          src={p.image}
                          className="w-14 h-14 object-cover rounded-xl"
                        />
                      )}

                      <div>
                        <p className="font-medium">
                          {p.name}
                        </p>

                        <p className="text-xs text-zinc-500">
                          {p.description}
                        </p>
                      </div>

                    </div>

                  </td>

                  {/* PRICE */}
                  <td>
                    €{p.price}
                  </td>

                  {/* STOCK */}
                  <td>
                    {p.stock}
                  </td>

                  {/* ACTIONS */}
                  <td className="space-x-3">

                    <button
                      onClick={() => startEdit(p)}
                      className="text-blue-400 hover:text-blue-300"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteProduct(p.id)}
                      disabled={deletingId === String(p.id)}
                      className="text-red-400 hover:text-red-300 disabled:opacity-50"
                    >
                      {deletingId === String(p.id) ? "Deleting..." : "Delete"}
                    </button>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">

          <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">

            <h2 className="text-xl font-semibold">
              {editId
                ? "Edit Product"
                : "New Product"}
            </h2>

            {/* NAME */}
            <input
              className="w-full p-3 rounded-xl bg-zinc-800 outline-none"
              placeholder="Product Name"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
            />

            {/* PRICE */}
            <input
              className="w-full p-3 rounded-xl bg-zinc-800 outline-none"
              placeholder="Price"
              value={form.price}
              onChange={(e) =>
                setForm({
                  ...form,
                  price: e.target.value,
                })
              }
            />

            {/* STOCK */}
            <input
              type="number"
              className="w-full p-3 rounded-xl bg-zinc-800 outline-none"
              placeholder="Stock"
              value={form.stock}
              onChange={(e) =>
                setForm({
                  ...form,
                  stock: e.target.value,
                })
              }
            />

            {/* DESCRIPTION */}
            <textarea
              className="w-full p-3 rounded-xl bg-zinc-800 outline-none"
              placeholder="Description"
              value={form.description}
              onChange={(e) =>
                setForm({
                  ...form,
                  description: e.target.value,
                })
              }
            />

            {/* IMAGE URL */}
            <input
              className="w-full p-3 rounded-xl bg-zinc-800 outline-none"
              placeholder="Paste image URL and press Enter"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();

                  const value =
                    e.currentTarget.value.trim();

                  if (!value) return;

                  setImages([
                    ...images,
                    value,
                  ]);

                  e.currentTarget.value = "";
                }
              }}
            />

            {/* IMAGE PREVIEW */}
            <div className="flex flex-wrap gap-2">

              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-16 h-16 object-cover rounded-lg border border-zinc-700"
                />
              ))}

            </div>

            {/* ACTIONS */}
            <div className="flex justify-end gap-2 pt-2">

              <button
                onClick={() => setOpen(false)}
                className="px-4 py-2 border border-zinc-700 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={saveProduct}
                disabled={loading}
                className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-xl"
              >
                {loading
                  ? "Saving..."
                  : "Save Product"}
              </button>

            </div>

          </div>

        </div>
      )}
    </div>
  );
}

