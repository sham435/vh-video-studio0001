import React from "react";
import { motion } from "framer-motion";
import { Lightbulb, SlidersHorizontal, Download } from "lucide-react";

const steps = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Enter your idea",
    description: "Write your script, describe your concept, or upload an image, and let AI understand your vision.",
    img: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=500&h=350&fit=crop",
  },
  {
    icon: SlidersHorizontal,
    number: "02",
    title: "Choose your style and settings",
    description: "Select your preferred video style and customize key details like voiceovers, aspect ratio and duration. Adjust visuals and settings to match your creative goals.",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=350&fit=crop",
  },
  {
    icon: Download,
    number: "03",
    title: "Generate, edit, and export",
    description: "Generate your video in seconds, then refine it with our editing tools. Modify scenes, polish your story, and export your final AI-generated video ready to share anywhere.",
    img: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=500&h=350&fit=crop",
  },
];

export default function HowToSection() {
  return (
    <section id="how-to" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading font-bold text-3xl sm:text-4xl text-foreground text-center mb-14"
        >
          How to create videos with AI
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl border border-border/40 bg-card/50 overflow-hidden hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-xs font-bold text-primary/60">{step.number}</span>
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <a href="#hero" className="inline-flex px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors">
            Generate AI video
          </a>
        </div>
      </div>
    </section>
  );
}