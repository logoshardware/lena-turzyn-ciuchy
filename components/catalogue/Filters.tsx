"use client";

export default function Filters({ filters, setFilters }: any) {
  return (
    <div className="flex flex-wrap gap-4 mt-6">

      {/* CATEGORY */}
      <select
        onChange={(e) =>
          setFilters({ ...filters, category: e.target.value })
        }
        className="border px-3 py-2 rounded-lg"
      >
        <option>All</option>
        <option>Men</option>
        <option>Women</option>
        <option>Footwear</option>
        <option>Accessories</option>
      </select>

      {/* SORT */}
      <select
        onChange={(e) =>
          setFilters({ ...filters, sort: e.target.value })
        }
        className="border px-3 py-2 rounded-lg"
      >
        <option value="popularity">Popularity</option>
        <option value="newest">Newest</option>
        <option value="price-asc">Price: Low → High</option>
        <option value="price-desc">Price: High → Low</option>
      </select>

      {/* PRICE */}
      <input
        type="range"
        min="10"
        max="200"
        onChange={(e) =>
          setFilters({
            ...filters,
            maxPrice: Number(e.target.value),
          })
        }
      />

      <span className="text-sm text-gray-500">
        Max €{filters.maxPrice}
      </span>
    </div>
  );
}