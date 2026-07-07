// ---------- Onboarding dropdown options ----------

export const gameOptions = [
  "Valorant", "Counter-Strike 2", "League of Legends", "Apex Legends", "Fortnite",
  "Overwatch 2", "Dota 2", "Rocket League", "Call of Duty: Warzone", "Rainbow Six Siege",
];

export const rankOptions = [
  "Bronze", "Silver", "Gold", "Platinum", "Diamond", "Master", "Grandmaster", "Radiant / Challenger",
];

export const roleOptions = [
  "Duelist / Entry", "Controller / Support", "Initiator / Flex", "Sentinel / Anchor", "IGL / Shotcaller",
];

export const regionOptions = ["NA", "EU", "APAC", "SA", "OCE", "MENA"];

// ---------- Platforms (Discover marquee) ----------

export const platforms = [
  "Steam", "Epic Games", "Discord", "Riot Games", "Battle.net", "Xbox", "PlayStation", "Tracker.gg",
];

export const games = [
  "Valorant", "CS2", "League of Legends", "Apex Legends", "Fortnite", "Overwatch 2", "Dota 2", "Rocket League",
];

// ---------- Discover: wide catalog with generated-art styling ----------
// `art` describes a generated gradient poster (no real box-art/copyrighted assets)

export const discoverGames = [
  { id: 1, title: "Valorant", genre: "Tactical Shooter", match: 97, friendsPlaying: 12, art: { from: "#ff4655", to: "#1f1147" }, icon: "Crosshair" },
  { id: 2, title: "Counter-Strike 2", genre: "Tactical Shooter", match: 88, friendsPlaying: 15, art: { from: "#d4af37", to: "#1a1a1a" }, icon: "Target" },
  { id: 3, title: "League of Legends", genre: "MOBA", match: 82, friendsPlaying: 20, art: { from: "#0acbe6", to: "#0a1a3c" }, icon: "Swords" },
  { id: 4, title: "Dota 2", genre: "MOBA", match: 74, friendsPlaying: 9, art: { from: "#b0281f", to: "#1a0a0a" }, icon: "Skull" },
  { id: 5, title: "Apex Legends", genre: "Battle Royale", match: 91, friendsPlaying: 8, art: { from: "#e63946", to: "#1d1d2e" }, icon: "Zap" },
  { id: 6, title: "Fortnite", genre: "Battle Royale", match: 68, friendsPlaying: 22, art: { from: "#7b2ff7", to: "#0f0c29" }, icon: "Rocket" },
  { id: 7, title: "Call of Duty: Warzone", genre: "Battle Royale", match: 79, friendsPlaying: 14, art: { from: "#5a5a5a", to: "#0a0a0a" }, icon: "Crosshair" },
  { id: 8, title: "Overwatch 2", genre: "Hero Shooter", match: 71, friendsPlaying: 11, art: { from: "#f79c1e", to: "#1b1035" }, icon: "Shield" },
  { id: 9, title: "Rainbow Six Siege", genre: "Tactical Shooter", match: 65, friendsPlaying: 6, art: { from: "#3a3a3a", to: "#0d0d0d" }, icon: "Target" },
  { id: 10, title: "Rocket League", genre: "Sports / Arcade", match: 58, friendsPlaying: 10, art: { from: "#1e88e5", to: "#0d1b2a" }, icon: "Zap" },
  { id: 11, title: "Street Fighter 6", genre: "Fighting", match: 62, friendsPlaying: 4, art: { from: "#ff5e00", to: "#1a0a00" }, icon: "Swords" },
  { id: 12, title: "Marvel Rivals", genre: "Hero Shooter", match: 84, friendsPlaying: 17, art: { from: "#7b2ff7", to: "#1a0a3c" }, icon: "Shield" },
];

export const genreFilters = ["All", "Tactical Shooter", "MOBA", "Battle Royale", "Hero Shooter", "Fighting", "Sports / Arcade"];

// ---------- Tournaments ----------

