import { motion } from "framer-motion";
import { Flame, Trophy, Brain, Users, TrendingUp, Sparkles, Award, Target } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Starfield } from "@/components/Starfield";
import { Link } from "react-router-dom";

const badges = [
  { icon: Brain, name: "Deep Thinker", color: "from-primary to-primary-glow" },
  { icon: Users, name: "Collaborator", color: "from-secondary to-primary" },
  { icon: Sparkles, name: "Curious Mind", color: "from-accent to-primary-glow" },
  { icon: Flame, name: "7-Day Streak", color: "from-accent to-secondary" },
];

const recentQuestions = [
  { q: "How do neurons form memories?", path: 8, depth: 76, peers: 12 },
  { q: "Why does time slow near light speed?", path: 12, depth: 92, peers: 24 },
  { q: "What makes a language Turing-complete?", path: 6, depth: 58, peers: 7 },
];

const Dashboard = () => {
  const ciScore = 847;
  const level = "Explorer";
  const nextLevel = 1000;
  const pct = (ciScore / nextLevel) * 100;

  return (
    <div className="relative min-h-screen">
      <Starfield density={50} />
      <div className="relative z-10">
        <Nav />
        <main className="container py-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">Welcome back, Explorer</div>
            <h1 className="mt-1 font-display text-4xl font-bold md:text-5xl">
              Your <span className="text-nebula">curiosity universe</span>
            </h1>
          </motion.div>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* CI Score Hero */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative overflow-hidden rounded-3xl glass-card p-8 lg:col-span-2"
            >
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
              <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">CI Score</div>
                  <div className="font-display text-7xl font-extrabold text-nebula">{ciScore}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm">
                    <span className="rounded-full bg-nebula px-3 py-0.5 text-xs font-semibold text-primary-foreground">
                      {level}
                    </span>
                    <span className="text-muted-foreground">{nextLevel - ciScore} pts to Mastermind</span>
                  </div>
                  <div className="mt-3 h-2 w-64 overflow-hidden rounded-full bg-muted">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className="h-full bg-nebula"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 md:gap-6">
                  {[
                    { icon: Brain, l: "Depth", v: "92%" },
                    { icon: Flame, l: "Streak", v: "7d" },
                    { icon: Users, l: "Peers", v: "43" },
                  ].map((s) => (
                    <div key={s.l} className="text-center">
                      <s.icon className="mx-auto mb-1 h-5 w-5 text-primary-glow" />
                      <div className="font-display text-2xl font-bold">{s.v}</div>
                      <div className="text-xs text-muted-foreground">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Quick action */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-3xl glass-card p-6">
              <Sparkles className="mb-3 h-6 w-6 text-accent" />
              <h3 className="font-display text-lg font-semibold">Spark a new question</h3>
              <p className="mt-1 text-sm text-muted-foreground">AI will map it into a learning path in seconds.</p>
              <Link to="/" className="mt-5 inline-flex w-full items-center justify-center rounded-xl bg-nebula py-3 text-sm font-semibold text-primary-foreground transition hover:scale-[1.02]">
                Ask now
              </Link>
            </motion.div>
          </div>

          {/* Badges row */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">Achievements</h2>
              <Link to="/leaderboard" className="text-xs text-primary-glow hover:underline">View all</Link>
            </div>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {badges.map((b, i) => (
                <motion.div
                  key={b.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl glass-card p-5 text-center"
                >
                  <div className={`mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${b.color} transition group-hover:scale-110`}>
                    <b.icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="text-sm font-semibold">{b.name}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recent questions */}
          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold">Recent curiosities</h2>
                <Link to="/map" className="text-xs text-primary-glow hover:underline">Open map</Link>
              </div>
              <div className="space-y-3">
                {recentQuestions.map((r, i) => (
                  <motion.div
                    key={r.q}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="group flex items-center gap-4 rounded-2xl glass-card p-5 transition hover:border-primary/40"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-nebula/20">
                      <Brain className="h-5 w-5 text-primary-glow" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-medium">{r.q}</div>
                      <div className="mt-1 flex gap-4 text-xs text-muted-foreground">
                        <span>{r.path} subtopics</span>
                        <span>{r.depth}% depth</span>
                        <span>{r.peers} peers</span>
                      </div>
                    </div>
                    <Link to="/map" className="rounded-lg glass px-3 py-1.5 text-xs font-semibold opacity-0 transition group-hover:opacity-100">
                      Explore
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div>
              <h2 className="mb-4 font-display text-xl font-semibold">This week</h2>
              <div className="rounded-2xl glass-card p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Curiosity activity</span>
                  <TrendingUp className="h-4 w-4 text-secondary" />
                </div>
                <div className="flex h-32 items-end justify-between gap-1.5">
                  {[40, 65, 50, 80, 95, 70, 88].map((h, i) => (
                    <motion.div
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.08, duration: 0.6 }}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-primary/40 to-primary-glow"
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
                  {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => <span key={i}>{d}</span>)}
                </div>
              </div>

              <Link to="/focus" className="mt-4 flex items-center gap-3 rounded-2xl glass-card p-5 transition hover:border-secondary/40">
                <Target className="h-6 w-6 text-secondary" />
                <div className="flex-1">
                  <div className="font-semibold">Focus session</div>
                  <div className="text-xs text-muted-foreground">Start a 25-min sprint</div>
                </div>
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
