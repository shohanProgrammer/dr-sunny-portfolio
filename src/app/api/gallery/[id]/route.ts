import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getAuthUser } from "@/lib/auth";
import { unlink } from "fs/promises";
import { join } from "path";

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const user = await getAuthUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const { id } = await params;
    const image = await prisma.galleryImage.findUnique({ where: { id } });
    if (image?.url?.startsWith("/uploads/")) {
      try {
        await unlink(join(process.cwd(), "public", image.url));
      } catch { /* file may not exist */ }
    }
    await prisma.galleryImage.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to delete image" }, { status: 500 });
  }
}
