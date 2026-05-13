"use server";

import { prisma } from "@/lib/prisma";

export async function createProduct(formData: FormData) {
  await prisma.product.create({
    data: {
      name: String(formData.get("name")),
      price: Number(formData.get("price")),
    },
  });
}