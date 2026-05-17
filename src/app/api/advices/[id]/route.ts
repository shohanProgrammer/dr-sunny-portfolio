import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const advice = await prisma.advice.findUnique({ where: { id } });
    if (!advice) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(advice);
  } catch {
    return NextResponse.json({ error: "Failed to fetch advice" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const data = await request.json();
    const advice = await prisma.advice.update({ where: { id }, data });
    return NextResponse.json(advice);
  } catch {
    return NextResponse.json({ error: "Failed to update advice" }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    await prisma.advice.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete advice" }, { status: 500 });
  }
}
