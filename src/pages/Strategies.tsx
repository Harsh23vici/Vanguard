import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Send, Target, Circle, Gauge, UploadCloud, BookOpen, Shuffle } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import { useLocalStorage, fakeLatency } from "../hooks/useLocalStorage";
import { useAuth } from "../context/AuthContext";
import {
  teammates,
  gameStrategies,
  winProbMaps,
  winProbComps,
  winProbEconomy,
  playbookTemplates,
  defaultPlaybookKey,
  replayMistakePool,
} from "../lib/mockData";

type Message = { id: number; role: "user" | "ai"; text: string };

const GENERIC_RESPONSES = [
  "Your last 5 matches show you peeking wide angles too often on retakes. Tighten your crosshair placement to head level — projected +9% retake success.",
  "Economy tip: your last 3 losses came from forcing full buys down 0-2. Consider a bonus-round eco instead.",
  "Pair an initiator with a controller who can smoke off flanks — your win rate with balanced comps is 12% higher this season.",
];

function TypeEffect({ text }: { text: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (i >= text.length) return;
    const t = setTimeout(() => setI((v) => v + 1), 12);
    return () => clearTimeout(t);
  }, [i, text]);
  return (
    <>
      {text.slice(0, i)}
      {i < text.length && <span className="animate-pulse text-white">▍</span>}
    </>
  );
}

const statusColor: Record<string, string> = {
  "in-game": "text-white fill-white",
  online: "text-white/60 fill-white/60",
  offline: "text-white/20 fill-white/20",
};

