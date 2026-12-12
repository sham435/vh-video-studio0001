import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Users, Briefcase, ShoppingBag, GraduationCap, Palette, Rocket } from "lucide-react";

const users = [
  {
    icon: Users,
    title: "Content creators and influencers",
    description: "Creators can use our AI video generator to turn ideas into stories that connect with their audience. Craft attention-grabbing visuals, build consistent styles across content, and produce high-quality videos that grow engagement on every platform.",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=500&h=350&fit=crop",
  },
  {
    icon: Briefcase,
    title: "Marketing and business teams",
    description: "AI video creators help marketing teams create branded content, product explainers, and campaigns at scale. Enhance videos with AI-generated B-roll that adds context or emotion without additional filming.",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=350&fit=crop",
  },
  {
    icon: ShoppingBag,
    title: "Ecommerce businesses",
    description: "Ecommerce brands can use AI video makers to create product demos, promotional clips, and customer stories that increase engagement and conversions with realistic visuals and multilingual voiceovers.",
    img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=350&fit=crop",
  },
  {
    icon: GraduationCap,
    title: "Educators and trainers",
    description: "Teachers and trainers can transform lessons or tutorials into clear, visually engaging learning experiences. Communicate complex topics, maintain structure, and localize content for multilingual learners.",
    img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=500&h=350&fit=crop",
  },
  {
    icon: Palette,
    title: "Agencies and creative professionals",
    description: "Agencies can use AI video generators to develop client concepts, previews, and campaigns quickly. Shorten production timelines, visualize ideas early, and maintain professional quality from draft to delivery.",
    img: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=500&h=350&fit=crop",
  },
  {
    icon: Rocket,
    title: "Startups, nonprofits, and teams",
    description: "Smaller organizations can communicate their message, promote initiatives, or showcase products with professional clarity. Produce impactful content that builds credibility without a full production team.",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=350&fit=crop",
  },
];

export default function WhoUsesSection() {
  const [expanded, setExpanded] = useState(0);

  return (
    <section className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Who uses our AI video generator?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            This AI video maker is used by individuals and teams who need to turn ideas into videos without complex production workflows.
          </p>
        </motion.div>

        <div className="space-y-3">
          {users.map((user, i) => {
            const Icon = user.icon;
            const isOpen = expanded === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen ? "border-primary/30 bg-card shadow-lg shadow-primary/5" : "border-border/40 bg-card/50 hover:border-border/70"
                }`}
              >
                <button
                  onClick={() => setExpanded(isOpen ? -1 : i)}
                  className="w-full flex items-center gap-4 p-5 text-left"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                    isOpen ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className={`font-heading font-semibold text-base flex-1 transition-colors ${
                    isOpen ? "text-foreground" : "text-muted-foreground"
                  }`}>
                    {user.title}
                  </h3>
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 transition-all ${
                    isOpen ? "border-primary/30 rotate-45" : "border-border"
                  }`}>
                    <span className="text-muted-foreground text-lg leading-none">+</span>
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 grid md:grid-cols-2 gap-6">
                        <img
                          src={user.img}
                          alt={user.title}
                          className="w-full rounded-xl object-cover aspect-video"
                        />
                        <p className="text-muted-foreground leading-relaxed self-center">
                          {user.description}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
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