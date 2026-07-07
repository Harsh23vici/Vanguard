import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, ArrowUpDown } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import { scoutPlayers } from "../lib/mockData";

const REGIONS = ["All", "NA", "EU", "APAC", "OCE"];
type SortKey = "potential" | "kd" | "consistency" | "age";

export default function AIScout() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("All");
  const [sortKey, setSortKey] = useState<SortKey>("potential");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = scoutPlayers.filter((p) => {
      const matchesQuery = !q || p.name.toLowerCase().includes(q) || p.game.toLowerCase().includes(q) || p.role.toLowerCase().includes(q);
      const matchesRegion = region === "All" || p.region === region;
      return matchesQuery && matchesRegion;
    });
    return [...filtered].sort((a, b) => {
      const diff = a[sortKey] - b[sortKey];
      return sortDir === "asc" ? diff : -diff;
    });
  }, [query, region, sortKey, sortDir]);

  const toggleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("desc");
    }
  };

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="New · AI Scout"
        title="Find the next"
        accent="signing."
        sub="Search and filter prospects the way scouting departments actually work."
      />

      <section className="mx-auto mt-14 max-w-7xl px-6">
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <Panel className="flex flex-1 min-w-[220px] items-center gap-3 px-4 py-3">
            <Search size={16} className="text-white/40" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, game, or role..."
              className="w-full bg-transparent font-inter text-sm text-white placeholder:text-white/30 focus:outline-none"
            />
          </Panel>
          <div className="flex flex-wrap gap-2">
            {REGIONS.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`border px-4 py-1.5 font-inter text-xs uppercase tracking-widest transition-colors ${
                  region === r ? "border-white bg-white text-black" : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <Panel className="overflow-x-auto p-4">
          <table className="w-full min-w-[760px] border-collapse font-inter text-xs">
            <thead>
              <tr className="border-b border-white/10 text-left text-white/35">
                <th className="px-3 py-2 font-normal uppercase tracking-widest">Player</th>
                <th className="px-3 py-2 font-normal uppercase tracking-widest">Game</th>
                <th className="px-3 py-2 font-normal uppercase tracking-widest">Rank</th>
                <th className="px-3 py-2 font-normal uppercase tracking-widest">Role</th>
                <th className="px-3 py-2 font-normal uppercase tracking-widest">Region</th>
                {(["kd", "age", "consistency", "potential"] as SortKey[]).map((key) => (
                  <th key={key} className="px-3 py-2">
                    <button
                      onClick={() => toggleSort(key)}
                      className="flex items-center gap-1 font-inter text-[11px] uppercase tracking-widest text-white/35 hover:text-white"
                    >
                      {key === "kd" ? "K/D" : key} <ArrowUpDown size={10} />
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {results.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="border-b border-white/5 hover:bg-white/[0.03]"
                >
                  <td className="px-3 py-3 text-white/85">{p.name}</td>
                  <td className="px-3 py-3 text-white/50">{p.game}</td>
                  <td className="px-3 py-3 text-white/50">{p.rank}</td>
                  <td className="px-3 py-3 text-white/50">{p.role}</td>
                  <td className="px-3 py-3 text-white/50">{p.region}</td>
                  <td className="px-3 py-3 text-white/70">{p.kd.toFixed(2)}</td>
                  <td className="px-3 py-3 text-white/70">{p.age}</td>
                  <td className="px-3 py-3 text-white/70">{p.consistency}%</td>
                  <td className="px-3 py-3 font-medium text-white">{p.potential}%</td>
                </motion.tr>
              ))}
              {results.length === 0 && (
                <tr>
                  <td colSpan={9} className="px-3 py-8 text-center text-white/30">
                    No prospects match those filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Panel>
      </section>
    </div>
  );
}
