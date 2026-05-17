import { prisma } from "@/lib/db";
import { FileText, MapPin, Star, Mail, Image, Users } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [adviceCount, chamberCount, testimonialCount, messageCount, galleryCount, unreadCount] = await Promise.all([
    prisma.advice.count(),
    prisma.chamber.count(),
    prisma.testimonial.count(),
    prisma.message.count(),
    prisma.galleryImage.count(),
    prisma.message.count({ where: { read: false } }),
  ]);

  const stats = [
    { label: "Health Advices", value: adviceCount, icon: FileText, color: "from-blue-500 to-blue-600", href: "/admin/advices" },
    { label: "Chambers", value: chamberCount, icon: MapPin, color: "from-teal-500 to-teal-600", href: "/admin/chambers" },
    { label: "Testimonials", value: testimonialCount, icon: Star, color: "from-amber-500 to-amber-600", href: "/admin/testimonials" },
    { label: "Messages", value: messageCount, icon: Mail, color: "from-purple-500 to-purple-600", href: "/admin/messages", badge: unreadCount },
    { label: "Gallery Images", value: galleryCount, icon: Image, color: "from-pink-500 to-pink-600", href: "/admin/gallery" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-primary">Dashboard</h1>
        <p className="text-text-secondary text-sm mt-1">Welcome back! Here&apos;s an overview of your website.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href} className="admin-card hover:shadow-md transition-all group relative">
              {stat.badge ? (
                <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">{stat.badge} new</span>
              ) : null}
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-3xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-text-muted mt-1">{stat.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 admin-card">
        <h2 className="text-lg font-bold text-primary mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/admin/bio" className="btn-primary !text-sm !py-2.5"><Users className="w-4 h-4 mr-2" />Edit Profile</Link>
          <Link href="/admin/advices" className="btn-secondary !text-sm !py-2.5"><FileText className="w-4 h-4 mr-2" />New Advice</Link>
          <Link href="/admin/chambers" className="btn-secondary !text-sm !py-2.5"><MapPin className="w-4 h-4 mr-2" />Add Chamber</Link>
          <Link href="/" target="_blank" className="btn-ghost !text-sm !py-2.5">View Website →</Link>
        </div>
      </div>
    </div>
  );
}
