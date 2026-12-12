import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function CTASection() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Glowing background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-2">
            Next-Gen Videos.
          </h2>
          <h2 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl mb-8">
            <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              Built with AI.
            </span>
          </h2>
          <a
            href="#hero"
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-base hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20"
          >
            <Sparkles className="w-5 h-5" />
            Generate AI video
          </a>
        </motion.div>
      </div>
    </section>
  );
}