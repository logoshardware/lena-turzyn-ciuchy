import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    console.log("PRODUCT BODY:", body);

    const product = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description || "",
        price: Number(body.price || 0),
        stock: Number(body.stock || 0),
        image: body.image || "",

        // ✅ SAFE FIX (prevents crash)
        images: {
          create: (body.images ?? []).map((url: string) => ({
            url,
          })),
        },

        variants: {
          create: (body.variants ?? []).map((v: any) => ({
            name: v.name || "Default",
            sku: v.sku || "",
            price: Number(v.price || 0),
            stock: Number(v.stock || 0),
          })),
        },
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("PRODUCT CREATE ERROR:", error);

    return NextResponse.json(
      { error: "Product creation failed" },
      { status: 500 }
    );
  }
}