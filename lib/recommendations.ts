export function getRecommendations(products: any[], current: any) {
  return products
    .filter((p) => p.category === current.category && p.id !== current.id)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);
}