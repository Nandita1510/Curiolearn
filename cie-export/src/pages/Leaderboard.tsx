import { motion } from "framer-motion";
import { Trophy, Crown, Flame, TrendingUp } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Starfield } from "@/components/Starfield";

const board = [
  { rank: 1, name: "Nova Reyes", score: 2847, streak: 42, level: "Mastermind", change: 0 },
  { rank: 2, name: "Kai Tanaka", score: 2691, streak: 31, level: "Mastermind", change: 1 },
  { rank: 3, name: "Aria Chen", score: 2533, streak: 28, level: "Explorer", change: -1 },
  { rank: 4, name: "Mira Patel", score: 2104, streak: 19, level: "Explorer", change: 2 },
  { rank: 5, name: "Zen Ali", score: 1987, streak: 22, level: "Explorer", change: 0 },
  { rank: 6, name: "Theo Rivers", score: 1742, streak: 14, level: "Explorer", change: 1 },
  { rank: 7, name: "You", score: 847, streak: 7, level: "Explorer", change: 3, you: true },
  { rank: 8, name: "Ravi Kumar", score: 712, streak: 5, level: "Beginner", change: -2 },
];

const Leaderboard = () => {
  const top3 = board.slice(0, 3);

  return (
    <div className="relative min-h-screen">
      <Starfield density={50} />
      <div className="relative z-10">
        <Nav />
        <main className="container py-8">
          <div className="mb-10 text-center">
            <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">Weekly Rankings</div>
            <h1 className="mt-1 font-display text-4xl font-bold md:text-5xl">
              The <span className="text-nebula">Constellation</span>
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">CI Score · Resets every Sunday</p>
          </div>

          {/* Podium */}
          <div className="mx-auto mb-10 grid max-w-3xl grid-cols-3 items-end gap-4">
            {[top3[1], top3[0], top3[2]].map((p, idx) => {
              const isFirst = p.rank === 1;
              const heights = isFirst ? "h-44" : p.rank === 2 ? "h-36" : "h-32";
              const colors = isFirst ? "from-accent to-primary-glow" : p.rank === 2 ? "from-primary to-secondary" : "from-secondary to-primary";
              return (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.15 }}
                  className="flex flex-col items-center"
                >
                  <div className="relative mb-3">
                    {isFirst && <Crown className="absolute -top-7 left-1/2 h-6 w-6 -translate-x-1/2 text-accent" />}
                    <div className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br ${colors} text-xl font-bold text-primary-foreground ${isFirst ? "h-20 w-20 text-2xl" : ""}`}>
                      {p.name[0]}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-xs text-muted-foreground">{p.score} CI</div>
                  </div>
                  <div className={`mt-3 w-full rounded-t-2xl glass-card ${heights} flex items-start justify-center pt-3`}>
                    <div className="font-display text-3xl font-extrabold text-nebula">{p.rank}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Full board */}
          <div className="mx-auto max-w-3xl rounded-3xl glass-card p-2">
            {board.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.04 }}
                className={`flex items-center gap-4 rounded-2xl p-4 transition ${
                  p.you ? "bg-nebula/15 ring-1 ring-primary-glow/40" : "hover:bg-muted/40"
                }`}
              >
                <div className={`w-8 text-center font-display text-lg font-bold ${p.rank <= 3 ? "text-nebula" : "text-muted-foreground"}`}>
                  {p.rank}
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-nebula text-sm font-bold text-primary-foreground">
                  {p.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{p.name}{p.you && <span className="ml-2 text-xs text-primary-glow">· you</span>}</div>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{p.level}</span>
                    <span className="flex items-center gap-1"><Flame className="h-3 w-3 text-accent" /> {p.streak}d</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-display text-lg font-bold tabular-nums">{p.score}</div>
                  <div className={`flex items-center justify-end gap-0.5 text-[10px] ${p.change > 0 ? "text-secondary" : p.change < 0 ? "text-destructive" : "text-muted-foreground"}`}>
                    {p.change !== 0 && <TrendingUp className={`h-3 w-3 ${p.change < 0 ? "rotate-180" : ""}`} />}
                    {p.change === 0 ? "—" : `${p.change > 0 ? "+" : ""}${p.change}`}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mx-auto mt-6 max-w-3xl rounded-3xl glass-card p-6 text-center">
            <Trophy className="mx-auto mb-2 h-6 w-6 text-accent" />
            <div className="text-sm text-muted-foreground">Weekly prize · <span className="font-semibold text-foreground">Galactic Pioneer</span> badge for top 3</div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Leaderboard;
