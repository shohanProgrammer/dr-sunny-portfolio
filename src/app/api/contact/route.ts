import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    const info = await prisma.contactInfo.findUnique({ where: { id: "main" } });
    return NextResponse.json(info);
  } catch {
    return NextResponse.json({ error: "Failed to fetch contact info" }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const data = await request.json();
    const info = await prisma.contactInfo.upsert({
      where: { id: "main" },
      update: data,
      create: { id: "main", ...data },
    });
    return NextResponse.json(info);
  } catch {
    return NextResponse.json({ error: "Failed to update contact info" }, { status: 500 });
  }
}
