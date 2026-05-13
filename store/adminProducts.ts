import { products } from "@/data/products";

let db = [...products];

export function getProducts() {
  return db;
}
export function addProduct(product) {
  const products = getProducts();
  products.push(product);
  localStorage.setItem("products", JSON.stringify(products));
}