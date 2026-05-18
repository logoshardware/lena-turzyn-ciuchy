import { NextRequest, NextResponse } from "next/server";

// GET
export async function GET(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  return NextResponse.json({
    message: "Order fetched successfully",
    orderId: id,
  });
}

// PATCH
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const body = await req.json();
  const { id } = await context.params;

  return NextResponse.json({
    message: "Order updated",
    orderId: id,
    data: body,
  });
}

// DELETE
export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  return NextResponse.json({
    message: "Order deleted",
    orderId: id,
  });
}