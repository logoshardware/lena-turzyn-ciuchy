import { prisma } from "@/lib/prisma";

export async function createProduct(formData: FormData) {
  const name = String(formData.get("name"));
  const price = Number(formData.get("price"));

  await prisma.product.create({
    data: {
      name,
      price,
      slug: name.toLowerCase().replace(/\s+/g, "-"),
    },
  });
}