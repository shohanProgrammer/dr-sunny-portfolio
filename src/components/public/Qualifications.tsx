"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  GraduationCap,
  HeartPulse,
  Activity,
  Stethoscope,
  Brain,
  Pill,
  Shield,
  Zap,
} from "lucide-react";

interface BioData {
  qualifications: string;
  specialty: string;
}

const specializations = [
  { icon: HeartPulse, label: "Heart Disease Management", color: "from-rose-500 to-rose-600" },
  { icon: Activity, label: "ECG Interpretation", color: "from-blue-500 to-blue-600" },
  { icon: Stethoscope, label: "Echocardiography", color: "from-teal-500 to-teal-600" },
  { icon: Brain, label: "Preventive Cardiology", color: "from-purple-500 to-purple-600" },
  { icon: Pill, label: "Cardiac Medication", color: "from-amber-500 to-amber-600" },
  { icon: Shield, label: "Interventional Cardiology", color: "from-emerald-500 to-emerald-600" },
  { icon: Zap, label: "Cardiac Emergency Care", color: "from-orange-500 to-orange-600" },
  { icon: HeartPulse, label: "Arrhythmia Treatment", color: "from-pink-500 to-pink-600" },
];

export default function Qualifications({ bio }: { bio: BioData | null }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const qualsList = bio?.qualifications
    ? bio.qualifications.split("|").map((q) => q.trim())
    : ["MBBS", "FCPS Cardiology (F.P)"];

  return (
    <section id="qualifications" className="section-padding bg-surface" ref={ref}>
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
            Credentials
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="section-title">Qualifications & Expertise</h2>
          <p className="section-subtitle mx-auto">
            Backed by extensive education and years of specialized training in
            cardiovascular medicine.
          </p>
        </motion.div>

        {/* Qualifications Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {qualsList.map((qual, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group relative"
              >
                <div className="flex items-center gap-3 px-6 py-4 bg-white rounded-2xl border border-border/50 shadow-sm hover:shadow-lg hover:border-accent/30 transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-primary text-sm sm:text-base">
                    {qual}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Specializations Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-primary text-center mb-8">
            Areas of Specialization
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {specializations.map((spec, index) => {
              const Icon = spec.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.08 }}
                  className="group p-5 bg-white rounded-2xl border border-border/50 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center"
                >
                  <div
                    className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${spec.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="font-medium text-text-secondary text-sm">
                    {spec.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
