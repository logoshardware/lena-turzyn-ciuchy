// app/api/auth/_log/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    // Opcjonalnie możesz logować do konsoli lub pliku
    console.log("[AUTH LOG]", body);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[AUTH LOG ERROR]", error);
    return NextResponse.json({ success: false }, { status: 200 });
  }
}