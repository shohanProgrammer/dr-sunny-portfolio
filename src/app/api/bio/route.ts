import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    const bio = await prisma.bio.findUnique({ where: { id: "main" } });
    return NextResponse.json(bio);
  } catch {
    return NextResponse.json({ error: "Failed to fetch bio" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const data = await request.json();
    const bio = await prisma.bio.upsert({
      where: { id: "main" },
      update: data,
      create: { id: "main", ...data },
    });
    return NextResponse.json(bio);
  } catch {
    return NextResponse.json({ error: "Failed to update bio" }, { status: 500 });
  }
}