export const tournaments = [
  { id: 1, title: "Valorant Champions Circuit", game: "Valorant", prize: "$250,000", status: "live", startsIn: null as string | null, region: "Global", teams: 16 },
  { id: 2, title: "CS2 Major Qualifiers", game: "Counter-Strike 2", prize: "$180,000", status: "upcoming", startsIn: "2026-07-11T18:00:00", region: "EU / NA", teams: 24 },
  { id: 3, title: "League Rift Rivals", game: "League of Legends", prize: "$120,000", status: "upcoming", startsIn: "2026-07-08T16:30:00", region: "APAC", teams: 12 },
  { id: 4, title: "Apex Legends Global Series", game: "Apex Legends", prize: "$95,000", status: "live", startsIn: null as string | null, region: "Global", teams: 40 },
];

export const wonTournaments = [
  { id: 1, title: "Rift Rivals Invitational", game: "League of Legends", placement: "1st Place", prizeWon: "$18,500", date: "Mar 2026" },
  { id: 2, title: "Ascent Open Qualifier", game: "Valorant", placement: "2nd Place", prizeWon: "$6,000", date: "Jan 2026" },
  { id: 3, title: "Winter Clash Cup", game: "Counter-Strike 2", placement: "1st Place", prizeWon: "$12,000", date: "Dec 2025" },
];

export const legacyTimeline = [
  { year: "2024", title: "Joined the Circuit", desc: "Registered first ranked account and entered amateur brackets." },
  { year: "2025", title: "Broke into Diamond", desc: "Climbed from Gold to Diamond across two competitive seasons." },
  { year: "2025", title: "First Tournament Win", desc: "Won the Winter Clash Cup with a 3-0 grand final sweep." },
  { year: "2026", title: "Radiant Placement", desc: "Reached the top 0.4% global rank on the primary account." },
];

// ---------- Achievements ----------

export const achievements = [
  { id: 1, title: "First Blood", desc: "Won your first ranked match on the platform", xp: 100, unlocked: true },
  { id: 2, title: "Squad Architect", desc: "Formed a 5-stack through the teammate finder", xp: 250, unlocked: true },
  { id: 3, title: "Tactician", desc: "Used the AI strategy generator before 10 matches", xp: 300, unlocked: true },
  { id: 4, title: "Bracket Runner", desc: "Entered your first tournament", xp: 400, unlocked: false },
  { id: 5, title: "Iron Sharpens Iron", desc: "Played 50 matches with tracked teammates", xp: 500, unlocked: false },
  { id: 6, title: "Circuit Breaker", desc: "Reached top 500 on the global leaderboard", xp: 1000, unlocked: false },
];

// ---------- Live match feed ----------

export const liveMatches = [
  { id: 1, players: "Vexen vs Ashcloud", game: "Valorant", map: "Ascent", score: "8 - 6" },
  { id: 2, players: "Team Noctura", game: "CS2", map: "Mirage", score: "12 - 9" },
  { id: 3, players: "Ryuune Duo Queue", game: "League", map: "Summoner's Rift", score: "22 min" },
];

// ---------- Live teammates (Strategies page) ----------

export const teammates = [
  { id: 1, name: "Ashcloud", status: "in-game", game: "Valorant", note: "Ascent · Round 14" },
  { id: 2, name: "Noctura", status: "online", game: "CS2", note: "In lobby" },
  { id: 3, name: "Ryuune", status: "online", game: "League of Legends", note: "Champ select" },
  { id: 4, name: "Vale", status: "offline", game: "Apex Legends", note: "Last seen 2h ago" },
];

// ---------- Per-game strategy tips (Strategies page) ----------

export const gameStrategies: Record<string, { title: string; tip: string }[]> = {
  Valorant: [
    { title: "Site defaults", tip: "Hold Heaven on Ascent A-site for the first 15s, then rotate on info." },
    { title: "Economy", tip: "Force-buys down 0-2 lose 18% more often — eco instead and reset." },
    { title: "Retakes", tip: "Pre-fire common cubbies at head level before peeking wide." },
  ],
  "Counter-Strike 2": [
    { title: "Mirage mid control", tip: "Smoke mid-window on pistol rounds to deny early picks." },
    { title: "Anti-eco", tip: "Stack the bombsite closest to their spawn against eco rushes." },
    { title: "Utility timing", tip: "Delay flashes by half a second to catch late peekers." },
  ],
  "League of Legends": [
    { title: "Lane priority", tip: "Push mid before recall to threaten a roam onto your jungler's side." },
    { title: "Objective control", tip: "Ward river 90s before dragon spawns to secure vision control." },
    { title: "Itemization", tip: "Build a defensive item earlier if you're down two kills in lane." },
  ],
  "Apex Legends": [
    { title: "Rotations", tip: "Rotate early on third-circle to avoid getting caught between two zones." },
    { title: "Loadout", tip: "Prioritize a long-range weapon once you reach top-10 squads." },
    { title: "Third-partying", tip: "Let two squads fight it out before pushing — track their utility usage." },
  ],
};

