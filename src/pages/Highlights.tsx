import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Download, Share2, Sparkles, Film } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import { highlightClips } from "../lib/mockData";
import { fakeLatency } from "../hooks/useLocalStorage";
import { useToast } from "../context/ToastContext";

const CATEGORIES = ["All", "Best Kills", "Best Clutches", "Funny Moments", "Most Valuable Round"];

export default function Highlights() {
  const [category, setCategory] = useState("All");
  const [generating, setGenerating] = useState(false);
  const [reelReady, setReelReady] = useState(false);
  const showToast = useToast();

  const filtered = category === "All" ? highlightClips : highlightClips.filter((c) => c.tag === category);

  const generateReel = async () => {
    setGenerating(true);
    setReelReady(false);
    await fakeLatency(1200, 1800);
    setGenerating(false);
    setReelReady(true);
    showToast("Highlight reel generated");
  };

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="New · Highlights"
        title="Your best moments,"
        accent="cut automatically."
        sub="AI scans your matches for the clips actually worth sharing."
      />

      <section className="mx-auto mt-14 max-w-7xl px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`border px-4 py-1.5 font-inter text-xs uppercase tracking-widest transition-colors ${
                  category === c ? "border-white bg-white text-black" : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <button
            onClick={generateReel}
            disabled={generating}
            className="flex items-center gap-2 border border-white/20 px-4 py-2 font-inter text-xs text-white/80 transition-colors hover:border-white hover:text-white disabled:opacity-50"
          >
            <Sparkles size={13} /> {generating ? "Generating reel..." : "Generate Highlight Reel"}
          </button>
        </div>

        <AnimatePresence>
          {reelReady && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-8 overflow-hidden"
            >
              <Panel className="flex items-center justify-between p-6" accent>
                <div className="flex items-center gap-3">
                  <Film size={20} className="text-white" />
                  <div>
                    <p className="font-inter text-sm text-white">Weekly Reel — 6 clips · 3:32</p>
                    <p className="font-inter text-xs text-white/40">Generated from your last 40 matches</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-inter text-xs text-white/70 hover:border-white hover:text-white">
                    <Download size={12} /> Download
                  </button>
                  <button className="flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-inter text-xs text-white/70 hover:border-white hover:text-white">
                    <Share2 size={12} /> Share
                  </button>
                </div>
              </Panel>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((clip, i) => (
            <motion.div
              key={clip.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <Panel className="p-0">
                <div className="relative flex aspect-video items-center justify-center overflow-hidden border-b border-white/10 bg-white/[0.03]">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-black/60"
                  >
                    <Play size={16} className="ml-0.5 text-white" />
                  </motion.div>
                  <span className="absolute bottom-2 right-2 font-inter text-[10px] text-white/60">{clip.duration}</span>
                </div>
                <div className="p-4">
                  <p className="font-inter text-sm text-white/85">{clip.title}</p>
                  <p className="mt-1 font-inter text-[11px] uppercase tracking-widest text-white/35">{clip.tag}</p>
                </div>
              </Panel>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
