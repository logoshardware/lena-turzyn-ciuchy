import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// DELETE PRODUCT
export async function DELETE(req: Request) {
  try {
    let id;

    // safer parsing (handles Turbopack / edge weirdness)
    try {
      const body = await req.json();
      id = body?.id;
    } catch {
      id = null;
    }

    if (!id) {
      return NextResponse.json(
        { error: "Missing id" },
        { status: 400 }
      );
    }

    const productId = Number(id);

    if (isNaN(productId)) {
      return NextResponse.json(
        { error: "Invalid id" },
        { status: 400 }
      );
    }

    const deleted = await prisma.product.delete({
      where: {
        id: productId,
      },
    });

    return NextResponse.json({ success: true, deleted });

  } catch (error: any) {
    console.error("DELETE ERROR:", error);

    return NextResponse.json(
      { error: error.message || "Delete failed" },
      { status: 500 }
    );
  }
}