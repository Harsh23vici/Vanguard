import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Send } from "lucide-react";
import { fakeLatency } from "../hooks/useLocalStorage";

type Msg = { id: number; role: "user" | "ai"; text: string };

const QUICK_PROMPTS = ["How to improve aim?", "Suggest a tournament", "Find teammates", "Analyze my stats"];

const RESPONSES: Record<string, string> = {
  aim: "Drop your sensitivity 15% and run 10 mins of flick-training before ranked — most players plateau from over-adjusting mid-session, not from raw mechanics.",
  tournament: "Based on your rank and region, the Ascendant Cup (APAC) is a strong match — 94% skill match, 61% projected win chance.",
  teammates: "You've got 2 online teammates matching your primary game right now — check the Strategies page's live teammate panel to invite them.",
  stats: "Your last 10 matches show Communication as your strongest skill (90%) and Economy as the one holding your win rate back (61%).",
  default: "Here's what I'd suggest: review your last 3 replays for positioning, then run a focused 20-minute aim session before your next ranked queue.",
};

function pickResponse(text: string) {
  const t = text.toLowerCase();
  if (t.includes("aim")) return RESPONSES.aim;
  if (t.includes("tournament")) return RESPONSES.tournament;
  if (t.includes("teammate") || t.includes("team")) return RESPONSES.teammates;
  if (t.includes("stat") || t.includes("analy")) return RESPONSES.stats;
  return RESPONSES.default;
}

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    { id: 1, role: "ai", text: "Hey — I'm your AI assistant. Ask me about aim, tournaments, teammates, or your stats." },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, thinking, open]);

  const send = async (text: string) => {
    const clean = text.trim();
    if (!clean || thinking) return;
    setMessages((m) => [...m, { id: Date.now(), role: "user", text: clean }]);
    setInput("");
    setThinking(true);
    await fakeLatency(600, 1000);
    setMessages((m) => [...m, { id: Date.now() + 1, role: "ai", text: pickResponse(clean) }]);
    setThinking(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[190]">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="mb-4 flex h-[420px] w-[320px] flex-col border border-white/15 bg-black/95 backdrop-blur"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/70">
                <Sparkles size={13} /> AI Assistant
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant">
                <X size={15} className="text-white/50 hover:text-white" />
              </button>
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
              {messages.map((m) =>
                m.role === "user" ? (
                  <div key={m.id} className="flex justify-end">
                    <div className="max-w-[85%] border border-white/15 bg-white/[0.05] px-3 py-2 font-inter text-xs text-white/85">
                      {m.text}
                    </div>
                  </div>
                ) : (
                  <div key={m.id} className="flex items-start gap-2">
                    <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-white/30">
                      <Sparkles size={9} className="text-white" />
                    </div>
                    <div className="max-w-[85%] border border-white/10 px-3 py-2 font-inter text-xs leading-relaxed text-white/70">
                      {m.text}
                    </div>
                  </div>
                )
              )}
              {thinking && <div className="font-inter text-xs text-white/30">Thinking...</div>}
            </div>

            <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="border border-white/10 px-2 py-1 font-inter text-[10px] text-white/50 hover:border-white/30 hover:text-white"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 border-t border-white/10 px-3 py-2.5">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send(input)}
                placeholder="Ask anything..."
                className="w-full bg-transparent font-inter text-xs text-white placeholder:text-white/30 focus:outline-none"
              />
              <button onClick={() => send(input)} disabled={thinking} aria-label="Send" className="disabled:opacity-40">
                <Send size={13} className="text-white/70" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle AI assistant"
        animate={{ boxShadow: ["0 0 0px rgba(255,255,255,0.2)", "0 0 18px rgba(255,255,255,0.4)", "0 0 0px rgba(255,255,255,0.2)"] }}
        transition={{ boxShadow: { duration: 2.5, repeat: Infinity } }}
        className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-black text-white"
      >
        <Sparkles size={20} />
      </motion.button>
    </div>
  );
}
