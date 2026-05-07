import { products } from "@/data/products";

let db = [...products];

export function getProducts() {
  return db;
}