// ---------- Settings ----------

export const settingsGroups = [
  { title: "Account", rows: ["Display name", "Email address", "Connected platforms", "Password"] },
  { title: "Preferences", rows: ["Voice match visibility", "AI suggestion frequency", "Region", "Language"] },
  { title: "Notifications", rows: ["Tournament alerts", "Teammate invites", "Weekly reports"] },
];

// ---------- AI Coach / Player DNA (Dashboard) ----------

export const playerDNA = [
  { key: "aim", label: "Aim", value: 78 },
  { key: "gameSense", label: "Game Sense", value: 85 },
  { key: "leadership", label: "Leadership", value: 64 },
  { key: "aggression", label: "Aggression", value: 71 },
  { key: "communication", label: "Communication", value: 90 },
  { key: "clutch", label: "Clutch", value: 58 },
  { key: "positioning", label: "Positioning", value: 66 },
  { key: "mental", label: "Mental Stability", value: 73 },
];

export const coachSkills = [
  { label: "Crosshair Placement", value: 72 },
  { label: "Economy", value: 61 },
  { label: "Communication", value: 90 },
];

export const coachInsights = {
  strongest: "Communication",
  weakest: "Economy",
  biggestMistake:
    "Over-buying on force rounds down 0-2 — you're losing the follow-up eco 3 rounds later almost every time.",
  recommendation:
    "Switch to a full eco when down two rounds and no trade kill on entry. Save the reset for round parity instead.",
  estimatedImprovement: 8,
};

export const rankPredictor = {
  currentRank: "Diamond II",
  targetRank: "Immortal I",
  daysRemaining: 24,
  progress: 62,
  recentImprovement: "+14% this week",
};

export const missionPool = [
  { id: "m1", type: "Practice", text: "Practice Aim for 20 mins", xp: 50 },
  { id: "m2", type: "Ranked", text: "Win 2 Ranked Games", xp: 120 },
  { id: "m3", type: "Team", text: "Run 1 team scrim block", xp: 90 },
  { id: "m4", type: "Practice", text: "Watch 1 Strategy Tip", xp: 30 },
  { id: "m5", type: "Ranked", text: "Hit a 1.2+ K/D in a ranked match", xp: 100 },
  { id: "m6", type: "Team", text: "Call 3 mid-round rotations on comms", xp: 60 },
  { id: "m7", type: "Practice", text: "Review 1 replay for positioning errors", xp: 70 },
  { id: "m8", type: "Ranked", text: "Close out a round from an eco buy", xp: 80 },
];

// ---------- Profile ----------

export const profileStats = [
  { label: "Matches played", value: 842, suffix: "" },
  { label: "Win rate", value: 64, suffix: "%" },
  { label: "Current rank", value: null, display: "Radiant" },
  { label: "Hours logged", value: 1204, suffix: "" },
];

// ---------- Discover: AI Tournament Recommendations + community ----------

export const aiTournamentRecs = [
  { id: 1, title: "Ascendant Cup — Valorant", prize: "$12,000", matchPct: 94, winChance: 61, difficulty: "Balanced", region: "APAC", ping: "24ms · Excellent", reason: "Your Duelist win rate on Ascent/Bind maps this tournament rotates is 18% above your average." },
  { id: 2, title: "Mirage Masters — CS2", prize: "$8,500", matchPct: 87, winChance: 48, difficulty: "Hard", region: "EU", ping: "61ms · Fair", reason: "Strong entry stats, but the region's ping will blunt your reaction-time edge slightly." },
  { id: 3, title: "Rift Open Qualifier — LoL", prize: "$5,000", matchPct: 76, winChance: 55, difficulty: "Easy", region: "NA", ping: "18ms · Excellent", reason: "Your lane-priority stats match this bracket's average skill ceiling well." },
];

