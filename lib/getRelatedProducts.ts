export function getRelatedProducts(products: any[], product: any) {
  return products
    .filter(
      (p) =>
        p.category === product.category &&
        p.id !== product.id
    )
    .slice(0, 4);
}