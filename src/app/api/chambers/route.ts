import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    const chambers = await prisma.chamber.findMany({ orderBy: { order: "asc" } });
    return NextResponse.json(chambers);
  } catch {
    return NextResponse.json({ error: "Failed to fetch chambers" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const data = await request.json();
    const chamber = await prisma.chamber.create({ data });
    return NextResponse.json(chamber, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create chamber" }, { status: 500 });
  }
}
