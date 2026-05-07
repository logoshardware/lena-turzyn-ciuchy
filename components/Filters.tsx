"use client";

export default function Filters({ setCategory }: any) {
  const categories = ["All", "Men", "Women", "Footwear", "Accessories"];

  return (
    <div className="flex gap-3 flex-wrap mb-6">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className="px-4 py-2 bg-gray-100 rounded-xl hover:bg-black hover:text-white transition"
        >
          {cat}
        </button>
      ))}
    </div>
  );
}