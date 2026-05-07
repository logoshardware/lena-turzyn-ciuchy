export function searchProducts(products: any[], query: string) {
  if (!query) return products;

  const q = query.toLowerCase();

  return products.filter((p) =>
    p.name.toLowerCase().includes(q) ||
    p.brand.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q) ||
    p.sku.toLowerCase().includes(q) // 👈 NEW
  );
}