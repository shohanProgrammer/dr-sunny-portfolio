"use client";

import { motion } from "framer-motion";
import { Heart, ArrowDown, Award, Users, Clock } from "lucide-react";

interface BioData {
  name: string;
  qualifications: string;
  tagline: string;
  photoUrl: string;
  experience: string;
  patients: string;
  awards: string;
  ctaLink: string;
}

export default function Hero({ bio }: { bio: BioData | null }) {
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToAbout = () => {
    document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-primary to-primary-light" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-light rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
        backgroundSize: "40px 40px",
      }} />

      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center lg:text-left"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-sm font-medium mb-6"
            >
              <Heart className="w-4 h-4 text-accent-light" fill="currentColor" />
              Specialist in Cardiology
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4"
            >
              {bio?.name || "Dr. Md. Sanwar Hossain"}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-white/70 mb-2 font-medium"
            >
              {bio?.qualifications || "MBBS, FCPS Cardiology"}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl sm:text-2xl text-accent-light font-light italic mb-8"
            >
              &ldquo;{bio?.tagline || "Caring for Hearts with Expertise"}&rdquo;
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button onClick={scrollToContact} className="btn-primary !text-base !px-8 !py-4">
                Book an Appointment
              </button>
              <button onClick={scrollToAbout} className="inline-flex items-center justify-center gap-2 px-8 py-4 text-white/90 font-semibold rounded-xl border-2 border-white/20 hover:bg-white/10 transition-all duration-300">
                Learn More
              </button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10"
            >
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-1">
                  <Clock className="w-4 h-4 text-accent-light" />
                  <span className="text-2xl sm:text-3xl font-bold text-white">{bio?.experience || "15+"}</span>
                </div>
                <span className="text-sm text-white/50">Years Experience</span>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-1">
                  <Users className="w-4 h-4 text-accent-light" />
                  <span className="text-2xl sm:text-3xl font-bold text-white">{bio?.patients || "10,000+"}</span>
                </div>
                <span className="text-sm text-white/50">Patients Treated</span>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-2 mb-1">
                  <Award className="w-4 h-4 text-accent-light" />
                  <span className="text-2xl sm:text-3xl font-bold text-white">{bio?.awards || "20+"}</span>
                </div>
                <span className="text-sm text-white/50">Awards & Certifications</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Photo */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent/30 to-accent-dark/30 rounded-3xl blur-2xl" />
              <div className="relative w-80 h-96 rounded-3xl bg-gradient-to-br from-white/20 to-white/5 backdrop-blur-sm border border-white/20 overflow-hidden flex items-center justify-center">
                {bio?.photoUrl ? (
                  <img
                    src={bio.photoUrl}
                    alt={bio.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="text-center p-8">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
                      <Heart className="w-12 h-12 text-accent-light" />
                    </div>
                    <p className="text-white/60 text-sm">Doctor&apos;s Photo</p>
                  </div>
                )}
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-accent/20 rounded-2xl backdrop-blur-sm border border-accent/20 flex items-center justify-center">
                <Heart className="w-8 h-8 text-accent-light" fill="currentColor" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <button onClick={scrollToAbout} className="flex flex-col items-center gap-2 text-white/40 hover:text-white/60 transition-colors">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </button>
      </motion.div>
    </section>
  );
}
