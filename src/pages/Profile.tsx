import { useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Check, Lock, Gamepad2, Trophy, MapPin, Sparkles } from "lucide-react";
import Counter from "../components/Counter";
import Panel from "../components/Panel";
import RadarChart from "../components/RadarChart";
import { profileStats, achievements, wonTournaments, playerDNA, leaderboardFriends, leaderboardGlobal } from "../lib/mockData";
import { useLocalStorage, fakeLatency } from "../hooks/useLocalStorage";
import { useToast } from "../context/ToastContext";
import { useAuth } from "../context/AuthContext";

const improvementSeries = [58, 61, 60, 65, 68, 66, 71, 74, 73, 78, 82, 85];
const aiProfileSummary =
  "Consistent Duelist play with a strong Communication score — biggest opportunity is tightening economy discipline on force-buy rounds, which has cost the most rounds over the last month.";

const LEADERBOARD_TABS = ["Friends", "Regional", "Global", "College"] as const;

function Leaderboard() {
  const [tab, setTab] = useState<(typeof LEADERBOARD_TABS)[number]>("Friends");
  const data = tab === "Friends" || tab === "College" ? leaderboardFriends : leaderboardGlobal;

  return (
    <Panel className="p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-inter text-xs uppercase tracking-widest text-white/50">Leaderboard</h3>
        <div className="flex flex-wrap gap-1.5">
          {LEADERBOARD_TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`border px-3 py-1 font-inter text-[11px] uppercase tracking-widest transition-colors ${
                tab === t ? "border-white bg-white text-black" : "border-white/15 text-white/45 hover:border-white/40 hover:text-white"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-4 space-y-2">
        {data.map((row) => (
          <div key={row.rank} className="flex items-center justify-between border-b border-white/5 py-2 font-inter text-xs">
            <span className="flex items-center gap-3">
              <span className="w-5 text-white/35">#{row.rank}</span>
              <span className="text-white/85">{row.name}</span>
            </span>
            <span className="text-white/60">{row.score.toLocaleString()} pts</span>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function EditableField({
  storageKey,
  defaultValue,
  className,
}: {
  storageKey: string;
  defaultValue: string;
  className: string;
}) {
  const [value, setValue] = useLocalStorage(storageKey, defaultValue);
  const [draft, setDraft] = useState(value);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const showToast = useToast();

  const handleSave = async () => {
    setSaving(true);
    await fakeLatency(300, 600);
    setValue(draft);
    setSaving(false);
    setEditing(false);
    showToast("Profile updated");
  };

  if (editing) {
    return (
      <div className="flex items-center gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSave()}
          autoFocus
          className={`border-b border-white/30 bg-transparent focus:outline-none ${className}`}
        />
        <button onClick={handleSave} disabled={saving} aria-label="Save">
          <Check size={16} className="text-white/70 hover:text-white" />
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => {
        setDraft(value);
        setEditing(true);
      }}
      className="group flex items-center gap-2"
    >
      <span className={className}>{value}</span>
      <Pencil size={13} className="text-white/25 opacity-0 transition-opacity group-hover:opacity-100" />
    </button>
  );
}

export default function Profile() {
  const { user } = useAuth();

  return (
    <div className="pt-32 pb-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-5">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden border border-white/30 font-podium text-2xl">
            {user?.avatar ? (
              <img src={user.avatar} alt="" className="h-full w-full object-cover" />
            ) : (
              (user?.displayName ?? "V")[0]?.toUpperCase()
            )}
          </div>
          <div>
            <EditableField
              storageKey="profile:name"
              defaultValue={user?.displayName ?? "Vexen"}
              className="font-podium text-3xl uppercase text-white"
            />
            <div className="mt-1">
              <EditableField
                storageKey="profile:tagline"
                defaultValue={`${user?.rank ?? "Radiant"} ${user?.role ?? "Duelist"} · ${user?.primaryGame ?? "Valorant"}`}
                className="font-inter text-sm text-white/45"
              />
            </div>
            <div className="mt-2 flex items-center gap-4 font-inter text-xs text-white/35">
              <span className="flex items-center gap-1.5">
                <Gamepad2 size={12} /> {user?.primaryGame ?? "—"}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin size={12} /> {user?.region ?? "Global"}
              </span>
              <span className="flex items-center gap-1.5">
                <Trophy size={12} /> {wonTournaments.length} titles
              </span>
            </div>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {profileStats.map((s) => (
            <Panel key={s.label} className="p-5">
              <p className="font-podium text-2xl text-white">
                {s.display ?? <Counter end={s.value ?? 0} suffix={s.suffix || ""} duration={1.6} />}
              </p>
              <p className="mt-1 font-inter text-xs uppercase tracking-widest text-white/40">{s.label}</p>
            </Panel>
          ))}
        </div>
      </div>

      {/* Career snapshot */}
      <section className="mx-auto mt-16 max-w-7xl px-6">
        <Panel className="p-6">
          <h3 className="font-inter text-xs uppercase tracking-widest text-white/50">Career Snapshot</h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {wonTournaments.map((w) => (
              <div key={w.id} className="border border-white/10 px-4 py-3">
                <p className="font-inter text-sm text-white/85">{w.title}</p>
                <p className="mt-1 font-inter text-xs text-white/40">
                  {w.placement} · {w.prizeWon} · {w.date}
                </p>
              </div>
            ))}
          </div>
        </Panel>
      </section>

      {/* AI Summary + Player DNA + Improvement Graph */}
      <section className="mx-auto mt-8 max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Panel className="p-6 lg:col-span-2">
            <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
              <Sparkles size={13} /> AI Summary · Playstyle
            </div>
            <p className="mt-3 font-inter text-sm leading-relaxed text-white/70">{aiProfileSummary}</p>

            <p className="mb-2 mt-6 font-inter text-xs uppercase tracking-widest text-white/40">Improvement Over Time</p>
            <div className="flex h-28 items-end gap-1.5">
              {improvementSeries.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${v}%` }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 120, damping: 14, delay: i * 0.03 }}
                  style={{ transformOrigin: "bottom" }}
                  className="flex-1 bg-white/60"
                />
              ))}
            </div>
          </Panel>

          <Panel className="flex items-center justify-center p-6">
            <RadarChart data={playerDNA.map((d) => ({ label: d.label, value: d.value }))} size={240} />
          </Panel>
        </div>
      </section>

      <section className="mx-auto mt-8 max-w-7xl px-6">
        <Leaderboard />
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-6">
        <div className="mb-10 flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-white" />
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/50">Progression</span>
        </div>
        <h2 className="font-podium text-3xl uppercase text-white md:text-4xl">
          Every <span className="text-white/35">milestone.</span>
        </h2>

        <div className="relative mt-10 pl-8">
          <div className="absolute left-[11px] top-2 bottom-2 w-px bg-white/15" />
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
                <div
                  className={`absolute -left-8 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                    a.unlocked ? "border-white bg-white/10" : "border-white/20 bg-black"
                  }`}
                >
                  {a.unlocked ? <Check size={12} className="text-white" /> : <Lock size={10} className="text-white/30" />}
                </div>
                <div
                  className={`flex w-full items-center justify-between border border-white/10 px-5 py-4 ${
                    !a.unlocked && "opacity-45"
                  }`}
                >
                  <div>
                    <h3 className="font-inter text-sm font-medium text-white">{a.title}</h3>
                    <p className="mt-1 font-inter text-xs text-white/40">{a.desc}</p>
                  </div>
                  <span className="whitespace-nowrap pl-4 font-inter text-xs text-white/50">+{a.xp} XP</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
