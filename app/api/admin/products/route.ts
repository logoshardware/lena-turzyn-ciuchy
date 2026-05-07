import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      include: {
        variants: true,
        images: true,
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("PRODUCTS API ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const product = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description,
        images: {
          create:
            body.images?.map((url: string) => ({
              url,
            })) || [],
        },
        variants: {
          create:
            body.variants?.map((v: any) => ({
              name: v.name,
              sku: v.sku,
              price: Number(v.price),
              stock: Number(v.stock),
            })) || [],
        },
      },
    });

    return NextResponse.json(product);
  } catch (error) {
    console.error("PRODUCT CREATE ERROR:", error);

    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}