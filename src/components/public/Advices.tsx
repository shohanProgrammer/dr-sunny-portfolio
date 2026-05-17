"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar, ArrowRight, BookOpen } from "lucide-react";
import Link from "next/link";

interface Advice {
  id: string;
  title: string;
  excerpt: string;
  coverImage: string;
  createdAt: Date | string;
}

export default function Advices({ advices }: { advices: Advice[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (!advices?.length) return null;

  return (
    <section id="advices" className="section-padding bg-surface" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-3">
            <span className="w-8 h-px bg-accent" />
            Health Tips
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="section-title">Health Advice</h2>
          <p className="section-subtitle mx-auto">
            Expert health guidance and tips to help you maintain a healthy heart
            and lifestyle.
          </p>
        </motion.div>

        {/* Advice Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {advices.map((advice, index) => (
            <motion.div
              key={advice.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.6 }}
            >
              <Link
                href={`/advice/${advice.id}`}
                className="group card flex flex-col h-full"
              >
                {/* Cover Image */}
                <div className="h-48 bg-gradient-to-br from-primary/5 to-accent/5 flex items-center justify-center overflow-hidden">
                  {advice.coverImage ? (
                    <img
                      src={advice.coverImage}
                      alt={advice.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <BookOpen className="w-12 h-12 text-primary/20" />
                  )}
                </div>

                <div className="p-6 flex flex-col flex-1">
                  {/* Date */}
                  <div className="flex items-center gap-2 text-text-muted text-sm mb-3">
                    <Calendar className="w-4 h-4" />
                    {new Date(advice.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </div>

                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors line-clamp-2">
                    {advice.title}
                  </h3>

                  <p className="text-text-secondary text-sm leading-relaxed flex-1 line-clamp-3">
                    {advice.excerpt}
                  </p>

                  <div className="mt-4 flex items-center gap-2 text-accent font-semibold text-sm group-hover:gap-3 transition-all">
                    Read More
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
