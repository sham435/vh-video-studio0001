import React, { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { Sparkles, Upload, Image as ImageIcon, Play, X } from "lucide-react";

const models = [
  { name: "VH", badge: "Free", active: true },
  { name: "Seedance 2.0", badge: "Premium" },
  { name: "Kling", badge: "Premium" },
  { name: "Veo", badge: "Premium" },
];

export default function HeroSection() {
  const [activeModel, setActiveModel] = useState("VH");
  const [activeTab, setActiveTab] = useState("short");
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState("");
  const [showComingSoon, setShowComingSoon] = useState(false);
  const [referenceFile, setReferenceFile] = useState(null);
  const [playing, setPlaying] = useState(null);
  const [videoError, setVideoError] = useState(false);
  const promptRef = useRef(null);
  // Stable ref callback (runs once per mount) so re-renders never reset
  // the user's volume/mute adjustments while the demo is playing.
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
    const onKey = (e) => { if (e.key === 'Escape') setPlaying(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [playing]);
  const fileRef = useRef(null);

  // Video generation is not implemented yet (it requires a backend
  // function, which this app does not deploy). Show a clear Coming Soon
  // notice with contact details instead of a dead or failing action.
  const handleGenerate = () => {
    setError("");
    if (!prompt.trim()) {
      setError("Describe the video you want to create first.");
      promptRef.current?.focus();
      return;
    }
    setShowComingSoon(true);
  };

  return (
    <section id="hero" className="relative pt-28 pb-20 overflow-hidden">
      {/* Glowing orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-40 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-medium text-muted-foreground mb-4 tracking-wider uppercase">
              AI Video Generator
            </p>
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-foreground leading-tight max-w-4xl mx-auto">
              AI Video Generator
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Create professional videos from text, images, or scripts — with visuals, voiceover, and editing handled in one place.
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto"
        >
          <div className="rounded-2xl border border-border/60 bg-card/80 backdrop-blur-sm p-5 shadow-2xl shadow-primary/5">
            {/* Tabs */}
            <div className="flex gap-1 mb-5 bg-muted/50 rounded-xl p-1 w-fit">
              <button
                onClick={() => setActiveTab("short")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "short"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Short video (up to 15 sec)
              </button>
              <button
                onClick={() => setActiveTab("long")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === "long"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Long video (15+ sec)
              </button>
            </div>

            {/* Prompt */}
            <div className="mb-4">
              <label htmlFor="video-prompt" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Prompt</label>
              <div className="relative">
                <textarea
                  ref={promptRef}
                  id="video-prompt"
                  name="video_prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe the video you want to create..."
                  className="w-full h-24 bg-muted/40 border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                  maxLength={2000}
                />
                <div className="absolute bottom-3 right-3 flex items-center gap-3">
                  <button type="button" onClick={() => fileRef.current?.click()} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    {referenceFile ? referenceFile.name.slice(0, 24) : 'Upload image'}
                  </button>
                  <input
                    ref={fileRef}
                    id="reference-image"
                    name="reference_image"
                    type="file"
                    accept="image/*"
                    aria-label="Upload a reference image"
                    className="hidden"
                    onChange={(e) => setReferenceFile(e.target.files?.[0] || null)}
                  />
                  <span className="text-xs text-muted-foreground/50">{prompt.length} / 2000</span>
                </div>
              </div>
            </div>

            {/* Model selector */}
            <div className="mb-5">
              <span id="model-label" className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block">Model</span>
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby="model-label">
                {models.map((model) => (
                  <button
                    key={model.name}
                    onClick={() => setActiveModel(model.name)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeModel === model.name
                        ? "bg-primary/15 text-primary border border-primary/30"
                        : "bg-muted/40 text-muted-foreground border border-transparent hover:border-border/60"
                    }`}
                  >
                    {model.name}
                    <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                      model.badge === "Free"
                        ? "bg-green-500/20 text-green-400"
                        : "bg-amber-500/20 text-amber-400"
                    }`}>
                      {model.badge}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate button */}
            <button
              type="button"
              onClick={handleGenerate}
              className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-primary/20"
            >
              <Sparkles className="w-4 h-4" />
              Generate free AI video
            </button>
            {error && <p className="mt-3 text-sm text-destructive" role="alert">{error}</p>}
            {showComingSoon && (
              <div className="mt-4 rounded-xl border border-border/60 bg-muted/40 p-4 text-center" role="status">
                <p className="text-sm font-semibold text-foreground">Coming soon</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Video generation is not available yet. For updates or early access, contact us at{' '}
                  <a href="mailto:sham435@gmail.com" className="text-primary underline underline-offset-2">sham435@gmail.com</a>
                  {' '}or{' '}
                  <a href="tel:+94774907270" className="text-primary underline underline-offset-2">+94774907270</a>.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Showcase strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 overflow-hidden"
        >
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { img: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=250&fit=crop", prompt: "Cinematic basketball court, dynamic camera", model: "Kling", video: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4" },
              { img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=250&fit=crop", prompt: "Surfer walks toward ocean, warm tones", model: "VH", video: "https://test-videos.co.uk/vids/jellyfish/mp4/h264/360/Jellyfish_360_10s_1MB.mp4" },
              { img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=250&fit=crop", prompt: "Product hero commercial, cinematic macro", model: "Seedance", video: "https://test-videos.co.uk/vids/sintel/mp4/h264/360/Sintel_360_10s_1MB.mp4" },
              { img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=250&fit=crop", prompt: "Couple with warm expressions, animated", model: "Veo", video: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/720/Big_Buck_Bunny_720_10s_2MB.mp4" },
              { img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop", prompt: "Footballer scores, dust erupts, camera dollies", model: "Pixverse", video: "https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4" },
              { img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=250&fit=crop", prompt: "Studio podcast, moody lighting, teal accents", model: "Veo", video: "https://test-videos.co.uk/vids/jellyfish/mp4/h264/360/Jellyfish_360_10s_1MB.mp4" },
            ].map((item, i) => (
              <div key={i} className="flex-shrink-0 w-72 group">
                <div className="rounded-xl overflow-hidden border border-border/40 bg-card/60">
                  <div className="relative overflow-hidden cursor-pointer" onClick={() => { setVideoError(false); setPlaying(item); }}>
                    <img
                      src={item.img}
                      alt={item.prompt}
                      className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      type="button"
                      onClick={() => { setVideoError(false); setPlaying(item); }}
                      aria-label={`Play demo video: ${item.prompt}`}
                      className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition-colors cursor-pointer"
                    >
                      <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30 group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 text-white ml-1" fill="currentColor" aria-hidden="true" />
                      </span>
                    </button>
                  </div>
                  <div className="p-3">
                    <p className="text-xs text-muted-foreground line-clamp-2">"{item.prompt}"</p>
                    <span className="mt-1.5 inline-block text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                      {item.model}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Demo video modal (portaled to body: immune to ancestor transforms/stacking) */}
        {playing && createPortal((
          <div
            className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4"
            onClick={() => setPlaying(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Demo video"
          >
            <figure className="relative w-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setPlaying(null)}
                aria-label="Close demo video"
                className="absolute -top-3 -right-3 z-10 w-9 h-9 rounded-full bg-white text-black flex items-center justify-center shadow-lg hover:bg-white/90"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
              {videoError ? (
                <div className="w-full rounded-2xl bg-black/60 border border-white/20 p-8 text-center" role="alert">
                  <p className="text-white text-sm">The demo video couldn't be loaded right now.</p>
                  <a href={playing.video} target="_blank" rel="noreferrer" className="mt-3 inline-block text-primary underline underline-offset-2 text-sm font-medium">
                    Watch demo video directly
                  </a>
                </div>
              ) : (
                <video
                  key={playing.video}
                  ref={startPlayback}
                  src={playing.video}
                  poster={playing.img}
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
                <span className="text-sm text-white/80">"{playing.prompt}"</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/15 text-white font-medium flex-shrink-0">
                  Demo video · {playing.model}
                </span>
              </figcaption>
            </figure>
          </div>
        ), document.body)}

        {/* Social proof */}
        <div className="mt-12 text-center">
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-2 text-sm font-semibold text-foreground">5.0</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Where <span className="text-foreground font-semibold">34 million</span> creators and global brands bring ideas to life.
          </p>
        </div>
      </div>
    </section>
  );
}