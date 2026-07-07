import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Users, Shuffle, Calendar, Target } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import { teamLabRoster } from "../lib/mockData";
import { useLocalStorage, fakeLatency } from "../hooks/useLocalStorage";
import { useToast } from "../context/ToastContext";

const ROLE_OPTIONS = ["Duelist", "Controller", "Sentinel", "Initiator", "IGL / Shotcaller", "Flex"];

const weeklyGoalsPool = [
  "Close out 3 retakes without losing the site",
  "Cut force-buy rate below 20%",
  "Run 2 full scrim blocks vs a ranked-up team",
  "Review 2 replays as a group before Friday",
  "Hit 70%+ utility usage per round on average",
];

function scoreFromRoster(roster: typeof teamLabRoster) {
  const roleSet = new Set(roster.map((p) => p.role));
  const roleBalance = Math.min(100, roleSet.size * 20);
  const seedNum = roster.reduce((acc, p) => acc + p.name.length + p.role.length, 0);
  const rand = (offset: number) => {
    const x = Math.sin(seedNum + offset) * 10000;
    return Math.abs(x - Math.floor(x));
  };
  const communication = Math.round(55 + rand(1) * 40);
  const aggressionBalance = Math.round(50 + rand(2) * 45);
  const trust = Math.round(50 + rand(3) * 45);
  const synergy = Math.round((roleBalance + communication + aggressionBalance + trust) / 4);
  return { roleBalance, communication, aggressionBalance, trust, synergy };
}

function MetricBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex items-center justify-between font-inter text-xs text-white/60">
        <span>{label}</span>
        <span className="text-white">{value}%</span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden bg-white/10">
        <motion.div
          key={value}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-white"
          style={{ boxShadow: "0 0 8px rgba(255,255,255,0.5)" }}
        />
      </div>
    </div>
  );
}

export default function TeamLab() {
  const [roster, setRoster] = useLocalStorage("teamlab:roster", teamLabRoster);
  const [goals, setGoals] = useLocalStorage("teamlab:goals", weeklyGoalsPool.slice(0, 3));
  const showToast = useToast();
  const [regenerating, setRegenerating] = useState(false);

  const scores = useMemo(() => scoreFromRoster(roster), [roster]);

  const updateRole = (id: number, role: string) => {
    setRoster(roster.map((p) => (p.id === id ? { ...p, role } : p)));
    showToast("Team chemistry recalculated");
  };

  const removePlayer = (id: number) => {
    setRoster(roster.filter((p) => p.id !== id));
    showToast("Player removed — chemistry updated");
  };

  const addPlayer = () => {
    const names = ["Kestrel", "Ombra", "Sable", "Marrow", "Halcyon"];
    const name = names[Math.floor(Math.random() * names.length)] + Math.floor(Math.random() * 99);
    setRoster([
      ...roster,
      { id: Date.now(), name, role: "Flex", strength: "Unproven", weakness: "Unproven", suggestedRole: "Flex" },
    ]);
    showToast(`${name} added to roster`);
  };

  const regenerateSchedule = async () => {
    setRegenerating(true);
    await fakeLatency(500, 800);
    const shuffled = [...weeklyGoalsPool].sort(() => Math.random() - 0.5);
    setGoals(shuffled.slice(0, 3));
    setRegenerating(false);
  };

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="New · Team Lab"
        title="Build a team that"
        accent="actually clicks."
        sub="Chemistry, roles, and trust — recalculated the moment your roster changes."
      />

      <section className="mx-auto mt-14 max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Panel className="p-6 lg:col-span-1">
            <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
              <Users size={13} /> Team Chemistry Score
            </div>
            <p className="mt-4 font-podium text-4xl text-white">{scores.synergy}%</p>
            <p className="font-inter text-xs text-white/35">Overall synergy</p>
            <div className="mt-6 space-y-4">
              <MetricBar label="Communication" value={scores.communication} />
              <MetricBar label="Aggression Balance" value={scores.aggressionBalance} />
              <MetricBar label="Role Balance" value={scores.roleBalance} />
              <MetricBar label="Trust Score" value={scores.trust} />
            </div>
          </Panel>

          <Panel className="p-6 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h3 className="font-inter text-xs uppercase tracking-widest text-white/50">Roster & Roles</h3>
              <button
                onClick={addPlayer}
                className="border border-white/20 px-3 py-1.5 font-inter text-xs text-white/70 transition-colors hover:border-white hover:text-white"
              >
                + Add Player
              </button>
            </div>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse font-inter text-xs">
                <thead>
                  <tr className="border-b border-white/10 text-left text-white/35">
                    <th className="pb-2 pr-3 font-normal uppercase tracking-widest">Player</th>
                    <th className="pb-2 pr-3 font-normal uppercase tracking-widest">Role</th>
                    <th className="pb-2 pr-3 font-normal uppercase tracking-widest">Strength</th>
                    <th className="pb-2 pr-3 font-normal uppercase tracking-widest">Weakness</th>
                    <th className="pb-2 font-normal uppercase tracking-widest">Suggested</th>
                    <th className="pb-2" />
                  </tr>
                </thead>
                <tbody>
                  {roster.map((p) => (
                    <tr key={p.id} className="border-b border-white/5">
                      <td className="py-2.5 pr-3 text-white/85">{p.name}</td>
                      <td className="py-2.5 pr-3">
                        <select
                          value={p.role}
                          onChange={(e) => updateRole(p.id, e.target.value)}
                          className="border border-white/15 bg-black px-2 py-1 text-white/80 focus:outline-none"
                        >
                          {ROLE_OPTIONS.map((r) => (
                            <option key={r} value={r}>
                              {r}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-2.5 pr-3 text-white/50">{p.strength}</td>
                      <td className="py-2.5 pr-3 text-white/50">{p.weakness}</td>
                      <td className="py-2.5 text-white/60">{p.suggestedRole}</td>
                      <td className="py-2.5 text-right">
                        <button onClick={() => removePlayer(p.id)} className="text-white/30 hover:text-white">
                          ✕
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <Panel className="p-6 lg:col-span-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
                <Calendar size={13} /> Practice Schedule & Weekly Goals
              </div>
              <button
                onClick={regenerateSchedule}
                disabled={regenerating}
                className="flex items-center gap-2 border border-white/20 px-3 py-1.5 font-inter text-xs text-white/70 transition-colors hover:border-white hover:text-white disabled:opacity-50"
              >
                <Shuffle size={12} /> {regenerating ? "Generating..." : "Regenerate"}
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {goals.map((g, i) => (
                <motion.div
                  key={g}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-start gap-2 border border-white/10 px-4 py-3"
                >
                  <Target size={13} className="mt-0.5 shrink-0 text-white/50" />
                  <span className="font-inter text-xs text-white/70">{g}</span>
                </motion.div>
              ))}
            </div>
          </Panel>
        </div>
      </section>
    </div>
  );
}
