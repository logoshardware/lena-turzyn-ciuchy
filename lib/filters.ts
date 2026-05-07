export function filterProducts(products: any[], filters: any) {
  return products.filter((p) => {
    const categoryMatch =
      filters.category === "All" || p.category === filters.category;

    const priceMatch =
      p.price <= filters.maxPrice;

    const ratingMatch =
      p.rating >= filters.minRating;

    return categoryMatch && priceMatch && ratingMatch;
  });
}