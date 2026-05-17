import { prisma } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Calendar, Heart } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdviceDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const advice = await prisma.advice.findUnique({ where: { id } });
  if (!advice) notFound();

  return (
    <main className="min-h-screen bg-surface">
      {/* Header */}
      <div className="bg-gradient-to-br from-primary-dark via-primary to-primary-light py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <Link href="/#advices" className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" />Back to Home
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{advice.title}</h1>
          <div className="flex items-center gap-4 text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              {new Date(advice.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </div>
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4" />Health Advice
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-sm border border-border/50 p-8 md:p-12">
          {advice.coverImage && (
            <img src={advice.coverImage} alt={advice.title} className="w-full h-64 md:h-80 object-cover rounded-xl mb-8" />
          )}
          <div className="advice-content" dangerouslySetInnerHTML={{ __html: advice.body }} />
        </div>
      </div>
    </main>
  );
}
