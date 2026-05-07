import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const [products, orders] = await Promise.all([
    prisma.product.count(),
    prisma.order.findMany(),
  ]);

  const revenue = orders.reduce((a, b) => a + (b.total || 0), 0);

  return NextResponse.json({
    products,
    orders: orders.length,
    revenue,
    users: 120,
  });
}