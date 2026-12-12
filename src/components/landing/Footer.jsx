import React, { useState } from "react";
import { Link } from "react-router-dom";
import BrandLogo from "@/components/BrandLogo";

const links = {
  "AI Tools": ["Text to Video", "Image Generator", "Animation Generator", "Video Editor", "Commercial Generator"],
  "Resources": ["Blog", "Help Center", "Tutorials", "API Docs", "Community"],
  "Company": ["About", "Careers", "Press", "Contact", "Terms of Service"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  return (
    <footer className="border-t border-border/50 bg-card/30">
      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-xl text-foreground mb-2">Join shams video studio newsletter</h2>
          <p className="text-sm text-muted-foreground mb-5">Get the latest AI video tips, updates, and creative inspiration.</p>
          {subscribed ? (
            <p className="text-sm text-foreground" role="status">
              Newsletter signup is coming soon. To join the list now, write to{' '}
              <a href="mailto:sham435@gmail.com" className="text-primary underline underline-offset-2">sham435@gmail.com</a>
              {' '}or call <a href="tel:+94774907270" className="text-primary underline underline-offset-2">+94774907270</a>.
            </p>
          ) : (
            <form
              className="flex max-w-md mx-auto gap-2"
              onSubmit={(e) => { e.preventDefault(); if (email.includes('@')) setSubscribed(true); }}
            >
              <label htmlFor="newsletter-email" className="sr-only">Email address</label>
              <input
                id="newsletter-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 px-4 py-2.5 rounded-lg bg-muted/50 border border-border/50 text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <button type="submit" className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors">
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Links */}
        <div className="grid sm:grid-cols-3 gap-8 mb-12">
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h3 className="font-heading font-semibold text-sm text-foreground mb-4">{category}</h3>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      to={`/coming-soon?title=${encodeURIComponent(item)}`}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-primary flex items-center justify-center">
              <BrandLogo className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold text-foreground">shams video studio</span>
          </div>
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} shams video studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}