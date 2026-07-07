import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UploadCloud, FileVideo, Sparkles } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import Counter from "../components/Counter";
import { replayHeatmapCells, replayTimeline } from "../lib/mockData";

const STAGES = ["Reading replay data", "Detecting positioning errors", "Scoring decision-making", "Building report"];

export default function ReplayLab() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const runAnalysis = (name: string) => {
    setFileName(name);
    setDone(false);
    setAnalyzing(true);
    setProgress(0);
    setStage(0);

    let p = 0;
    const interval = setInterval(() => {
      p += 4 + Math.random() * 6;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setAnalyzing(false);
        setDone(true);
      }
      setProgress(p);
      setStage(Math.min(STAGES.length - 1, Math.floor((p / 100) * STAGES.length)));
    }, 220);
  };

  const handleUploadClick = () => {
    runAnalysis(`ranked_ascent_${Math.floor(Math.random() * 900 + 100)}.dem`);
  };

  const aiScore = 78;

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="New · Replay Lab"
        title="Upload a replay,"
        accent="get a real report."
        sub="Positioning, aim, economy, and decision-making — broken down round by round."
      />

      <section className="mx-auto mt-14 max-w-5xl px-6">
        <Panel className="p-8">
          {!fileName && (
            <button
              onClick={handleUploadClick}
              className="flex w-full flex-col items-center gap-3 border border-dashed border-white/20 py-16 transition-colors hover:border-white/40"
            >
              <UploadCloud size={28} className="text-white/50" />
              <p className="font-inter text-sm text-white/70">Click to upload a replay (.dem / .mp4)</p>
              <p className="font-inter text-xs text-white/30">Mock upload — no real file required</p>
            </button>
          )}

          {fileName && (
            <div>
              <div className="flex items-center gap-3 border border-white/10 px-4 py-3">
                <FileVideo size={16} className="text-white/60" />
                <span className="font-inter text-sm text-white/80">{fileName}</span>
              </div>

              <AnimatePresence mode="wait">
                {analyzing && (
                  <motion.div
                    key="analyzing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mt-6"
                  >
                    <div className="flex items-center gap-2 font-inter text-xs text-white/60">
                      <Sparkles size={13} className="animate-pulse" /> {STAGES[stage]}...
                    </div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden bg-white/10">
                      <motion.div
                        animate={{ width: `${progress}%` }}
                        transition={{ ease: "linear", duration: 0.2 }}
                        className="h-full bg-white"
                        style={{ boxShadow: "0 0 10px rgba(255,255,255,0.5)" }}
                      />
                    </div>
                    <p className="mt-2 text-right font-inter text-xs text-white/30">{Math.round(progress)}%</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {done && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mt-8 space-y-8"
                  >
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="border border-white/10 p-5 text-center">
                        <p className="font-inter text-xs uppercase tracking-widest text-white/40">AI Score</p>
                        <p className="mt-2 font-podium text-4xl text-white">
                          <Counter end={aiScore} duration={1.4} />
                        </p>
                        <p className="mt-1 font-inter text-xs text-white/35">Out of 100</p>
                      </div>
                      <div className="border border-white/10 p-5">
                        <p className="mb-3 font-inter text-xs uppercase tracking-widest text-white/40">Movement Heatmap</p>
                        <div className="grid grid-cols-8 gap-1">
                          {replayHeatmapCells.map((v, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, scale: 0.6 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ duration: 0.25, delay: i * 0.012 }}
                              className="aspect-square"
                              style={{ background: `rgba(255,255,255,${0.08 + v * 0.55})` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="mb-3 font-inter text-xs uppercase tracking-widest text-white/40">Timeline — Key Mistakes</p>
                      <div className="space-y-3">
                        {replayTimeline.map((t, i) => (
                          <motion.div
                            key={t.time}
                            initial={{ opacity: 0, x: -14 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.4, delay: i * 0.08 }}
                            className="flex items-start justify-between gap-4 border border-white/10 px-4 py-3"
                          >
                            <div>
                              <span className="font-inter text-xs text-white/35">{t.time}</span>
                              <p className="mt-1 font-inter text-sm text-white/80">{t.event}</p>
                            </div>
                            <span className="whitespace-nowrap border border-white/15 px-2 py-1 font-inter text-[10px] uppercase tracking-widest text-white/40">
                              {t.tag}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setFileName(null);
                        setDone(false);
                      }}
                      className="border border-white/20 px-4 py-2 font-inter text-xs uppercase tracking-widest text-white/70 transition-colors hover:border-white hover:text-white"
                    >
                      Analyze another replay
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </Panel>
      </section>
    </div>
  );
}
