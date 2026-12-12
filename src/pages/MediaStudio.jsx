import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Play, X, Clapperboard, ExternalLink } from "lucide-react";

const PIPELINE_API = "http://localhost:3101";
const CONTACT_EMAIL = "sham435@gmail.com";
const CONTACT_PHONE = "+94774907270";

export default function MediaStudio() {
  const [videos, setVideos] = useState(null);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);
        const res = await fetch(`${PIPELINE_API}/api/channel/videos`, { signal: ctrl.signal });
        clearTimeout(timer);
        if (!res.ok) throw new Error(`Pipeline API returned ${res.status}`);
        const data = await res.json();
        if (!cancelled) setVideos(Array.isArray(data.videos) ? data.videos : []);
      } catch (e) {
        if (!cancelled) setError(e?.name === 'AbortError' ? 'timed out' : (e?.message || 'unreachable'));
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const onKey = (e) => { if (e.key === 'Escape') setPlaying(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playing]);

  return (
    <div className="pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center mb-12">
          <p className="text-sm font-medium text-muted-foreground mb-4 tracking-wider uppercase inline-flex items-center gap-2">
            <Clapperboard className="w-4 h-4" aria-hidden="true" /> Media Studio
          </p>
          <h1 className="font-heading font-extrabold text-4xl text-foreground">
            Try Shams Media Studio
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Shams Media Studio is now part of Shams Video Studio — one canvas for video, audio,
            music and images, with production skills built in. Continue there for the full toolkit.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Latest generated videos from the vedio_genspark pipeline, shared here as they publish.
          </p>
        </motion.div>

        {videos === null && !error && (
          <p className="text-center text-muted-foreground" role="status">Loading latest videos…</p>
        )}

        {error && (
          <div className="max-w-2xl mx-auto rounded-2xl border border-border/60 bg-muted/40 p-6 text-center" role="status">
            <p className="text-sm font-semibold text-foreground">Pipeline API not reachable ({error})</p>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
              This gallery reads from your local vedio_genspark API at{' '}
              <code className="text-foreground">localhost:3101</code>. Start it with{' '}
              <code className="text-foreground">npm run dev</code> in{' '}
              <code className="text-foreground">~/vedio_genspark</code>, then reload this page.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Questions? <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline underline-offset-2">{CONTACT_EMAIL}</a>
              {' '}· <a href={`tel:${CONTACT_PHONE}`} className="text-primary underline underline-offset-2">{CONTACT_PHONE}</a>
            </p>
          </div>
        )}

        {videos && videos.length === 0 && (
          <p className="text-center text-muted-foreground" role="status">No published videos yet — generate one in the pipeline and it will appear here.</p>
        )}

        {videos && videos.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {videos.map((v) => (
              <button
                key={v.id}
                type="button"
                onClick={() => setPlaying(v)}
                aria-label={`Play video: ${v.title}`}
                className="group text-left rounded-2xl overflow-hidden border border-border/40 bg-card/60 hover:border-primary/30 transition-colors"
              >
                <span className="relative block aspect-video overflow-hidden">
                  {v.thumbnail && (
                    <img src={v.thumbnail} alt="" loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  )}
                  <span className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors">
                    <span className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-white ml-1" fill="currentColor" aria-hidden="true" />
                    </span>
                  </span>
                </span>
                <span className="block p-4">
                  <span className="block text-sm font-medium text-foreground line-clamp-2">{v.title}</span>
                  {v.published && <span className="block mt-1 text-xs text-muted-foreground">{v.published}</span>}
                </span>
              </button>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <a
            href="http://localhost:3101"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:bg-muted/50 transition-colors"
          >
            Open vedio_genspark toolkit (local)
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {playing && (
        <div
          className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setPlaying(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Video player"
        >
          <figure className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPlaying(null)}
              aria-label="Close video player"
              className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-white/90"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0`}
                title={playing.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between gap-3">
              <span className="text-sm text-white/80 line-clamp-1">{playing.title}</span>
              <a
                href={`https://www.youtube.com/watch?v=${playing.id}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-white/70 underline underline-offset-2 flex-shrink-0 inline-flex items-center gap-1"
              >
                Watch on YouTube <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
