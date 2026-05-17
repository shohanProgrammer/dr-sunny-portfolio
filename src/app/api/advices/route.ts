import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    const advices = await prisma.advice.findMany({ orderBy: { createdAt: "desc" } });
    return NextResponse.json(advices);
  } catch {
    return NextResponse.json({ error: "Failed to fetch advices" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const data = await request.json();
    const advice = await prisma.advice.create({ data });
    return NextResponse.json(advice, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create advice" }, { status: 500 });
  }
}
