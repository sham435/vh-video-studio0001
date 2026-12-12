import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What is VH's AI video generator?",
    a: "VH AI video generator is an online platform that uses advanced generative AI to transform text, images, or ideas into cinematic videos. It brings together multiple leading AI models and creative tools in one workspace, allowing anyone to generate, customize, and refine professional-quality videos without technical experience.",
  },
  {
    q: "Is VH suitable for advanced, fully custom video creation?",
    a: "Yes. VH supports both quick AI-generated videos and more advanced, customizable projects. Users can adjust scenes, replace visuals, edit voiceovers, and fine-tune motion or lighting directly within the platform.",
  },
  {
    q: "Which AI video models does VH currently support?",
    a: "VH integrates several of the most advanced generative AI video models, including Google Veo, OpenAI Sora, Minimax Hailuo, Pixverse, and ByteDance Seed. Each model brings unique strengths in realism, motion, style, or storytelling.",
  },
  {
    q: "What types of inputs can I use to create a video?",
    a: "You can start from a simple text prompt, detailed script, or image reference. The AI interprets your input to create visuals, motion, and sound aligned with your concept.",
  },
  {
    q: "How long can AI-generated videos be?",
    a: "Each AI-generated scene typically lasts between 4 and 10 seconds. But with VH, a single generation can produce a complete video of up to 3 minutes. Users can extend their projects manually by generating additional scenes.",
  },
  {
    q: "Can I edit or update parts of my AI video after generation?",
    a: "Yes. You can modify existing visuals, change pacing, or add new scenes without disrupting the project's overall style. Everything is editable within one unified timeline.",
  },
  {
    q: "Will the AI maintain characters and visuals consistently across scenes?",
    a: "Yes. VH ensures consistent character design, lighting, motion, and style throughout every scene. This helps create cohesive, professional videos suitable for storytelling, marketing, and branded content.",
  },
  {
    q: "Can I create AI videos in different aspect ratios for multiple platforms?",
    a: "Yes. VH's AI video creator supports multiple aspect ratios to match your target platform. Full AI-generated videos can be created in 16:9 (horizontal) or 9:16 (vertical) formats.",
  },
  {
    q: "What quality levels can I export my videos in?",
    a: "AI generation currently supports HD output, while users can create up to 4K resolution videos with AI using VH's pre-made videos.",
  },
  {
    q: "Can I use my videos for commercial purposes?",
    a: "Yes. All generated videos can be used for commercial projects, as long as your content complies with VH's Terms of Service and usage guidelines.",
  },
  {
    q: "Is my data and content secure?",
    a: "Yes. VH uses encrypted data processing and secure storage to protect user content. Privacy and ethical AI use are core principles.",
  },
  {
    q: "Do I need to install any software to use it?",
    a: "No installation is required. VH's AI video generator runs completely in your browser, making it accessible on desktop and mobile devices.",
  },
  {
    q: "Can multiple team members work on the same video project?",
    a: "Yes. Team collaboration is supported, so users can share projects, review edits, and make updates in real time within the same workspace.",
  },
  {
    q: "Is there a free plan or trial available?",
    a: "Yes. You can start for free, explore AI video generation, and test export options. Paid plans unlock longer videos, higher resolution, and additional customization features.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading font-bold text-3xl sm:text-4xl text-foreground text-center mb-12"
        >
          AI video generator FAQ
        </motion.h2>

        <div className="space-y-2">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.02 }}
                className={`rounded-xl border transition-all duration-200 ${
                  isOpen ? "border-primary/20 bg-card" : "border-border/30 bg-card/30 hover:bg-card/50"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <h3 className={`font-heading font-semibold text-sm pr-4 transition-colors ${
                    isOpen ? "text-foreground" : "text-muted-foreground"
                  }`}>
                    {faq.q}
                  </h3>
                  <ChevronDown className={`w-4 h-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}