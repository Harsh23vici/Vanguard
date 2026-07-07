import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw, Target, TrendingUp, CheckCircle2, Circle, Brain, Flame } from "lucide-react";
import Panel from "../Panel";
import Counter from "../Counter";
import RadarChart from "../RadarChart";
import { coachSkills, coachInsights, rankPredictor, missionPool, playerDNA } from "../../lib/mockData";
import { useLocalStorage, fakeLatency } from "../../hooks/useLocalStorage";
import { useToast } from "../../context/ToastContext";

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function pickThree(seed: number) {
  const shuffled = [...missionPool].sort(() => Math.sin(seed++) - 0.5);
  return shuffled.slice(0, 3);
}

/** Small streaming-text helper local to this suite (keeps this file self-contained). */
function TypeOut({ text, active }: { text: string; active: boolean }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!active) return;
    setI(0);
  }, [active, text]);
  useEffect(() => {
    if (!active || i >= text.length) return;
    const t = setTimeout(() => setI((v) => v + 1), 10);
    return () => clearTimeout(t);
  }, [active, i, text]);
  return (
    <span>
      {text.slice(0, i)}
      {active && i < text.length && <span className="animate-pulse text-white">▍</span>}
    </span>
  );
}

function SkillBar({ label, value, delay = 0 }: { label: string; value: number; delay?: number }) {
  return (
    <div>
      <div className="flex items-center justify-between font-inter text-xs text-white/60">
        <span>{label}</span>
        <span className="text-white">{value}%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay }}
          className="h-full bg-white"
          style={{ boxShadow: "0 0 8px rgba(255,255,255,0.5)" }}
        />
      </div>
    </div>
  );
}

