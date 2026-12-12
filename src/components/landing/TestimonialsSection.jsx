import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    text: "VH has been an essential tool in my role as an internal communications professional. Its ease of use and extensive template library have allowed me to deliver impactful videos efficiently. The recent updates — especially new templates and improved AI functionality — have taken the platform to the next level.",
    author: "Gleydson Martins",
    role: "Internal Communications Specialist",
    initials: "GM",
  },
  {
    text: "I was amazed at how quickly I could go from a simple text description to a polished, professional video. The AI models capture the mood and style perfectly. This has completely transformed our content production workflow.",
    author: "Sarah Chen",
    role: "Marketing Director",
    initials: "SC",
  },
  {
    text: "As a solo content creator, having access to multiple AI video models in one place is a game-changer. I can experiment with different styles and find exactly what works for my brand without switching between tools.",
    author: "Marcus Rivera",
    role: "YouTube Creator",
    initials: "MR",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  const t = testimonials[current];

  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent pointer-events-none" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-3">
            See why people love us
          </h2>
          <p className="text-muted-foreground">
            Creators love how easy it is to make stunning videos in minutes with VH AI.
          </p>
        </motion.div>

        <motion.div
          key={current}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
          className="rounded-2xl border border-border/50 bg-card/60 backdrop-blur-sm p-8 sm:p-12 text-center relative"
        >
          <Quote className="w-10 h-10 text-primary/20 mx-auto mb-6" />
          <p className="text-foreground text-base sm:text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
            {t.text}
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary/15 flex items-center justify-center">
              <span className="text-primary font-bold text-sm">{t.initials}</span>
            </div>
            <div className="text-left">
              <p className="font-semibold text-foreground text-sm">{t.author}</p>
              <p className="text-xs text-muted-foreground">{t.role}</p>
            </div>
          </div>
        </motion.div>

        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${
                  current === i ? "bg-primary w-6" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-border transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}