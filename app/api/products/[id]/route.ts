import { NextRequest, NextResponse } from "next/server";

// GET - Fetch single product
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // TODO: Replace with real database query (Prisma, Drizzle, etc.)
  return NextResponse.json({
    id,
    name: "Sample Product",
    price: 129.99,
    slug: `product-${id}`,
    images: ["/images/placeholder.jpg"],
    inStock: true,
    description: "Product description here...",
  });
}

// PUT - Update product
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  return NextResponse.json({
    message: `Product ${id} updated`,
    id,
    ...body,
  });
}

// DELETE - Delete product
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  return NextResponse.json({
    message: `Product ${id} deleted successfully`,
  });
}