export default function Strategies() {
  const { user } = useAuth();
  const gameList = Object.keys(gameStrategies);
  const [activeGame, setActiveGame] = useState(user?.primaryGame && gameStrategies[user.primaryGame] ? user.primaryGame : gameList[0]);

  const [messages, setMessages] = useLocalStorage<Message[]>("strategies:chat", [
    { id: 1, role: "user", text: "How do I hold A-site against a fast Cat rush?" },
    {
      id: 2,
      role: "ai",
      text: "On Ascent, defending A-site: hold Heaven for the first 15 seconds, then rotate a flex to Market on info. Win probability jumps to 71% when you delay the Cat push instead of contesting it early.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [latestAiId, setLatestAiId] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking]);

  const handleSend = async () => {
    const text = input.trim();
    if (!text || thinking) return;

    const userMsg: Message = { id: Date.now(), role: "user", text };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setThinking(true);

    await fakeLatency(700, 1300);

    const gameTips = gameStrategies[activeGame] ?? [];
    const pool = gameTips.length ? [...gameTips.map((t) => t.tip), ...GENERIC_RESPONSES] : GENERIC_RESPONSES;
    const reply = pool[Math.floor(Math.random() * pool.length)];
    const aiMsg: Message = { id: Date.now() + 1, role: "ai", text: `[${activeGame}] ${reply}` };
    setMessages((m) => [...m, aiMsg]);
    setLatestAiId(aiMsg.id);
    setThinking(false);
  };

  return (
    <div className="pt-32 pb-32">
      <PageHeader eyebrow="Strategy Engine" title="Ask for a callout." accent="Get a win probability." />

      <section className="mx-auto mt-16 max-w-7xl px-6">
        {/* game selector */}
        <div className="mb-10 flex flex-wrap gap-2">
          {gameList.map((g) => (
            <button
              key={g}
              onClick={() => setActiveGame(g)}
              className={`border px-4 py-1.5 font-inter text-xs uppercase tracking-widest transition-colors ${
                activeGame === g ? "border-white bg-white text-black" : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Per-game strategy tips */}
          <Panel className="p-6 lg:col-span-1">
            <h3 className="font-inter text-xs uppercase tracking-widest text-white/50">{activeGame} playbook</h3>
            <div className="mt-4 space-y-4">
              {(gameStrategies[activeGame] ?? []).map((s) => (
                <div key={s.title} className="border-l border-white/15 pl-3">
                  <p className="font-inter text-sm font-medium text-white">{s.title}</p>
                  <p className="mt-1 font-inter text-xs leading-relaxed text-white/45">{s.tip}</p>
                </div>
              ))}
            </div>
          </Panel>

          {/* Live teammates */}
          <Panel className="p-6 lg:col-span-1">
            <h3 className="font-inter text-xs uppercase tracking-widest text-white/50">Live teammates</h3>
            <div className="mt-4 space-y-3">
              {teammates.map((t) => (
                <div key={t.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Circle size={8} className={statusColor[t.status]} />
                    <div>
                      <p className="font-inter text-sm text-white/85">{t.name}</p>
                      <p className="font-inter text-[11px] text-white/35">{t.game}</p>
                    </div>
                  </div>
                  <span className="font-inter text-[11px] text-white/30">{t.note}</span>
                </div>
              ))}
            </div>
          </Panel>

          {/* AI chat */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-1"
          >
            <Panel className="flex h-full flex-col p-6">
              <div className="flex items-center gap-2 border-b border-white/10 pb-4 font-inter text-xs uppercase tracking-widest text-white/40">
                <Target size={14} /> {activeGame}
              </div>

              <div ref={scrollRef} className="mt-5 max-h-64 flex-1 space-y-4 overflow-y-auto pr-1">
                {messages.map((m) =>
                  m.role === "user" ? (
                    <div key={m.id} className="flex justify-end">
                      <div className="max-w-[85%] border border-white/15 bg-white/[0.05] px-3 py-2.5 font-inter text-xs text-white/85">
                        {m.text}
                      </div>
                    </div>
                  ) : (
                    <div key={m.id} className="flex items-start gap-2">
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center border border-white/30">
                        <Sparkles size={11} className="text-white" />
                      </div>
                      <div className="max-w-[85%] border border-white/10 px-3 py-2.5 font-inter text-xs leading-relaxed text-white/70">
                        {m.id === latestAiId ? <TypeEffect text={m.text} /> : m.text}
                      </div>
                    </div>
                  )
                )}
                {thinking && (
                  <div className="flex items-start gap-2">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center border border-white/30">
                      <Sparkles size={11} className="animate-pulse text-white" />
                    </div>
                    <div className="border border-white/10 px-3 py-2.5 font-inter text-xs text-white/40">Analyzing…</div>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2 border border-white/15 px-3 py-2.5">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder={`Ask about ${activeGame}...`}
                  className="w-full bg-transparent font-inter text-xs text-white placeholder:text-white/30 focus:outline-none"
                />
                <button onClick={handleSend} disabled={thinking} aria-label="Send" className="disabled:opacity-40">
                  <Send size={14} className="text-white/70" />
                </button>
              </div>
            </Panel>
          </motion.div>
        </div>

        {/* AI Win Probability */}
        <WinProbabilityPanel />

        {/* Replay Analysis + AI Playbook */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ReplayAnalysisPanel />
          <PlaybookPanel />
        </div>
      </section>
    </div>
  );
}

function hashSeed(...parts: string[]) {
  const str = parts.join("|");
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 1000;
  return h;
}

function WinProbabilityPanel() {
  const [map, setMap] = useState(winProbMaps[0]);
  const [comp, setComp] = useState(winProbComps[0]);
  const [economy, setEconomy] = useState(winProbEconomy[0]);

  const result = useMemo(() => {
    const seed = hashSeed(map, comp, economy);
    const base = 40 + (seed % 40);
    const economyBoost = economy === "Full Buy" ? 8 : economy === "Bonus Round" ? 4 : economy === "Force Buy" ? -6 : -3;
    const compBoost = comp === "Balanced" ? 6 : comp === "Control-heavy" ? 3 : comp === "Aggro-heavy" ? -2 : 0;
    const winPct = Math.max(12, Math.min(92, base + economyBoost + compBoost));
    return {
      winPct,
      best: comp === "Balanced" ? "Default split with delayed info trade" : "Stack numbers toward your strongest angle",
      worst: economy === "Force Buy" ? "Forcing full utility down 0-2 economy" : "Overpeeking without trade support",
    };
  }, [map, comp, economy]);

  return (
    <Panel className="mt-6 p-6">
      <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
        <Gauge size={13} /> AI Win Probability
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: "Map", value: map, setter: setMap, options: winProbMaps },
          { label: "Team Composition", value: comp, setter: setComp, options: winProbComps },
          { label: "Economy", value: economy, setter: setEconomy, options: winProbEconomy },
        ].map((f) => (
          <div key={f.label}>
            <label className="font-inter text-[11px] uppercase tracking-widest text-white/35">{f.label}</label>
            <select
              value={f.value}
              onChange={(e) => f.setter(e.target.value)}
              className="mt-1 w-full border border-white/15 bg-black px-3 py-2 font-inter text-xs text-white/80 focus:outline-none"
            >
              {f.options.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
        <div className="flex flex-col items-center">
          <p className="font-inter text-xs uppercase tracking-widest text-white/40">Predicted Win %</p>
          <motion.p
            key={result.winPct}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35 }}
            className="mt-1 font-podium text-4xl text-white"
          >
            {result.winPct}%
          </motion.p>
        </div>
        <div className="h-2 w-full flex-1 overflow-hidden bg-white/10">
          <motion.div
            animate={{ width: `${result.winPct}%` }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-white"
            style={{ boxShadow: "0 0 10px rgba(255,255,255,0.5)" }}
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="font-inter text-[11px] uppercase tracking-widest text-white/35">Best Strategy</p>
          <p className="mt-1 font-inter text-xs text-white/70">{result.best}</p>
        </div>
        <div>
          <p className="font-inter text-[11px] uppercase tracking-widest text-white/35">Worst Decision</p>
          <p className="mt-1 font-inter text-xs text-white/70">{result.worst}</p>
        </div>
      </div>
    </Panel>
  );
}

function ReplayAnalysisPanel() {
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  const upload = () => {
    setAnalyzing(true);
    setDone(false);
    setProgress(0);
    let p = 0;
    const t = setInterval(() => {
      p += 6 + Math.random() * 8;
      if (p >= 100) {
        p = 100;
        clearInterval(t);
        setAnalyzing(false);
        setDone(true);
      }
      setProgress(p);
    }, 200);
  };

  return (
    <Panel className="p-6">
      <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
        <UploadCloud size={13} /> Replay Analysis
      </div>

      {!analyzing && !done && (
        <button
          onClick={upload}
          className="mt-4 flex w-full flex-col items-center gap-2 border border-dashed border-white/20 py-10 transition-colors hover:border-white/40"
        >
          <UploadCloud size={22} className="text-white/40" />
          <span className="font-inter text-xs text-white/50">Upload a replay to analyze</span>
        </button>
      )}

      {analyzing && (
        <div className="mt-5">
          <div className="h-1.5 w-full overflow-hidden bg-white/10">
            <motion.div
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.2 }}
              className="h-full bg-white"
            />
          </div>
          <p className="mt-2 font-inter text-xs text-white/40">Analyzing mistakes, positioning, rotation... {Math.round(progress)}%</p>
        </div>
      )}

      <AnimatePresence>
        {done && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 space-y-3">
            {replayMistakePool.map((r) => (
              <div key={r.round} className="border border-white/10 px-3 py-2.5">
                <div className="flex items-center justify-between font-inter text-xs">
                  <span className="text-white/40">Round {r.round}</span>
                  <span className="text-white">{r.winDelta}</span>
                </div>
                <p className="mt-1 font-inter text-xs text-white/70">{r.mistake}</p>
                <p className="mt-0.5 font-inter text-[11px] text-white/35">Better: {r.betterOption}</p>
              </div>
            ))}
            <button
              onClick={() => {
                setDone(false);
              }}
              className="font-inter text-xs text-white/40 hover:text-white"
            >
              Upload another replay
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Panel>
  );
}

function PlaybookPanel() {
  const keys = Object.keys(playbookTemplates);
  const [map, setMap] = useState(defaultPlaybookKey);
  const [generating, setGenerating] = useState(false);
  const [book, setBook] = useState(playbookTemplates[defaultPlaybookKey]);

  const generate = async () => {
    setGenerating(true);
    await fakeLatency(500, 900);
    setBook(playbookTemplates[map]);
    setGenerating(false);
  };

  return (
    <Panel className="p-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
          <BookOpen size={13} /> AI Playbook
        </div>
        <button
          onClick={generate}
          disabled={generating}
          className="flex items-center gap-1.5 border border-white/20 px-3 py-1.5 font-inter text-xs text-white/70 hover:border-white hover:text-white disabled:opacity-50"
        >
          <Shuffle size={11} /> {generating ? "Generating..." : "Generate"}
        </button>
      </div>
      <select
        value={map}
        onChange={(e) => setMap(e.target.value)}
        className="mt-3 border border-white/15 bg-black px-3 py-2 font-inter text-xs text-white/80 focus:outline-none"
      >
        {keys.map((k) => (
          <option key={k} value={k}>
            {k}
          </option>
        ))}
      </select>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          ["Early Game", book.early],
          ["Mid Game", book.mid],
          ["Late Game", book.late],
          ["Entry Strategy", book.entry],
          ["Defense Strategy", book.defense],
          ["Retake Strategy", book.retake],
          ["Eco Round Strategy", book.eco],
        ].map(([title, text]) => (
          <div key={title} className="border border-white/10 px-3 py-2.5">
            <p className="font-inter text-[11px] uppercase tracking-widest text-white/35">{title}</p>
            <p className="mt-1 font-inter text-xs leading-relaxed text-white/70">{text}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
