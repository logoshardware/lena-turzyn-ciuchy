import { NextResponse } from "next/server";

let orders = [
  {
    id: "1",
    customer: "John Doe",
    total: 120,
    status: "pending",
    createdAt: new Date().toISOString(),
    items: [
      { name: "T-Shirt", price: 60, qty: 2 },
    ],
  },
];

export async function GET(_: Request, { params }: any) {
  const order = orders.find((o) => o.id === params.id);
  return NextResponse.json(order || null);
}

export async function PATCH(req: Request, { params }: any) {
  const body = await req.json();

  orders = orders.map((o) =>
    o.id === params.id ? { ...o, ...body } : o
  );

  const updated = orders.find((o) => o.id === params.id);

  return NextResponse.json(updated);
}