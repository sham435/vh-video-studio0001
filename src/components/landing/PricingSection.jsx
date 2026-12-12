import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";

const CONTACT_EMAIL = "sham435@gmail.com";
const CONTACT_PHONE = "+94774907270";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Try AI video generation with the VH model.",
    features: ["VH model access", "Short videos up to 15 seconds", "HD export", "Community support"],
    cta: "Start free",
    href: "#hero",
    featured: false,
    comingSoon: false,
  },
  {
    name: "Premium",
    price: "$19",
    period: "/month",
    description: "Every model, longer videos, higher resolution.",
    features: [
      "Seedance 2.0, Kling & Veo models",
      "Long videos (15+ seconds)",
      "Full HD / 4K export",
      "Priority rendering",
    ],
    cta: "Coming soon",
    featured: true,
    comingSoon: true,
  },
  {
    name: "Studio",
    price: "$49",
    period: "/month",
    description: "For teams and commercial production.",
    features: [
      "Everything in Premium",
      "Commercial license",
      "Team workspaces",
      "Priority support",
    ],
    cta: "Coming soon",
    featured: false,
    comingSoon: true,
  },
];

export default function PricingSection() {
  const [noticePlan, setNoticePlan] = useState(null);

  return (
    <section id="plans" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-sm font-medium text-muted-foreground mb-4 tracking-wider uppercase">Pricing</p>
          <h2 className="font-heading font-extrabold text-4xl sm:text-5xl text-foreground leading-tight">
            Subscription Plans
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
            Start free. Upgrade for longer videos, higher resolution, and every model.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative rounded-2xl border p-8 flex flex-col ${
                plan.featured
                  ? "border-primary/60 bg-card shadow-xl shadow-primary/10"
                  : "border-border/60 bg-card/60"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                  <Sparkles className="w-3 h-3" /> Most popular
                </span>
              )}
              <h3 className="font-heading font-bold text-lg text-foreground">{plan.name}</h3>
              <p className="mt-3">
                <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                <span className="text-sm text-muted-foreground"> {plan.period}</span>
              </p>
              <p className="mt-2 text-sm text-muted-foreground">{plan.description}</p>
              <ul className="mt-6 space-y-3 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                    <Check className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" aria-hidden="true" />
                    {feature}
                  </li>
                ))}
              </ul>
              {plan.comingSoon ? (
                <button
                  type="button"
                  onClick={() => setNoticePlan(plan.name)}
                  className="mt-8 w-full py-3 rounded-full bg-muted text-foreground font-semibold text-sm hover:bg-muted/80 transition-colors"
                >
                  {plan.cta}
                </button>
              ) : (
                <a
                  href={plan.href}
                  className="mt-8 w-full py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm text-center hover:bg-primary/90 transition-colors"
                >
                  {plan.cta}
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {noticePlan && (
          <div className="mt-8 max-w-5xl mx-auto rounded-2xl border border-border/60 bg-muted/40 p-5 text-center" role="status">
            <p className="text-sm font-semibold text-foreground">{noticePlan} plans are coming soon</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Paid subscriptions are not available yet. For updates or early access, contact us at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-2">{CONTACT_EMAIL}</a>
              {' '}or{' '}
              <a href={`tel:${CONTACT_PHONE}`} className="text-primary underline underline-offset-2">{CONTACT_PHONE}</a>.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
