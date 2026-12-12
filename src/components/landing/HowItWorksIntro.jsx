import React from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const thumbUrl = "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&h=450&fit=crop";

export default function HowItWorksIntro() {
  return (
    <section className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            How AI videos are generated from Start to Finish
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Start with text, an image, or a script. Choose a video model, style, and format. VH generates visuals, voiceover, and scenes, which you can refine before exporting the final video.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative group cursor-pointer rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/5"
        >
          <img
            src={thumbUrl}
            alt="Video tutorial thumbnail"
            className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
            <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
              <Play className="w-7 h-7 text-white ml-1" fill="white" />
            </div>
          </div>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <a href="#" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors">
            Try text to video
          </a>
          <a href="#" className="px-6 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:bg-muted/50 transition-colors">
            Try image to video
          </a>
        </div>
      </div>
    </section>
  );
}