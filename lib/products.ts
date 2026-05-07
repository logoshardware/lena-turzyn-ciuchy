let products = [
  { id: 1, name: "Nike Shoes", price: 120 },
  { id: 2, name: "Adidas Hoodie", price: 80 },
];

export async function getProducts() {
  return products;
}

export async function addProduct(product: any) {
  products.push({
    id: Date.now(),
    ...product,
    price: Number(product.price),
  });
}