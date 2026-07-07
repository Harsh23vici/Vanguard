import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, TrendingUp, Star } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import Counter from "../components/Counter";
import { careerSummary, careerAdviceByGoal, legacyTimeline } from "../lib/mockData";
import { fakeLatency } from "../hooks/useLocalStorage";

const GOALS = Object.keys(careerAdviceByGoal);

export default function Career() {
  const [goal, setGoal] = useState(GOALS[0]);
  const [advice, setAdvice] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const askAdvisor = async () => {
    setLoading(true);
    setAdvice(null);
    await fakeLatency(700, 1100);
    setAdvice(careerAdviceByGoal[goal]);
    setLoading(false);
  };

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="New · Career"
        title="Your growth,"
        accent="tracked properly."
        sub="Every rank climb, every title, every stat that actually moved the needle."
      />

      <section className="mx-auto mt-14 max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: "Current Rank", value: careerSummary.currentRank },
            { label: "Peak Rank", value: careerSummary.peakRank },
            { label: "Level", value: careerSummary.level },
            { label: "Career Earnings", value: careerSummary.careerEarnings },
            { label: "Best Agent", value: careerSummary.bestAgent },
            { label: "Best Weapon", value: careerSummary.bestWeapon },
          ].map((s) => (
            <Panel key={s.label} className="p-4">
              <p className="font-podium text-lg text-white">{s.value}</p>
              <p className="mt-1 font-inter text-[10px] uppercase tracking-widest text-white/40">{s.label}</p>
            </Panel>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Panel className="p-6">
            <p className="font-inter text-xs uppercase tracking-widest text-white/40">Total XP</p>
            <p className="mt-2 font-podium text-3xl text-white">
              <Counter end={careerSummary.xp} duration={1.6} />
            </p>
          </Panel>
          <Panel className="p-6">
            <p className="font-inter text-xs uppercase tracking-widest text-white/40">Weekly Growth</p>
            <p className="mt-2 flex items-center gap-1.5 font-podium text-3xl text-white">
              <TrendingUp size={20} /> {careerSummary.weeklyGrowth}
            </p>
          </Panel>
          <Panel className="p-6">
            <p className="font-inter text-xs uppercase tracking-widest text-white/40">Recent Form</p>
            <p className="mt-2 font-podium text-2xl tracking-widest text-white">{careerSummary.recentForm}</p>
          </Panel>
        </div>

        {/* AI Career Advisor */}
        <Panel className="mt-6 p-6">
          <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
            <Sparkles size={13} /> AI Career Advisor
          </div>
          <p className="mt-3 font-inter text-sm text-white/70">What should I improve to reach...</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {GOALS.map((g) => (
              <button
                key={g}
                onClick={() => setGoal(g)}
                className={`border px-4 py-1.5 font-inter text-xs uppercase tracking-widest transition-colors ${
                  goal === g ? "border-white bg-white text-black" : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
                }`}
              >
                {g}
              </button>
            ))}
            <button
              onClick={askAdvisor}
              disabled={loading}
              className="border border-white/20 px-4 py-1.5 font-inter text-xs text-white/80 transition-colors hover:border-white hover:text-white disabled:opacity-50"
            >
              {loading ? "Thinking..." : "Get Advice"}
            </button>
          </div>
          <AnimatePresence>
            {advice && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 border-t border-white/10 pt-4 font-inter text-sm leading-relaxed text-white/70"
              >
                {advice}
              </motion.p>
            )}
          </AnimatePresence>
        </Panel>

        {/* Timeline */}
        <div className="mx-auto mt-20 max-w-5xl">
          <h2 className="font-podium text-3xl uppercase text-white md:text-4xl">
            Career <span className="text-white/35">timeline.</span>
          </h2>
          <div className="relative mt-10 pl-8">
            <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/15" />
            <div className="space-y-6">
              {legacyTimeline.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="relative"
                >
                  <div className="absolute -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-white/10">
                    <Star size={11} className="text-white" />
                  </div>
                  <div className="border border-white/10 px-5 py-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-inter text-sm font-medium text-white">{item.title}</h4>
                      <span className="font-inter text-xs text-white/40">{item.year}</span>
                    </div>
                    <p className="mt-1 font-inter text-xs text-white/40">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
