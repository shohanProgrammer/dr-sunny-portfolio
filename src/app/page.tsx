import { prisma } from "@/lib/db";
import Navbar from "@/components/public/Navbar";
import Hero from "@/components/public/Hero";
import About from "@/components/public/About";
import Qualifications from "@/components/public/Qualifications";
import Chambers from "@/components/public/Chambers";
import Advices from "@/components/public/Advices";
import Testimonials from "@/components/public/Testimonials";
import Contact from "@/components/public/Contact";
import Footer from "@/components/public/Footer";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [bio, chambers, advices, testimonials, contactInfo] = await Promise.all([
    prisma.bio.findUnique({ where: { id: "main" } }),
    prisma.chamber.findMany({ orderBy: { order: "asc" } }),
    prisma.advice.findMany({ where: { published: true }, orderBy: { createdAt: "desc" }, take: 6 }),
    prisma.testimonial.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.contactInfo.findUnique({ where: { id: "main" } }),
  ]);

  return (
    <main>
      <Navbar />
      <Hero bio={bio} />
      <About bio={bio} />
      <Qualifications bio={bio} />
      <Chambers chambers={chambers} />
      <Advices advices={advices} />
      <Testimonials testimonials={testimonials} />
      <Contact contactInfo={contactInfo} />
      <Footer bio={bio} contactInfo={contactInfo} />
    </main>
  );
}