export const trendingTeams = [
  { id: 1, name: "Team Noctura", game: "CS2", winStreak: 6, region: "EU" },
  { id: 2, name: "Ryuune Esports", game: "League of Legends", winStreak: 4, region: "APAC" },
  { id: 3, name: "Vale Collective", game: "Apex Legends", winStreak: 3, region: "NA" },
];

export const emergingPlayers = [
  { id: 1, name: "kyo_zero", game: "Valorant", growth: "+22% rank climb", region: "APAC" },
  { id: 2, name: "mirelle", game: "CS2", growth: "+15% K/D this month", region: "EU" },
  { id: 3, name: "Fennrick", game: "League of Legends", growth: "+3 tiers in 40 days", region: "NA" },
];

export const popularCoaches = [
  { id: 1, name: "Coach Halden", specialty: "Tactical Shooters", rating: 4.9, students: 312 },
  { id: 2, name: "Coach Ibarra", specialty: "MOBA Macro", rating: 4.8, students: 208 },
  { id: 3, name: "Coach Quill", specialty: "Mental Performance", rating: 4.95, students: 156 },
];

// ---------- Strategies: AI Win Probability + Playbook ----------

export const winProbMaps = ["Ascent", "Bind", "Haven", "Mirage", "Summoner's Rift"];
export const winProbComps = ["Balanced", "Aggro-heavy", "Control-heavy", "Eco-focused"];
export const winProbEconomy = ["Full Buy", "Force Buy", "Eco Round", "Bonus Round"];

export const playbookTemplates: Record<string, { early: string; mid: string; late: string; entry: string; defense: string; retake: string; eco: string }> = {
  Ascent: {
    early: "Default split — 2 Mid, 2 A, 1 B. Deny early info before committing utility.",
    mid: "Trade mid control for map info; rotate off confirmed picks rather than sound alone.",
    late: "Play for picks with utility saved; force the 1v1 in your favor near site.",
    entry: "Flash over Market into A-site, follow the flash tight to close space fast.",
    defense: "Anchor 1 on B short, stack rotations toward A on read.",
    retake: "Clear Heaven first, trade through the choke rather than peeking wide.",
    eco: "Stack the site closest to spawn, save utility for the next full buy.",
  },
  Mirage: {
    early: "Contest mid with smoke on window, keep a flex rotator for late info.",
    mid: "Take mid control before 40s to threaten both sites with one rotation.",
    late: "Play off delayed utility — hold last pick angles instead of pushing timing.",
    entry: "Molotov jungle before executing A, entry through palace with trade support.",
    defense: "Two on B apps, one on connector, flex from mid on info.",
    retake: "Smoke default plant spot before pushing in, trade through choke points.",
    eco: "Anti-eco stack near the bombsite most likely to be rushed.",
  },
};

export const defaultPlaybookKey = "Ascent";

export const replayMistakePool = [
  { round: 4, mistake: "Peeked wide angle without trade support", betterOption: "Hold tight angle, wait for teammate rotation", winDelta: "+9%" },
  { round: 7, mistake: "Force-bought down 0-2 economy", betterOption: "Full eco reset, save for round parity", winDelta: "+13%" },
  { round: 11, mistake: "Rotated late off sound cue only", betterOption: "Rotate on confirmed utility usage, not footsteps", winDelta: "+6%" },
  { round: 14, mistake: "Overextended post-plant without info", betterOption: "Play delayed default, force them to search", winDelta: "+11%" },
];

// ---------- Team Lab ----------

export const teamLabRoster = [
  { id: 1, name: "Vexen", role: "Duelist", strength: "Entry fragging", weakness: "Passive on retakes", suggestedRole: "Duelist" },
  { id: 2, name: "Ashcloud", role: "Controller", strength: "Smoke timing", weakness: "Low aggression", suggestedRole: "Controller" },
  { id: 3, name: "Noctura", role: "Sentinel", strength: "Anchoring sites", weakness: "Slow rotations", suggestedRole: "Sentinel" },
  { id: 4, name: "Ryuune", role: "Initiator", strength: "Utility usage", weakness: "Inconsistent comms", suggestedRole: "IGL / Shotcaller" },
  { id: 5, name: "Vale", role: "Flex", strength: "Adaptability", weakness: "Clutch conversion", suggestedRole: "Initiator" },
];

// ---------- Replay Lab ----------

export const replayHeatmapCells = Array.from({ length: 48 }).map(() => Math.random());