function AICoach() {
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  return (
    <div className="border border-white/10 p-5 md:p-6 lg:col-span-2">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/60">
          <Brain size={13} /> AI Coach
        </div>
        <button
          disabled={analyzing}
          onClick={async () => {
            setAnalyzing(true);
            setAnalyzed(false);
            await fakeLatency(1100, 1500);
            setAnalyzing(false);
            setAnalyzed(true);
          }}
          className="flex items-center gap-2 border border-white/20 px-3 py-1.5 font-inter text-xs text-white/80 transition-colors hover:border-white hover:text-white disabled:opacity-50"
        >
          {analyzing ? (
            <>
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="inline-block h-3 w-3 rounded-full border-2 border-white/30 border-t-white"
              />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles size={12} /> Analyze My Performance
            </>
          )}
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {coachSkills.map((s, i) => (
          <SkillBar key={s.label} label={s.label} value={s.value} delay={i * 0.08} />
        ))}
      </div>

      <AnimatePresence>
        {analyzed && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 space-y-4 overflow-hidden border-t border-white/10 pt-5"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <p className="font-inter text-[11px] uppercase tracking-widest text-white/40">Strongest Skill</p>
                <p className="mt-1 font-inter text-sm text-white">{coachInsights.strongest}</p>
              </div>
              <div>
                <p className="font-inter text-[11px] uppercase tracking-widest text-white/40">Needs Work</p>
                <p className="mt-1 font-inter text-sm text-white">{coachInsights.weakest}</p>
              </div>
            </div>
            <div>
              <p className="font-inter text-[11px] uppercase tracking-widest text-white/40">Biggest Mistake</p>
              <p className="mt-1 font-inter text-sm leading-relaxed text-white/70">
                <TypeOut text={coachInsights.biggestMistake} active={analyzed} />
              </p>
            </div>
            <div>
              <p className="font-inter text-[11px] uppercase tracking-widest text-white/40">Recommended Improvement</p>
              <p className="mt-1 font-inter text-sm leading-relaxed text-white/70">{coachInsights.recommendation}</p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <TrendingUp size={14} className="text-white" />
              <span className="font-inter text-sm text-white">
                Expected Improvement +<Counter end={coachInsights.estimatedImprovement} duration={1.2} />% Win Rate
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DailyMissions() {
  const showToast = useToast();
  const [seed, setSeed] = useLocalStorage(`missions:seed:${todayKey()}`, Math.floor(Math.random() * 1000));
  const [done, setDone] = useLocalStorage<Record<string, boolean>>(`missions:done:${todayKey()}`, {});
  const [spinning, setSpinning] = useState(false);

  const missions = useMemo(() => pickThree(seed), [seed]);
  const completedCount = missions.filter((m) => done[m.id]).length;

  return (
    <div className="border border-white/10 p-5 md:p-6">
      <div className="flex items-center justify-between">
        <p className="font-inter text-xs uppercase tracking-widest text-white/40">Today's Mission</p>
        <button
          onClick={async () => {
            setSpinning(true);
            await fakeLatency(400, 650);
            setSeed(Math.floor(Math.random() * 100000));
            setSpinning(false);
          }}
          className="text-white/40 transition-colors hover:text-white"
          aria-label="Regenerate missions"
        >
          <motion.span animate={spinning ? { rotate: 360 } : {}} transition={{ duration: 0.6 }} className="inline-block">
            <RefreshCw size={13} />
          </motion.span>
        </button>
      </div>

      <div className="mt-4 space-y-2.5">
        {missions.map((m) => {
          const isDone = !!done[m.id];
          return (
            <button
              key={m.id}
              onClick={() => {
                setDone({ ...done, [m.id]: !isDone });
                if (!isDone) showToast(`+${m.xp} XP · ${m.text}`);
              }}
              className="flex w-full items-center gap-3 border border-white/10 px-3 py-2.5 text-left transition-colors hover:border-white/25"
            >
              {isDone ? (
                <CheckCircle2 size={16} className="shrink-0 text-white" />
              ) : (
                <Circle size={16} className="shrink-0 text-white/25" />
              )}
              <span className={`flex-1 font-inter text-xs ${isDone ? "text-white/35 line-through" : "text-white/75"}`}>
                {m.text}
              </span>
              <span className="whitespace-nowrap font-inter text-[11px] text-white/35">+{m.xp} XP</span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 font-inter text-[11px] text-white/30">{completedCount} / {missions.length} completed today</p>
    </div>
  );
}

function RankPredictorCard() {
  return (
    <div className="border border-white/10 p-5 md:p-6">
      <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/40">
        <Target size={13} /> Rank Progress Predictor
      </div>
      <div className="mt-4 flex items-center justify-between font-inter text-sm">
        <span className="text-white">{rankPredictor.currentRank}</span>
        <span className="text-white/30">→</span>
        <span className="text-white">{rankPredictor.targetRank}</span>
      </div>
      <div className="mt-4 h-1.5 w-full overflow-hidden bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${rankPredictor.progress}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-white"
          style={{ boxShadow: "0 0 10px rgba(255,255,255,0.5)" }}
        />
      </div>
      <div className="mt-3 flex items-center justify-between font-inter text-[11px] text-white/40">
        <span>{rankPredictor.progress}% of the way there</span>
        <span>~{rankPredictor.daysRemaining} days remaining</span>
      </div>
      <div className="mt-3 flex items-center gap-1.5 font-inter text-xs text-white/60">
        <Flame size={12} className="text-white" /> {rankPredictor.recentImprovement}
      </div>
    </div>
  );
}

function PlayerDNASection() {
  return (
    <div className="border border-white/10 p-5 md:p-6 lg:col-span-3">
      <p className="font-inter text-xs uppercase tracking-widest text-white/40">Player DNA</p>
      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px]">
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4">
          {playerDNA.map((d, i) => (
            <SkillBar key={d.key} label={d.label} value={d.value} delay={i * 0.05} />
          ))}
        </div>
        <div className="flex items-center justify-center">
          <RadarChart data={playerDNA.map((d) => ({ label: d.label, value: d.value }))} size={280} />
        </div>
      </div>
    </div>
  );
}

export default function AICoachSuite() {
  return (
    <section className="mx-auto mt-16 max-w-7xl px-6">
      <div className="mb-8 flex items-center gap-2">
        <span className="h-1.5 w-1.5 bg-white" />
        <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/50">AI Command Layer</span>
      </div>
      <h2 className="font-podium text-3xl uppercase text-white md:text-4xl">
        Your <span className="text-white/35">personal coach.</span>
      </h2>

      <Panel className="mt-10 p-6 md:p-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <AICoach />
          <div className="grid grid-cols-1 gap-5 lg:col-span-1">
            <RankPredictorCard />
            <DailyMissions />
          </div>
          <PlayerDNASection />
        </div>
      </Panel>
    </section>
  );
}
