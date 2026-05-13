// app/api/products/route.ts
import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
// GET
export async function GET() {
  const products = await prisma.product.findMany();
  return NextResponse.json(products);
}

// POST
export async function POST(req: Request) {
  const body = await req.json();

  const product = await prisma.product.create({
    data: {
      name: body.name,
      price: body.price,
      description: body.description,
      image: body.image,
      stock: body.stock ?? 0,
      slug: body.name.toLowerCase().replace(/\s+/g, "-"),
    },
  });

  return NextResponse.json(product);
}

// DELETE (FIXED)
export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();

    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const deleted = await prisma.product.delete({
      where: {
        id: String(id),   // ← WAŻNE: String, nie Number!
      },
    });

    return NextResponse.json({ success: true, deleted });
  } catch (error: any) {
    console.error("Delete error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to delete product" },
      { status: 500 }
    );
  }
}