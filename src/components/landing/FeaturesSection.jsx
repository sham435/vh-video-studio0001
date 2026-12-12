import React from "react";
import { motion } from "framer-motion";
import { UserCheck, Clock, Layers, Mic, Wand2, Film, Diamond, Boxes } from "lucide-react";

const features = [
  {
    icon: UserCheck,
    title: "Consistent characters and realistic motion",
    description: "Keep characters visually consistent across scenes, preserving realism and narrative flow. Avoid continuity errors and maintain a professional, credible look in every frame.",
  },
  {
    icon: Clock,
    title: "Extended video duration",
    description: "Generate videos up to three minutes long without quality loss or pacing issues. Ideal for complete storylines, product demos, tutorials, and training videos.",
  },
  {
    icon: Layers,
    title: "Multiple ways to create",
    description: "Start from a text prompt, image, or script and generate content in any aspect ratio for YouTube, TikTok, or other platforms.",
  },
  {
    icon: Mic,
    title: "Lifelike, multilingual voiceovers",
    description: "Generate voiceovers in 50+ languages with natural tone and emotion control. Get accurate, expressive narration suited for international audiences.",
  },
  {
    icon: Wand2,
    title: "Smart edit and style consistency",
    description: "Smart Edit lets you replace subjects and change lighting without re-rendering. Style Consistency keeps colors, framing, and motion uniform across clips.",
  },
  {
    icon: Film,
    title: "Unified editing timeline",
    description: "Edit, merge clips, refine pacing, and sync visuals and sound in a single, intuitive timeline. Simplify production without relying on extra editing tools.",
  },
  {
    icon: Diamond,
    title: "High-quality output",
    description: "Export in HD, full HD, or 4K resolution. VH's AI optimizes lighting, detail, and sharpness for professional visual standards.",
  },
  {
    icon: Boxes,
    title: "Integrated creative suite",
    description: "Use built-in tools for animation, image generation, and branding to maintain a consistent visual identity and simplify all stages of content creation.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.03] to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            What makes VH AI video generator different
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            How our AI video generator combines multiple models, consistent visuals, and flexible editing to support real video production needs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group p-6 rounded-2xl border border-border/40 bg-card/50 hover:bg-card hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-sm text-foreground mb-2">{feature.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <a href="#hero" className="inline-flex px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors">
            Generate now
          </a>
        </div>
      </div>
    </section>
  );
}