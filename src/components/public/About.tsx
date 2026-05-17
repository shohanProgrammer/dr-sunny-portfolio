"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Clock, Users, Award, Stethoscope } from "lucide-react";

interface BioData {
  name: string;
  biography: string;
  photoUrl: string;
  experience: string;
  patients: string;
  awards: string;
  specialty: string;
}

const highlights = [
  { icon: Clock, label: "Years Experience", key: "experience" as const, color: "from-blue-500 to-blue-600" },
  { icon: Users, label: "Patients Treated", key: "patients" as const, color: "from-teal-500 to-teal-600" },
  { icon: Award, label: "Awards", key: "awards" as const, color: "from-amber-500 to-amber-600" },
];

export default function About({ bio }: { bio: BioData | null }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl transform rotate-3" />
              <div className="relative h-full rounded-3xl overflow-hidden bg-surface-alt border border-border/50 shadow-xl">
                {bio?.photoUrl ? (
                  <img src={bio.photoUrl} alt={bio.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Stethoscope className="w-24 h-24 text-primary/20" />
                  </div>
                )}
              </div>
              {/* Floating card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-border/50"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-bold text-primary text-lg">{bio?.specialty || "Cardiology"}</p>
                    <p className="text-xs text-text-muted">Specialist</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 text-accent font-semibold text-sm uppercase tracking-wider mb-3">
              <span className="w-8 h-px bg-accent" />
              About Me
            </span>
            <h2 className="section-title">
              Dedicated to Your Heart Health
            </h2>
            <p className="section-subtitle mb-8 leading-relaxed">
              {bio?.biography || "A dedicated cardiologist committed to providing the highest quality cardiac care."}
            </p>

            {/* Highlight Cards */}
            <div className="grid grid-cols-3 gap-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                const value = bio?.[item.key] || "—";
                return (
                  <motion.div
                    key={item.key}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="text-center p-4 rounded-2xl bg-surface hover:bg-surface-alt transition-all duration-300 border border-border/30"
                  >
                    <div className={`w-10 h-10 mx-auto mb-3 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <p className="text-2xl font-bold text-primary">{value}</p>
                    <p className="text-xs text-text-muted mt-1">{item.label}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
