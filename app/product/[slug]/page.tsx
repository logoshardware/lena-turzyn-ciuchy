import { products } from "@/data/products";
import { notFound } from "next/navigation";
import ProductClient from "./ProductClient";   // ← we'll create this next

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find((p) => p.slug === slug);

  if (!product) return notFound();

  return <ProductClient product={product} />;
}



