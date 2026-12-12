import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Clock, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONTACT_EMAIL = "sham435@gmail.com";
const CONTACT_PHONE = "+94774907270";

export default function ComingSoon() {
  const [params] = useSearchParams();
  const title = params.get("title") || "This page";

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-xl"
      >
        <div className="mx-auto mb-6 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
          <Clock className="w-8 h-8 text-primary" aria-hidden="true" />
        </div>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground">
          {title} — Coming Soon
        </h1>
        <p className="mt-4 text-muted-foreground leading-relaxed">
          We're working on it and will launch it soon. Want early access or have a
          question about {title}? Reach us at{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>
          {' '}or{' '}
          <a href={`tel:${CONTACT_PHONE}`} className="text-primary underline underline-offset-2">
            {CONTACT_PHONE}
          </a>
          .
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Button asChild>
            <Link to="/">Back to home</Link>
          </Button>
        </div>
        <p className="mt-6 text-xs text-muted-foreground flex items-center justify-center gap-4">
          <span className="inline-flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" aria-hidden="true" />{CONTACT_EMAIL}</span>
          <span className="inline-flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" aria-hidden="true" />{CONTACT_PHONE}</span>
        </p>
      </motion.div>
    </div>
  );
}
