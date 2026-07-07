import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Activity, Sparkles, Lock, Check, Radio } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import Counter from "../components/Counter";
import { liveMatches, achievements } from "../lib/mockData";
import { useLocalStorage, fakeLatency } from "../hooks/useLocalStorage";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";
import AICoachSuite from "../components/dashboard/AICoachSuite";

const barHeights = [40, 65, 30, 80, 55, 90, 45, 70, 60, 95, 50, 75];
const heatmap = Array.from({ length: 35 }).map(() => ({ v: Math.random(), delay: Math.random() * 0.6 }));

const aiSuggestion =
  "Your crosshair placement dips on Ascent mid-round. Reviewing your last 3 replays suggests holding tighter angles from Market — projected +6% round win rate.";

function AITypingText({ text }: { text: string }) {
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!started || i >= text.length) return;
    const t = setTimeout(() => setI((v) => v + 1), 12);
    return () => clearTimeout(t);
  }, [started, i, text]);

  return (
    <motion.p
      onViewportEnter={() => setStarted(true)}
      viewport={{ once: true, margin: "-40px" }}
      className="mt-3 font-inter text-sm leading-relaxed text-white/60"
    >
      {text.slice(0, i)}
      {started && i < text.length && <span className="animate-pulse text-white">▍</span>}
    </motion.p>
  );
}

function ClaimButton({ achievementId, xp }: { achievementId: number; xp: number }) {
  const [claimed, setClaimed] = useLocalStorage(`achievements:claimed:${achievementId}`, false);
  const [busy, setBusy] = useState(false);
  const showToast = useToast();

  if (claimed) {
    return <span className="whitespace-nowrap pl-4 font-inter text-xs text-white/30">Claimed</span>;
  }

  return (
    <button
      disabled={busy}
      onClick={async () => {
        setBusy(true);
        await fakeLatency(300, 600);
        setClaimed(true);
        setBusy(false);
        showToast(`+${xp} XP claimed`);
      }}
      className="whitespace-nowrap border border-white/20 px-3 py-1 font-inter text-xs text-white/70 transition-colors hover:border-white hover:text-white disabled:opacity-50"
    >
      {busy ? "..." : `Claim +${xp} XP`}
    </button>
  );
}

/** Live-ticking number that nudges up/down every few seconds — the "this is
 * happening right now" cue. Starts from `base` and randomly walks within
 * [base - spread, base + spread]. */
function useLiveTicker(base: number, spread: number, intervalMs = 4000) {
  const [value, setValue] = useState(base);
  useEffect(() => {
    const t = setInterval(() => {
      setValue((v) => {
        const next = v + (Math.random() - 0.45) * spread;
        return Math.max(base - spread * 2, Math.min(base + spread * 2, next));
      });
    }, intervalMs);
    return () => clearInterval(t);
  }, [base, spread, intervalMs]);
  return value;
}

function useSyncedSecondsAgo() {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setSeconds((s) => (s >= 12 ? 0 : s + 1)), 1000);
    return () => clearInterval(t);
  }, []);
  return seconds;
}

