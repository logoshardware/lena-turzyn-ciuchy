"use client";

export default function SearchBar({ value, setValue }: any) {
  return (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder="Search products, brands..."
      className="w-full px-4 py-3 border rounded-xl"
    />
  );
}