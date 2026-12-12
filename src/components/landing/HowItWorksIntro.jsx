import React, { useState, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";

const thumbUrl = "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&h=450&fit=crop";
const demoVideoUrl = "https://test-videos.co.uk/vids/sintel/mp4/h264/360/Sintel_360_10s_1MB.mp4";

export default function HowItWorksIntro() {
  const [playing, setPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  // Stable ref: runs once on mount, never resets volume adjustments.
  const startPlayback = useCallback((el) => {
    if (!el) return;
    el.muted = false;
    el.play().catch(() => { el.muted = true; el.play().catch(() => {}); });
  }, []);
  const handleLoadedData = (e) => {
    setVideoError(false);
    const el = e.currentTarget;
    if (el.paused) {
      el.muted = false;
      el.play().catch(() => { el.muted = true; el.play().catch(() => {}); });
    }
  };

  useEffect(() => {
    if (!playing) return;
    const onKey = (e) => { if (e.key === 'Escape') setPlaying(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playing]);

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

        <motion.button
          type="button"
          onClick={() => { setVideoError(false); setPlaying(true); }}
          aria-label="Play video tutorial"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative block w-full group cursor-pointer rounded-2xl overflow-hidden border border-border/50 shadow-2xl shadow-primary/5 text-left"
        >
          <img
            src={thumbUrl}
            alt="Video tutorial thumbnail"
            className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <span className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
            <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
              <Play className="w-7 h-7 text-white ml-1" fill="white" aria-hidden="true" />
            </span>
          </span>
        </motion.button>

        {playing && createPortal((
          <div
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
            onClick={() => setPlaying(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Video tutorial"
          >
            <figure className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setPlaying(false)}
                aria-label="Close video tutorial"
                className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-white/90"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              {videoError ? (
                <div className="w-full rounded-2xl bg-black/60 border border-white/20 p-8 text-center" role="alert">
                  <p className="text-white text-sm">The tutorial video couldn't be loaded right now.</p>
                  <a href={demoVideoUrl} target="_blank" rel="noreferrer" className="mt-3 inline-block text-primary underline underline-offset-2 text-sm font-medium">
                    Watch tutorial directly
                  </a>
                </div>
              ) : (
                <video
                  ref={startPlayback}
                  src={demoVideoUrl}
                  poster={thumbUrl}
                  controls
                  autoPlay
                  playsInline
                  preload="auto"
                  onError={() => setVideoError(true)}
                  onLoadedData={handleLoadedData}
                  className="w-full rounded-2xl bg-black"
                />
              )}
              <figcaption className="mt-3 flex items-center justify-between gap-3">
                <span className="text-sm text-white/80">How AI videos are generated — video tutorial</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-white font-medium flex-shrink-0">
                  Demo video
                </span>
              </figcaption>
            </figure>
          </div>
        ), document.body)}

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <a href="#hero" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-primary/90 transition-colors">
            Try text to video
          </a>
          <a href="#hero" className="px-6 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:bg-muted/50 transition-colors">
            Try image to video
          </a>
        </div>
      </div>
    </section>
  );
}