export default function Dashboard() {
  const { user } = useAuth();
  const perfScore = useLiveTicker(87.4, 0.6, 4000);
  const activePlayers = useLiveTicker(2481, 12, 3000);
  const syncedAgo = useSyncedSecondsAgo();

  const rankBadge = useMemo(() => {
    if (!user) return "RT";
    return user.rank
      .split(/[\s/]+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0])
      .join("")
      .toUpperCase();
  }, [user]);

  const sortedMatches = useMemo(() => {
    if (!user) return liveMatches;
    return [...liveMatches].sort((a, b) => {
      const aMatch = a.game.toLowerCase().includes(user.primaryGame.toLowerCase().slice(0, 4)) ? -1 : 0;
      const bMatch = b.game.toLowerCase().includes(user.primaryGame.toLowerCase().slice(0, 4)) ? -1 : 0;
      return aMatch - bMatch;
    });
  }, [user]);

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="Command Center"
        title="Welcome back,"
        accent={`${user?.displayName ?? "Player"}.`}
        sub={`${user?.primaryGame ?? "Your account"} · ${user?.region ?? "Global"} region · here's everything that's converged today.`}
      />

      <div className="mx-auto mt-6 flex max-w-7xl items-center gap-2 px-6 font-inter text-xs text-white/35">
        <Radio size={12} className="animate-pulse text-white/60" />
        Live · synced {syncedAgo}s ago
      </div>

      <section className="mx-auto mt-10 max-w-7xl px-6">
        <Panel className="p-6 md:p-8">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Performance chart */}
            <div className="border border-white/10 p-5 lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-inter text-xs uppercase tracking-widest text-white/40">Performance Score</p>
                  <p className="font-podium text-3xl text-white">
                    <Counter end={perfScore} decimals={1} duration={1.8} />
                  </p>
                </div>
                <span className="flex items-center gap-1 border border-white/20 px-3 py-1 font-inter text-xs text-white">
                  <TrendingUp size={12} /> +12.3%
                </span>
              </div>
              <div className="mt-6 flex h-32 items-end gap-2">
                {barHeights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 120, damping: 12, delay: i * 0.04 }}
                    whileHover={{ scaleY: 1.04 }}
                    style={{ transformOrigin: "bottom", boxShadow: "0 0 12px rgba(255,255,255,0.35)" }}
                    className="flex-1 bg-white/70"
                  />
                ))}
              </div>
            </div>

            {/* Mini profile */}
            <div className="border border-white/10 p-5">
              <p className="font-inter text-xs uppercase tracking-widest text-white/40">Profile Rank</p>
              <div className="mt-3 flex items-center gap-3">
                <motion.div
                  animate={{ boxShadow: ["0 0 0px rgba(255,255,255,0.15)", "0 0 16px rgba(255,255,255,0.35)", "0 0 0px rgba(255,255,255,0.15)"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="flex h-12 w-12 items-center justify-center border border-white/30 font-podium text-sm"
                >
                  {rankBadge}
                </motion.div>
                <div>
                  <p className="font-inter text-sm font-medium text-white">{user?.rank ?? "Unranked"} Tier</p>
                  <p className="font-inter text-xs text-white/40">{user?.role ?? "Flex"} · {user?.region ?? "Global"}</p>
                </div>
              </div>
              <div className="mt-5 h-1.5 w-full overflow-hidden bg-white/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "78%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full bg-white"
                  style={{ boxShadow: "0 0 10px rgba(255,255,255,0.5)" }}
                />
              </div>
              <p className="mt-2 font-inter text-xs text-white/35">4,120 / 5,300 XP to next tier</p>
            </div>

            {/* Heatmap */}
            <div className="border border-white/10 p-5">
              <p className="font-inter text-xs uppercase tracking-widest text-white/40">Weekly Activity</p>
              <div className="mt-4 grid grid-cols-7 gap-1.5">
                {heatmap.map((cell, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: cell.delay }}
                    whileHover={{ filter: "brightness(1.6)" }}
                    className="aspect-square transition-[filter]"
                    style={{ background: `rgba(255,255,255,${0.08 + cell.v * 0.5})` }}
                  />
                ))}
              </div>
            </div>

            {/* AI suggestion */}
            <motion.div
              initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6 }}
              className="border border-white/10 p-5 lg:col-span-2"
            >
              <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/60">
                <Sparkles size={13} /> AI Suggestion · {user?.primaryGame ?? "Your game"}
              </div>
              <AITypingText text={aiSuggestion} />
            </motion.div>

            {/* Live match feed */}
            <div className="border border-white/10 p-5 lg:col-span-3">
              <div className="mb-4 flex items-center justify-between font-inter text-xs uppercase tracking-widest text-white/40">
                <span className="flex items-center gap-2">
                  <Activity size={13} /> Live Match Feed
                </span>
                <span className="text-white/30">
                  <Counter end={Math.round(activePlayers)} duration={1} /> competing now
                </span>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                {sortedMatches.map((m, i) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    whileHover={{ y: -3 }}
                    className="group relative flex items-center justify-between overflow-hidden border border-white/10 px-4 py-3 transition-colors hover:border-white/30"
                  >
                    <span className="absolute left-0 top-0 h-full w-0.5 origin-top scale-y-0 bg-white transition-transform duration-300 group-hover:scale-y-100" />
                    <div>
                      <p className="font-inter text-sm text-white">{m.players}</p>
                      <p className="font-inter text-xs text-white/35">
                        {m.game} · {m.map}
                      </p>
                    </div>
                    <span className="font-inter text-xs text-white/70">{m.score}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </Panel>
      </section>

      <AICoachSuite />

      {/* Achievements */}
      <section className="mx-auto mt-24 max-w-5xl px-6">
        <div className="mb-10 flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-white" />
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/50">Progression</span>
        </div>
        <h2 className="font-podium text-3xl uppercase text-white md:text-4xl">
          Every <span className="text-white/35">milestone.</span>
        </h2>

        <div className="relative mt-10 pl-8">
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top" }}
            className="absolute left-[11px] top-2 bottom-2 w-px bg-white/15"
          />
          <div className="space-y-6">
            {achievements.map((a, i) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="relative flex items-center gap-5"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  animate={
                    a.unlocked
                      ? { boxShadow: ["0 0 0px rgba(255,255,255,0.2)", "0 0 14px rgba(255,255,255,0.5)", "0 0 0px rgba(255,255,255,0.2)"] }
                      : { opacity: [1, 0.5, 1] }
                  }
                  transition={{
                    scale: { type: "spring", stiffness: 260, damping: 14, delay: i * 0.06 + 0.15 },
                    boxShadow: { duration: 2.5, repeat: Infinity },
                    opacity: { duration: 2, repeat: Infinity },
                  }}
                  className={`absolute -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    a.unlocked ? "border-white bg-white/10" : "border-white/20 bg-black"
                  }`}
                >
                  {a.unlocked ? <Check size={12} className="text-white" /> : <Lock size={10} className="text-white/30" />}
                </motion.div>
                <div
                  className={`flex w-full items-center justify-between border border-white/10 px-5 py-4 transition-colors hover:border-white/25 ${
                    !a.unlocked && "opacity-45"
                  }`}
                >
                  <div>
                    <h3 className="font-inter text-sm font-medium text-white">{a.title}</h3>
                    <p className="mt-1 font-inter text-xs text-white/40">{a.desc}</p>
                  </div>
                  <span className="whitespace-nowrap pl-4 font-inter text-xs text-white/50">
                    {a.unlocked ? <ClaimButton achievementId={a.id} xp={a.xp} /> : `+${a.xp} XP`}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
