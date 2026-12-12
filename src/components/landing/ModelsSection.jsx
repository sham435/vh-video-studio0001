import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const models = [
  {
    name: "VH",
    description: "VH delivers fast, free HD video generation for drafting and exploration. It's ideal for testing prompts, mapping out shots, and storyboarding ideas before committing to premium models.",
    images: [
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=300&fit=crop",
    ],
  },
  {
    name: "Seedance 2.0",
    description: "Seedance excels at product shots and commercial-grade visuals with precise subject preservation and cinematic lighting control.",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=300&fit=crop",
    ],
  },
  {
    name: "Kling",
    description: "Kling specializes in dynamic action scenes and sports content with realistic motion, crowd dynamics, and dramatic camera movements.",
    images: [
      "https://images.unsplash.com/photo-1461896836934-bd45ba8bf8bd?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400&h=300&fit=crop",
    ],
  },
  {
    name: "MiniMax Hailuo",
    description: "MiniMax Hailuo brings expressive character animation and storytelling with consistent character design across multiple scenes.",
    images: [
      "https://images.unsplash.com/photo-1533488765986-dfa2a9939acd?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=300&fit=crop",
    ],
  },
  {
    name: "Pixverse",
    description: "Pixverse produces stylized, high-energy content with bold visual effects, perfect for social media and entertainment clips.",
    images: [
      "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=400&h=300&fit=crop",
    ],
  },
];

export default function ModelsSection() {
  const [active, setActive] = useState(0);
  const current = models[active];

  return (
    <section id="models" className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading font-bold text-3xl sm:text-4xl text-foreground text-center mb-12"
        >
          Top AI video models in one platform
        </motion.h2>

        {/* Model tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {models.map((model, i) => (
            <button
              key={model.name}
              onClick={() => setActive(i)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                active === i
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "bg-card border border-border/50 text-muted-foreground hover:text-foreground hover:border-border"
              }`}
            >
              {model.name}
            </button>
          ))}
        </div>

        {/* Model content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid lg:grid-cols-2 gap-8 items-center"
          >
            <div>
              <h3 className="font-heading font-bold text-2xl text-foreground mb-4">{current.name}</h3>
              <p className="text-muted-foreground leading-relaxed text-base">{current.description}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {current.images.map((img, i) => (
                <div key={i} className="rounded-xl overflow-hidden border border-border/40 aspect-[4/3]">
                  <img src={img} alt={`${current.name} example ${i + 1}`} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Subscription CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 rounded-2xl border border-border/50 bg-gradient-to-br from-card to-muted/30 p-8 sm:p-12 text-center"
        >
          <h3 className="font-heading font-bold text-xl sm:text-2xl text-foreground mb-3">
            Access multiple models with one subscription
          </h3>
          <h4 className="font-heading font-bold text-lg text-primary mb-4">
            Render Unlimited HD AI Videos at Lightning Speed
          </h4>
          <p className="text-muted-foreground max-w-xl mx-auto mb-6 leading-relaxed">
            Create as many HD AI videos as you need with the powerful VH Fast model. Perfect your projects, test variations, and iterate without worrying about render caps.
          </p>
          <a href="#plans" className="inline-flex px-8 py-3.5 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors">
            Check Subscription Plans
          </a>
        </motion.div>
      </div>
    </section>
  );
}