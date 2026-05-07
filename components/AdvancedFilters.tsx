"use client";

export default function AdvancedFilters({
  setCategory,
  setMaxPrice,
  setMinRating,
}: any) {
  return (
    <div className="flex flex-wrap gap-4 mb-6">
      {/* CATEGORY */}
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="All">All</option>
        <option value="Men">Men</option>
        <option value="Women">Women</option>
        <option value="Footwear">Footwear</option>
      </select>

      {/* PRICE */}
      <select onChange={(e) => setMaxPrice(Number(e.target.value))}>
        <option value="999">Any Price</option>
        <option value="50">Under €50</option>
        <option value="100">Under €100</option>
      </select>

      {/* RATING */}
      <select onChange={(e) => setMinRating(Number(e.target.value))}>
        <option value="0">All Ratings</option>
        <option value="4">4+ Stars</option>
        <option value="4.5">4.5+ Stars</option>
      </select>
    </div>
  );
}