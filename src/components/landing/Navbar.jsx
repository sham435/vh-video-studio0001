import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/lib/AuthContext";
import BrandLogo from "@/components/BrandLogo";

const navItems = [
  { label: "AI Videos", href: "#models" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-to" },
  { label: "FAQ", href: "#faq" },
  { label: "Media Studio", href: "/media-studio" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, isAuthenticated, isLoadingAuth, logout, navigateToLogin } = useAuth();
  const displayName = user?.full_name || user?.email || "";
  const initial = (displayName.trim().charAt(0) || "U").toUpperCase();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <BrandLogo className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg text-foreground">shams video studio</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {!isLoadingAuth && isAuthenticated && user ? (
              <>
                <div className="flex items-center gap-2" title={displayName}>
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-sm">{initial}</span>
                  </div>
                  <span className="text-sm font-medium text-foreground hidden lg:inline">{displayName.split(' ')[0]}</span>
                </div>
                <button
                  onClick={() => logout()}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  Sign out
                </button>
              </>
            ) : (
              <>
                {!isLoadingAuth && (
                  <button
                    onClick={() => navigateToLogin()}
                    className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Log in
                  </button>
                )}
                <a
                  href="#hero"
                  className="px-5 py-2 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors"
                >
                  Try Free
                </a>
              </>
            )}
          </div>

          <button
            className="md:hidden text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3 border-t border-border/50 flex flex-col gap-2">
                {!isLoadingAuth && isAuthenticated && user ? (
                  <>
                    <div className="flex items-center justify-center gap-2 py-2">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-primary-foreground font-bold text-sm">{initial}</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">{displayName}</span>
                    </div>
                    <button onClick={() => logout()} className="text-sm font-medium text-muted-foreground text-center py-2">Sign out</button>
                  </>
                ) : (
                  <>
                    {!isLoadingAuth && (
                      <button onClick={() => navigateToLogin()} className="text-sm font-medium text-muted-foreground text-center py-2">Log in</button>
                    )}
                    <a href="#hero" className="px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-semibold text-center">
                      Try Free
                    </a>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}