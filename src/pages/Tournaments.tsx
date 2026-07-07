import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, MapPin, X, Medal, Star } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import { tournaments, wonTournaments, legacyTimeline } from "../lib/mockData";
import { useLocalStorage, fakeLatency } from "../hooks/useLocalStorage";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

const TABS = ["Upcoming & Live", "Won", "Hall of Fame"] as const;

function useCountdown(target: string | null) {
  const [remaining, setRemaining] = useState<string | null>(null);
  useEffect(() => {
    if (!target) return;
    const tick = () => {
      const diff = new Date(target).getTime() - Date.now();
      if (diff <= 0) return setRemaining("Starting");
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setRemaining(`${d}d ${h}h ${m}m ${s}s`);
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [target]);
  return remaining;
}

function BracketModal({ title, onClose }: { title: string; onClose: () => void }) {
  const rounds = ["Round of 16", "Quarterfinals", "Semifinals", "Final"];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[150] flex items-center justify-center bg-black/80 p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] w-full max-w-3xl overflow-y-auto border border-white/15 bg-black p-6"
      >
        <div className="mb-6 flex items-center justify-between">
          <h3 className="font-podium text-xl uppercase text-white">{title}</h3>
          <button onClick={onClose} aria-label="Close">
            <X size={18} className="text-white/60 hover:text-white" />
          </button>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {rounds.map((r) => (
            <div key={r}>
              <p className="mb-2 font-inter text-[10px] uppercase tracking-widest text-white/40">{r}</p>
              <div className="space-y-2">
                {Array.from({ length: r === "Final" ? 1 : r === "Semifinals" ? 2 : r === "Quarterfinals" ? 4 : 8 }).map(
                  (_, i) => (
                    <div key={i} className="border border-white/10 px-2 py-2 font-inter text-[11px] text-white/50">
                      Team {String.fromCharCode(65 + i)}
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

function deriveAIRating(t: { id: number; teams: number; prize: string }) {
  const prizeNum = Number(t.prize.replace(/[^0-9]/g, "")) || 0;
  const seed = (t.id * 37 + t.teams * 11 + prizeNum) % 100;
  const winChance = 35 + (seed % 50);
  const difficulty = t.teams > 20 ? "Hard" : t.teams > 10 ? "Balanced" : "Easy";
  const label = winChance > 65 ? "Perfect Match" : winChance > 45 ? "Recommended" : "Too Difficult";
  const bestTime = ["Weekday evening", "Weekend afternoon", "Late night queue"][seed % 3];
  return { winChance, difficulty, label, bestTime };
}

function TournamentCard({ t, i }: { t: (typeof tournaments)[number]; i: number }) {
  const countdown = useCountdown(t.startsIn);
  const [registered, setRegistered] = useLocalStorage(`tournaments:registered:${t.id}`, false);
  const [busy, setBusy] = useState(false);
  const [showBracket, setShowBracket] = useState(false);
  const showToast = useToast();
  const ai = deriveAIRating(t);

  const handleRegister = async () => {
    setBusy(true);
    await fakeLatency(400, 800);
    setRegistered((r) => !r);
    setBusy(false);
    showToast(registered ? "Unregistered" : `Registered for ${t.title}`);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.6, delay: i * 0.08 }}
      >
        <Panel className="p-6" accent={t.status === "live"}>
          <div className="flex items-center justify-between">
            <span
              className={`flex items-center gap-1.5 border px-3 py-1 font-inter text-xs ${
                t.status === "live" ? "border-white/40 text-white" : "border-white/15 text-white/50"
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${t.status === "live" ? "bg-white animate-pulse" : "bg-white/40"}`} />
              {t.status === "live" ? "Live now" : "Upcoming"}
            </span>
            <Trophy size={16} className="text-white/50" />
          </div>

          <h3 className="mt-5 font-inter text-lg font-medium text-white">{t.title}</h3>
          <p className="mt-1 font-inter text-xs text-white/40">{t.game}</p>

          <div className="mt-6 flex items-center justify-between font-inter text-sm">
            <div>
              <p className="text-xs text-white/35">Prize pool</p>
              <p className="font-semibold text-white">{t.prize}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/35">Teams</p>
              <p className="font-semibold text-white">{t.teams}</p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-1.5 font-inter text-xs text-white/35">
            <MapPin size={12} /> {t.region}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 font-inter text-[11px]">
            <span
              className={`border px-2 py-1 uppercase tracking-widest ${
                ai.label === "Perfect Match"
                  ? "border-white text-white"
                  : ai.label === "Too Difficult"
                  ? "border-white/10 text-white/35"
                  : "border-white/25 text-white/60"
              }`}
            >
              {ai.label}
            </span>
            <span className="text-white/35">{ai.difficulty} · {ai.winChance}% win chance</span>
          </div>
          <p className="mt-1.5 font-inter text-[11px] text-white/30">Best time to join: {ai.bestTime}</p>

          {countdown && (
            <div className="mt-4 border border-white/10 px-3 py-2 text-center font-inter text-xs text-white/60">
              {countdown}
            </div>
          )}

          <div className="mt-5 flex gap-2">
            <button
              onClick={() => setShowBracket(true)}
              className="flex-1 border border-white/15 py-2.5 font-inter text-xs uppercase tracking-widest text-white/70 transition-colors hover:border-white/50 hover:text-white"
            >
              View bracket
            </button>
            <button
              onClick={handleRegister}
              disabled={busy}
              className={`flex-1 border py-2.5 font-inter text-xs uppercase tracking-widest transition-colors disabled:opacity-50 ${
                registered
                  ? "border-white bg-white text-black"
                  : "border-white/15 text-white/70 hover:border-white/50 hover:text-white"
              }`}
            >
              {busy ? "..." : registered ? "Registered ✓" : "Register"}
            </button>
          </div>
        </Panel>
      </motion.div>

      <AnimatePresence>
        {showBracket && <BracketModal title={t.title} onClose={() => setShowBracket(false)} />}
      </AnimatePresence>
    </>
  );
}

function WonTournamentCard({ w, i }: { w: (typeof wonTournaments)[number]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: i * 0.08 }}
    >
      <Panel className="p-6" accent>
        <div className="flex items-center justify-between">
          <Medal size={18} className="text-white" />
          <span className="font-inter text-xs text-white/40">{w.date}</span>
        </div>
        <h3 className="mt-5 font-inter text-lg font-medium text-white">{w.title}</h3>
        <p className="mt-1 font-inter text-xs text-white/40">{w.game}</p>
        <div className="mt-6 flex items-center justify-between font-inter text-sm">
          <div>
            <p className="text-xs text-white/35">Placement</p>
            <p className="font-semibold text-white">{w.placement}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/35">Prize won</p>
            <p className="font-semibold text-white">{w.prizeWon}</p>
          </div>
        </div>
      </Panel>
    </motion.div>
  );
}

export default function Tournaments() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Upcoming & Live");
  const { user } = useAuth();

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="Competitive Circuit"
        title="Every bracket,"
        accent="ranked for you."
        sub="Every bracket across every platform, ranked by your skill tier."
      />

      <section className="mx-auto mt-12 max-w-7xl px-6">
        <div className="mb-10 flex flex-wrap gap-2">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`border px-5 py-2 font-inter text-xs uppercase tracking-widest transition-colors ${
                tab === t ? "border-white bg-white text-black" : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {tab === "Upcoming & Live" && (
            <motion.div key="upcoming" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
                {tournaments.map((t, i) => (
                  <TournamentCard key={t.id} t={t} i={i} />
                ))}
              </div>
            </motion.div>
          )}

          {tab === "Won" && (
            <motion.div key="won" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {wonTournaments.map((w, i) => (
                  <WonTournamentCard key={w.id} w={w} i={i} />
                ))}
              </div>
            </motion.div>
          )}

          {tab === "Hall of Fame" && (
            <motion.div key="hof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <Panel className="p-6 lg:col-span-1" accent>
                  <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
                    <Star size={13} /> Current Standing
                  </div>
                  <p className="mt-4 font-podium text-3xl uppercase text-white">{user?.rank ?? "Unranked"}</p>
                  <p className="mt-1 font-inter text-xs text-white/40">
                    {user?.primaryGame ?? "—"} · {user?.region ?? "Global"}
                  </p>
                  <div className="mt-6 grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-podium text-xl text-white">{wonTournaments.length}</p>
                      <p className="font-inter text-[10px] uppercase tracking-widest text-white/40">Titles won</p>
                    </div>
                    <div>
                      <p className="font-podium text-xl text-white">
                        ${wonTournaments.reduce((sum, w) => sum + Number(w.prizeWon.replace(/[^0-9]/g, "")), 0).toLocaleString()}
                      </p>
                      <p className="font-inter text-[10px] uppercase tracking-widest text-white/40">Career earnings</p>
                    </div>
                  </div>
                </Panel>

                <div className="lg:col-span-2">
                  <h3 className="mb-6 font-inter text-xs uppercase tracking-widest text-white/50">Career Legacy</h3>
                  <div className="relative pl-8">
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
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <TournamentSimulator />
      </section>
    </div>
  );
}

function simulateOdds(seed: number) {
  const rand = (offset: number) => {
    const x = Math.sin(seed + offset) * 10000;
    return Math.abs(x - Math.floor(x));
  };
  const qf = Math.round(55 + rand(1) * 35);
  const sf = Math.round(qf * (0.5 + rand(2) * 0.35));
  const fin = Math.round(sf * (0.45 + rand(3) * 0.3));
  const champ = Math.round(fin * (0.4 + rand(4) * 0.3));
  return { qf, sf, fin, champ };
}

function TournamentSimulator() {
  const teamOptions = ["Team Noctura", "Ryuune Esports", "Vale Collective", "Your Squad"];
  const [team, setTeam] = useState(teamOptions[3]);
  const [tournament, setTournament] = useState(tournaments[0].title);
  const [simulating, setSimulating] = useState(false);
  const [result, setResult] = useState<{ qf: number; sf: number; fin: number; champ: number } | null>(null);

  const runSimulation = async () => {
    setSimulating(true);
    setResult(null);
    await fakeLatency(700, 1100);
    setResult(simulateOdds(hashStr(team + tournament)));
    setSimulating(false);
  };

  return (
    <div className="mt-16">
      <Panel className="p-6">
        <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
          <Trophy size={13} /> Tournament Simulator
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <select
            value={team}
            onChange={(e) => setTeam(e.target.value)}
            className="border border-white/15 bg-black px-3 py-2 font-inter text-xs text-white/80 focus:outline-none"
          >
            {teamOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
          <select
            value={tournament}
            onChange={(e) => setTournament(e.target.value)}
            className="border border-white/15 bg-black px-3 py-2 font-inter text-xs text-white/80 focus:outline-none"
          >
            {tournaments.map((t) => (
              <option key={t.id} value={t.title}>
                {t.title}
              </option>
            ))}
          </select>
          <button
            onClick={runSimulation}
            disabled={simulating}
            className="border border-white/20 py-2 font-inter text-xs uppercase tracking-widest text-white/80 transition-colors hover:border-white hover:text-white disabled:opacity-50"
          >
            {simulating ? "Simulating..." : "Simulate Tournament"}
          </button>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4"
            >
              {[
                ["Quarter Final", result.qf],
                ["Semi Final", result.sf],
                ["Final", result.fin],
                ["Champion", result.champ],
              ].map(([label, value]) => (
                <div key={label as string} className="text-center">
                  <p className="font-podium text-2xl text-white">{value}%</p>
                  <p className="mt-1 font-inter text-[10px] uppercase tracking-widest text-white/40">{label}</p>
                  <div className="mt-2 h-1 w-full overflow-hidden bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${value}%` }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="h-full bg-white"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Panel>
    </div>
  );
}

function hashStr(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 10000;
  return h;
}
