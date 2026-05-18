type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
};

export function getProducts(): Product[] {
  if (typeof window === "undefined") return [];

  const db = localStorage.getItem("products");

  return db ? JSON.parse(db) : [];
}

export function addProduct(product: Product) {
  const products = getProducts();

  products.push(product);

  localStorage.setItem(
    "products",
    JSON.stringify(products)
  );
}