"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { prisma } from "@/lib/prisma";
// Server Action (we define it here for simplicity)
async function createProduct(formData: FormData) {
  "use server";

  const name = formData.get("name") as string;
  const sku = formData.get("sku") as string;
  const price = parseFloat(formData.get("price") as string);
  const description = formData.get("description") as string;
  const image = formData.get("image") as string;
  const imagesRaw = formData.get("images") as string; // comma-separated
  const specs = formData.get("specs") as string;
  const variantsRaw = formData.get("variants") as string; // JSON string

  // Auto-generate clean slug
  const slug = name
    .toLowerCase()
    .trim()
    .replaceAll(" ", "-")
    .replace(/[^a-z0-9-]/g, "");

  const images = imagesRaw
    ? imagesRaw.split(",").map((url) => url.trim()).filter(Boolean)
    : image
    ? [image]
    : [];

  const variants = variantsRaw ? JSON.parse(variantsRaw) : [];

  try {
    await prisma.product.create({
      data: {
        name,
        slug,
        sku: sku || null,
        price,
        description,
        image: image || null,
        images,
        variants: variants.length ? variants : null,
        specs: specs || null,
      },
    });

    // Refresh the products list
    // revalidatePath("/admin/products"); // uncomment if you use it
  } catch (error) {
    console.error("Create product error:", error);
    throw new Error("Failed to create product. Please check your data.");
  }
}

export default function NewProductPage() {
  const router = useRouter();
  const [variants, setVariants] = useState<Array<{ name: string; price?: number }>>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const addVariant = () => {
    setVariants([...variants, { name: "", price: undefined }]);
  };

  const updateVariant = (index: number, field: "name" | "price", value: string | number) => {
    const newVariants = [...variants];
    newVariants[index] = { ...newVariants[index], [field]: value };
    setVariants(newVariants);
  };

  const removeVariant = (index: number) => {
    setVariants(variants.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(e.currentTarget);

    // Add variants as JSON string
    formData.append("variants", JSON.stringify(variants));

    try {
      await createProduct(formData);
      setMessage("✅ Product created successfully!");
      setTimeout(() => {
        router.push("/admin/products"); // go back to products list
      }, 800);
    } catch (err: any) {
      setMessage("❌ " + (err.message || "Something went wrong"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-8">
      <h1 className="text-3xl font-semibold mb-8">Add New Product</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium mb-1">Product Name *</label>
          <input
            name="name"
            required
            className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
            placeholder="Wireless Headphones Pro"
          />
        </div>

        {/* SKU */}
        <div>
          <label className="block text-sm font-medium mb-1">SKU</label>
          <input
            name="sku"
            className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
            placeholder="WH-PRO-001"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium mb-1">Price (€) *</label>
          <input
            name="price"
            type="number"
            step="0.01"
            required
            className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
            placeholder="129.99"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium mb-1">Description *</label>
          <textarea
            name="description"
            required
            rows={4}
            className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
            placeholder="Premium noise-cancelling wireless headphones..."
          />
        </div>

        {/* Main Image */}
        <div>
          <label className="block text-sm font-medium mb-1">Main Image URL</label>
          <input
            name="image"
            type="url"
            className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
            placeholder="https://example.com/headphones.jpg"
          />
        </div>

        {/* Additional Images (comma separated) */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Additional Images (comma separated)
          </label>
          <input
            name="images"
            className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
            placeholder="https://...1.jpg,https://...2.jpg"
          />
        </div>

        {/* Specs */}
        <div>
          <label className="block text-sm font-medium mb-1">Specs (optional)</label>
          <textarea
            name="specs"
            rows={3}
            className="w-full px-4 py-3 border border-zinc-300 rounded-xl focus:outline-none focus:border-black"
            placeholder="Battery: 30h&#10;Bluetooth: 5.3&#10;..."
          />
        </div>

        {/* VARIANTS */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium">Variants</label>
            <button
              type="button"
              onClick={addVariant}
              className="text-sm bg-zinc-100 hover:bg-zinc-200 px-3 py-1 rounded-lg"
            >
              + Add Variant
            </button>
          </div>

          {variants.map((variant, index) => (
            <div key={index} className="flex gap-3 mb-3">
              <input
                type="text"
                value={variant.name}
                onChange={(e) => updateVariant(index, "name", e.target.value)}
                placeholder="Color / Size"
                className="flex-1 px-4 py-3 border border-zinc-300 rounded-xl"
              />
              <input
                type="number"
                step="0.01"
                value={variant.price || ""}
                onChange={(e) => updateVariant(index, "price", parseFloat(e.target.value))}
                placeholder="Price"
                className="w-28 px-4 py-3 border border-zinc-300 rounded-xl"
              />
              <button
                type="button"
                onClick={() => removeVariant(index)}
                className="px-4 text-red-500 hover:text-red-700"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-black text-white py-4 rounded-2xl font-medium text-lg hover:bg-zinc-800 transition disabled:opacity-50"
        >
          {loading ? "Creating Product..." : "Create Product"}
        </button>

        {message && (
          <p className="text-center text-sm mt-4">{message}</p>
        )}
      </form>
    </div>
  );
}