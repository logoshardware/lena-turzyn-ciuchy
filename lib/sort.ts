export type SortType = "price-asc" | "price-desc" | "newest" | "popularity";

export function sortProducts(products: any[], sort: SortType) {
  const arr = [...products];

  switch (sort) {
    case "price-asc":
      return arr.sort((a, b) => a.price - b.price);

    case "price-desc":
      return arr.sort((a, b) => b.price - a.price);

    case "newest":
      return arr.sort((a, b) => b.id - a.id);

    case "popularity":
      return arr.sort((a, b) => b.reviews - a.reviews);

    default:
      return arr;
  }
}