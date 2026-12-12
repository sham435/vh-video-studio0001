import React from "react";
import { motion } from "framer-motion";
import { Video, Image, Clapperboard, Smile, Scissors, Megaphone, Smartphone, Pen, Globe } from "lucide-react";

const tools = [
  { icon: Video, label: "Text to Video AI" },
  { icon: Image, label: "AI Image Generator" },
  { icon: Clapperboard, label: "AI Animation Generator" },
  { icon: Smile, label: "AI Cartoon Generator" },
  { icon: Scissors, label: "AI Video Editor" },
  { icon: Megaphone, label: "AI Commercial Generator" },
  { icon: Smartphone, label: "AI TikTok Video Generator" },
  { icon: Pen, label: "AI Logo Generator" },
  { icon: Globe, label: "AI Website Builder" },
];

export default function ToolsSection() {
  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading font-bold text-3xl sm:text-4xl text-foreground text-center mb-12"
        >
          Explore more VH AI tools
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {tools.map((tool, i) => {
            const Icon = tool.icon;
            return (
              <motion.a
                key={i}
                href="#"
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="group flex items-center gap-3 p-4 rounded-xl border border-border/40 bg-card/40 hover:bg-card hover:border-primary/20 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/15 transition-colors">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  {tool.label}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}