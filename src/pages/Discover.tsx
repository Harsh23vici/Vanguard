import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Users, Sparkles, SearchX, Crosshair, Target, Swords, Skull, Zap, Rocket, Shield } from "lucide-react";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import { discoverGames, genreFilters, platforms, games, aiTournamentRecs, trendingTeams, emergingPlayers, popularCoaches } from "../lib/mockData";
import { Flame, TrendingUp, GraduationCap } from "lucide-react";

const ICONS: Record<string, React.ComponentType<{ size?: string | number; className?: string }>> = {
  Crosshair, Target, Swords, Skull, Zap, Rocket, Shield,
};

const marquee = [...platforms, ...games];

function GamePoster({ game }: { game: (typeof discoverGames)[number] }) {
  const Icon = ICONS[game.icon] ?? Zap;
  return (
    <div
      className="relative flex aspect-video w-full items-center justify-center overflow-hidden border border-white/10"
      style={{ background: `linear-gradient(155deg, ${game.art.from}22, ${game.art.to})` }}
    >
      <div
        className="absolute inset-0 opacity-70"
        style={{ background: `radial-gradient(circle at 30% 20%, ${game.art.from}55, transparent 60%)` }}
      />
      <Icon size={34} className="relative text-white/70" />
      <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  );
}

export default function Discover() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return discoverGames.filter((g) => {
      const matchesGenre = genre === "All" || g.genre === genre;
      const matchesQuery = !q || g.title.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q);
      return matchesGenre && matchesQuery;
    });
  }, [query, genre]);

  return (
    <div className="pt-32 pb-32">
      <PageHeader
        eyebrow="Discovery Engine"
        title="Discover your"
        accent="next arena."
        sub="Matched against your play style, not the trending tab."
      />

      <section className="mx-auto mt-14 max-w-7xl px-6">
        <Panel className="mx-auto mb-6 flex max-w-2xl items-center gap-3 px-6 py-4">
          <Search size={18} className="text-white/40" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Try 'shooter' or 'moba'..."
            className="w-full bg-transparent font-inter text-sm text-white placeholder:text-white/30 focus:outline-none"
          />
          <Sparkles size={16} className="text-white/60" />
        </Panel>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {genreFilters.map((g) => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className={`border px-4 py-1.5 font-inter text-xs uppercase tracking-widest transition-colors ${
                genre === g ? "border-white bg-white text-black" : "border-white/15 text-white/50 hover:border-white/40 hover:text-white"
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3 py-20 text-center"
            >
              <SearchX size={28} className="text-white/25" />
              <p className="font-inter text-sm text-white/40">
                No matches — try a different genre or search term.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={genre + query}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4"
            >
              {filtered.map((g, i) => (
                <motion.div
                  key={g.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                >
                  <Panel className="p-0">
                    <GamePoster game={g} />
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <h3 className="font-inter font-medium text-white">{g.title}</h3>
                        <span className="font-inter text-xs text-white/60">{g.match}%</span>
                      </div>
                      <p className="mt-1 font-inter text-xs text-white/40">{g.genre}</p>
                      <div className="mt-4 flex items-center gap-1.5 font-inter text-xs text-white/35">
                        <Users size={12} /> {g.friendsPlaying} friends playing
                      </div>
                    </div>
                  </Panel>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* AI Tournament Recommendations */}
      <section className="mx-auto mt-24 max-w-7xl px-6">
        <div className="mb-8 flex items-center gap-2">
          <span className="h-1.5 w-1.5 bg-white" />
          <span className="font-inter text-xs uppercase tracking-[0.3em] text-white/50">AI Matchmaking</span>
        </div>
        <h2 className="font-podium text-3xl uppercase text-white md:text-4xl">
          Tournaments <span className="text-white/35">picked for you.</span>
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {aiTournamentRecs.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Panel className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="font-inter text-sm font-medium text-white">{t.title}</h3>
                  <span className="font-inter text-xs text-white">{t.matchPct}% match</span>
                </div>
                <p className="mt-3 font-inter text-xs leading-relaxed text-white/50">{t.reason}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 font-inter text-xs">
                  <div>
                    <p className="text-white/35">Prize Pool</p>
                    <p className="mt-0.5 text-white">{t.prize}</p>
                  </div>
                  <div>
                    <p className="text-white/35">Win Chance</p>
                    <p className="mt-0.5 text-white">{t.winChance}%</p>
                  </div>
                  <div>
                    <p className="text-white/35">Difficulty</p>
                    <p className="mt-0.5 text-white">{t.difficulty}</p>
                  </div>
                  <div>
                    <p className="text-white/35">Region · Ping</p>
                    <p className="mt-0.5 text-white">
                      {t.region} · {t.ping}
                    </p>
                  </div>
                </div>
              </Panel>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Panel className="p-6">
            <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
              <Flame size={13} /> Trending Teams
            </div>
            <div className="mt-4 space-y-3">
              {trendingTeams.map((t) => (
                <div key={t.id} className="flex items-center justify-between font-inter text-xs">
                  <div>
                    <p className="text-white/85">{t.name}</p>
                    <p className="mt-0.5 text-white/35">{t.game} · {t.region}</p>
                  </div>
                  <span className="text-white">{t.winStreak}-game streak</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-6">
            <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
              <TrendingUp size={13} /> Emerging Players
            </div>
            <div className="mt-4 space-y-3">
              {emergingPlayers.map((p) => (
                <div key={p.id} className="flex items-center justify-between font-inter text-xs">
                  <div>
                    <p className="text-white/85">{p.name}</p>
                    <p className="mt-0.5 text-white/35">{p.game} · {p.region}</p>
                  </div>
                  <span className="text-white">{p.growth}</span>
                </div>
              ))}
            </div>
          </Panel>

          <Panel className="p-6">
            <div className="flex items-center gap-2 font-inter text-xs uppercase tracking-widest text-white/50">
              <GraduationCap size={13} /> Popular Coaches
            </div>
            <div className="mt-4 space-y-3">
              {popularCoaches.map((c) => (
                <div key={c.id} className="flex items-center justify-between font-inter text-xs">
                  <div>
                    <p className="text-white/85">{c.name}</p>
                    <p className="mt-0.5 text-white/35">{c.specialty}</p>
                  </div>
                  <span className="text-white">★ {c.rating} · {c.students}</span>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </section>

      <section className="relative mt-24 py-14">
        <p className="mb-8 text-center font-inter text-xs uppercase tracking-[0.3em] text-white/30">
          Syncs with the tools you already use
        </p>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />
          <div className="animate-marquee flex w-max gap-16">
            {[...marquee, ...marquee].map((name, i) => (
              <span
                key={i}
                className="whitespace-nowrap font-podium text-xl uppercase tracking-tight text-white/25 transition-colors hover:text-white/60"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