export const replayTimeline = [
  { time: "0:42", event: "Entry duel lost — off-angle peek", tag: "Positioning" },
  { time: "2:10", event: "Crosshair drifted off head level pre-fight", tag: "Aim" },
  { time: "3:55", event: "Rotated 4s late to B site", tag: "Timing" },
  { time: "5:20", event: "Force-bought with 1,200 credits", tag: "Economy" },
];

// ---------- Career ----------

export const careerSummary = {
  currentRank: "Diamond II",
  peakRank: "Immortal I",
  xp: 48200,
  level: 34,
  careerEarnings: "$36,500",
  favoriteGames: ["Valorant", "CS2"],
  bestAgent: "Jett",
  bestWeapon: "Vandal",
  recentForm: "W W L W W",
  weeklyGrowth: "+4.2%",
  monthlyGrowth: "+16%",
};

export const careerAdviceByGoal: Record<string, string> = {
  Radiant: "Focus fully on aim consistency drills for 15 mins daily and cut force-buy frequency below 20% — your macro decision-making is already Radiant-level, your economy discipline isn't.",
  Immortal: "Tighten crosshair placement and rotate off utility not sound. You're 6-8% away — mechanical fixes alone will close most of that gap.",
  "Top 500": "Play fewer, higher-focus ranked sessions. Your win rate drops 11% after your 4th match in a session — stop earlier.",
};

// ---------- AI Scout ----------

export const scoutPlayers = [
  { id: 1, name: "kyo_zero", game: "Valorant", rank: "Immortal 2", kd: 1.34, role: "Duelist", region: "APAC", age: 19, aggression: 82, leadership: 54, communication: 61, consistency: 70, potential: 91 },
  { id: 2, name: "mirelle", game: "Counter-Strike 2", rank: "Global Elite", kd: 1.21, role: "AWPer", region: "EU", age: 21, aggression: 65, leadership: 70, communication: 75, consistency: 84, potential: 88 },
  { id: 3, name: "Fennrick", game: "League of Legends", rank: "Grandmaster", kd: 4.2, role: "Mid", region: "NA", age: 18, aggression: 74, leadership: 60, communication: 55, consistency: 66, potential: 85 },
  { id: 4, name: "Solvane", game: "Valorant", rank: "Radiant", kd: 1.52, role: "Sentinel", region: "NA", age: 22, aggression: 48, leadership: 88, communication: 90, consistency: 92, potential: 95 },
  { id: 5, name: "Threnn", game: "Apex Legends", rank: "Predator", kd: 2.8, role: "Fragger", region: "OCE", age: 20, aggression: 90, leadership: 45, communication: 58, consistency: 62, potential: 80 },
  { id: 6, name: "Ilyna", game: "Counter-Strike 2", rank: "Supreme", kd: 1.05, role: "IGL", region: "EU", age: 24, aggression: 40, leadership: 95, communication: 93, consistency: 88, potential: 82 },
];

// ---------- Highlights ----------

export const highlightClips = [
  { id: 1, title: "Ace on Ascent", tag: "Best Clutches", duration: "0:38" },
  { id: 2, title: "1v3 Retake B-site", tag: "Best Clutches", duration: "0:52" },
  { id: 3, title: "Wallbang triple kill", tag: "Best Kills", duration: "0:21" },
  { id: 4, title: "Pistol round dropshot", tag: "Best Kills", duration: "0:15" },
  { id: 5, title: "Whiffed defuse — team laughs", tag: "Funny Moments", duration: "0:44" },
  { id: 6, title: "Eco round 5-man wipe", tag: "Most Valuable Round", duration: "1:02" },
];

// ---------- Leaderboard ----------

export const leaderboardFriends = [
  { rank: 1, name: "Solvane", score: 4820 },
  { rank: 2, name: "Vexen", score: 4510 },
  { rank: 3, name: "Ashcloud", score: 4290 },
  { rank: 4, name: "Noctura", score: 3980 },
  { rank: 5, name: "Ryuune", score: 3820 },
];

export const leaderboardGlobal = [
  { rank: 1, name: "Ilyna", score: 9840 },
  { rank: 2, name: "Threnn", score: 9510 },
  { rank: 3, name: "kyo_zero", score: 9280 },
  { rank: 4, name: "mirelle", score: 8990 },
  { rank: 5, name: "Fennrick", score: 8720 },
];
