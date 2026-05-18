import { NextRequest, NextResponse } from "next/server";

// GET - Fetch single order
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // TODO: Replace with real database query
  return NextResponse.json({
    id,
    orderNumber: `ORD-${id}`,
    status: "pending",
    total: 129.99,
    customer: {
      name: "Lena Turzyn",
      email: "lena@example.com",
    },
    createdAt: new Date().toISOString(),
  });
}

// POST - Create new order (optional, usually not under [id])
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  // TODO: Save to database
  return NextResponse.json({
    message: "Order created",
    id,
    ...body,
  }, { status: 201 });
}

// PUT - Update order
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();

  // TODO: Update in database
  return NextResponse.json({
    message: `Order ${id} updated`,
    id,
    ...body,
  });
}

// DELETE - Delete order
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  // TODO: Delete from database
  return NextResponse.json({
    message: `Order ${id} deleted successfully`,
  });
}