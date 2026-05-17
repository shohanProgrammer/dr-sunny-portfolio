"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { MapPin, Clock, Phone, Calendar } from "lucide-react";

interface Chamber {
  id: string;
  name: string;
  address: string;
  days: string;
  hours: string;
  phone: string;
  mapEmbed: string;
}

export default function Chambers({ chambers }: { chambers: Chamber[] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  if (!chambers?.length) return null;

  return (
    <section id="chambers" className="section-padding bg-white" ref={ref}>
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
            Locations
            <span className="w-8 h-px bg-accent" />
          </span>
          <h2 className="section-title">Chamber Locations</h2>
          <p className="section-subtitle mx-auto">
            Visit any of the following clinic locations for consultation and
            treatment.
          </p>
        </motion.div>

        {/* Chamber Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {chambers.map((chamber, index) => (
            <motion.div
              key={chamber.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + index * 0.15, duration: 0.6 }}
              className="group card overflow-hidden"
            >
              {/* Map Embed */}
              {chamber.mapEmbed && (
                <div className="h-48 w-full overflow-hidden bg-surface-alt">
                  <iframe
                    src={chamber.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Map of ${chamber.name}`}
                  />
                </div>
              )}

              <div className="p-6">
                <h3 className="text-lg font-bold text-primary mb-4 group-hover:text-accent transition-colors">
                  {chamber.name}
                </h3>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {chamber.address}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/5 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-accent" />
                    </div>
                    <p className="text-sm text-text-secondary">{chamber.days}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-blue-500" />
                    </div>
                    <p className="text-sm text-text-secondary">{chamber.hours}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-emerald-500" />
                    </div>
                    <a
                      href={`tel:${chamber.phone}`}
                      className="text-sm text-accent font-medium hover:underline"
                    >
                      {chamber.phone}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
