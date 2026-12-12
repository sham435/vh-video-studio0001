import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Sparkles, Upload, Image as ImageIcon, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";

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
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [referenceFile, setReferenceFile] = useState(null);
  const promptRef = useRef(null);
  const fileRef = useRef(null);
  const { isAuthenticated, isLoadingAuth, navigateToLogin } = useAuth();

  // Restore a prompt saved before login redirect.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('vh_pending_prompt');
      if (saved) {
        setPrompt(saved);
        sessionStorage.removeItem('vh_pending_prompt');
        setNotice('Welcome back — your prompt was restored. Tap Generate to continue.');
      }
    } catch { /* storage unavailable */ }
  }, []);

  const handleGenerate = async () => {
    setError("");
    setNotice("");
    if (!prompt.trim()) {
      setError("Describe the video you want to create first.");
      promptRef.current?.focus();
      return;
    }
    if (!isAuthenticated) {
      try { sessionStorage.setItem('vh_pending_prompt', prompt); } catch { /* ignore */ }
      navigateToLogin();
      return;
    }
    setGenerating(true);
    try {
      let existingImageUrls;
      if (referenceFile) {
        try {
          const up = await base44.integrations.Core.UploadFile({ file: referenceFile });
          if (up?.url) existingImageUrls = [up.url];
        } catch { /* reference upload optional — continue without it */ }
      }
      const shot = activeTab === 'long' ? 'wide cinematic shot' : 'vertical short-form shot';
      const res = await base44.integrations.Core.GenerateImage({
        prompt: `${prompt.trim()} (cinematic still frame, ${activeModel} style, ${shot})`,
        ...(existingImageUrls ? { existing_image_urls: existingImageUrls } : {}),
      });
      if (res?.url) {
        setResultUrl(res.url);
      } else {
        throw new Error('No image was returned');
      }
    } catch (e) {
      setError(`Generation failed: ${e?.message || 'unknown error'}. Full video generation is not configured for this app yet — this preview uses image generation.`);
    } finally {
      setGenerating(false);
    }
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
              disabled={generating || isLoadingAuth}
              className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm flex items-center justify-center gap-2 transition-all hover:shadow-lg hover:shadow-primary/20 disabled:opacity-60 disabled:pointer-events-none"
            >
              {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {generating ? 'Generating…' : 'Generate free AI video'}
            </button>
            {notice && <p className="mt-3 text-sm text-muted-foreground" role="status">{notice}</p>}
            {error && <p className="mt-3 text-sm text-destructive" role="alert">{error}</p>}
            {resultUrl && (
              <figure className="mt-4">
                <img src={resultUrl} alt="AI-generated preview from your prompt" className="w-full rounded-xl border border-border/60" />
                <figcaption className="mt-2 text-xs text-muted-foreground text-center">
                  AI preview image from your prompt — full video generation is not configured for this app yet.
                </figcaption>
              </figure>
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
          <div className="flex gap-4 animate-scroll">
            {[
              { img: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=400&h=250&fit=crop", prompt: "Cinematic basketball court, dynamic camera", model: "Kling" },
              { img: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=250&fit=crop", prompt: "Surfer walks toward ocean, warm tones", model: "VH" },
              { img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=250&fit=crop", prompt: "Product hero commercial, cinematic macro", model: "Seedance" },
              { img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=250&fit=crop", prompt: "Couple with warm expressions, animated", model: "Veo" },
              { img: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop", prompt: "Footballer scores, dust erupts, camera dollies", model: "Pixverse" },
              { img: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=400&h=250&fit=crop", prompt: "Studio podcast, moody lighting, teal accents", model: "Veo" },
            ].map((item, i) => (
              <div key={i} className="flex-shrink-0 w-72 group">
                <div className="rounded-xl overflow-hidden border border-border/40 bg-card/60">
                  <img
                    src={item.img}
                    alt={item.prompt}
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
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