import { motion } from "framer-motion";
import { Users, TrendingUp, Brain, FileText, Activity, ChevronRight } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Starfield } from "@/components/Starfield";

const students = [
  { name: "Nova Reyes", topic: "Astrophysics", ci: 2847, trend: "up", engagement: 94 },
  { name: "Kai Tanaka", topic: "Machine Learning", ci: 2691, trend: "up", engagement: 88 },
  { name: "Aria Chen", topic: "History", ci: 2533, trend: "flat", engagement: 79 },
  { name: "Mira Patel", topic: "Biology", ci: 2104, trend: "up", engagement: 82 },
  { name: "Zen Ali", topic: "Philosophy", ci: 1987, trend: "down", engagement: 64 },
];

const heatmap = Array.from({ length: 7 * 12 }, () => Math.random());

const Teacher = () => {
  return (
    <div className="relative min-h-screen">
      <Starfield density={40} />
      <div className="relative z-10">
        <Nav />
        <main className="container py-8">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">Educator View</div>
              <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">
                Classroom <span className="text-nebula">intelligence</span>
              </h1>
            </div>
            <button className="hidden rounded-xl glass px-4 py-2 text-sm font-semibold transition hover:border-primary/40 md:flex items-center gap-2">
              <FileText className="h-4 w-4" /> Weekly report
            </button>
          </div>

          {/* KPIs */}
          <div className="grid gap-4 md:grid-cols-4">
            {[
              { icon: Users, l: "Active students", v: "127", c: "text-primary-glow" },
              { icon: Brain, l: "Questions / week", v: "1,842", c: "text-secondary" },
              { icon: TrendingUp, l: "Avg CI growth", v: "+18%", c: "text-accent" },
              { icon: Activity, l: "Engagement", v: "84%", c: "text-primary-glow" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="rounded-2xl glass-card p-5"
              >
                <s.icon className={`mb-3 h-5 w-5 ${s.c}`} />
                <div className="font-display text-3xl font-bold">{s.v}</div>
                <div className="text-xs text-muted-foreground">{s.l}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {/* Curiosity heatmap */}
            <div className="rounded-3xl glass-card p-6 lg:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">Curiosity heatmap</h3>
                <span className="text-xs text-muted-foreground">Last 12 weeks</span>
              </div>
              <div className="flex gap-2">
                <div className="flex flex-col justify-around py-1 text-[10px] text-muted-foreground">
                  {["Mon", "Wed", "Fri", "Sun"].map((d) => <span key={d}>{d}</span>)}
                </div>
                <div className="grid flex-1 grid-cols-12 gap-1.5">
                  {heatmap.map((v, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.005 }}
                      className="aspect-square rounded"
                      style={{
                        background: `hsl(265 90% ${30 + v * 40}% / ${0.2 + v * 0.8})`,
                        boxShadow: v > 0.7 ? `0 0 8px hsl(265 90% 66% / 0.5)` : undefined,
                      }}
                      title={`${Math.round(v * 100)} questions`}
                    />
                  ))}
                </div>
              </div>
              <div className="mt-4 flex items-center justify-end gap-2 text-[10px] text-muted-foreground">
                Less
                {[0.2, 0.4, 0.6, 0.8, 1].map((o) => (
                  <div key={o} className="h-3 w-3 rounded" style={{ background: `hsl(265 90% 60% / ${o})` }} />
                ))}
                More
              </div>
            </div>

            {/* Trends */}
            <div className="rounded-3xl glass-card p-6">
              <h3 className="mb-4 font-display text-lg font-semibold">Trending topics</h3>
              <div className="space-y-3">
                {[
                  { t: "Black holes", c: 234, p: 95 },
                  { t: "Neural networks", c: 187, p: 76 },
                  { t: "French Revolution", c: 142, p: 58 },
                  { t: "CRISPR", c: 98, p: 40 },
                  { t: "Quantum computing", c: 76, p: 31 },
                ].map((t, i) => (
                  <motion.div key={t.t} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span className="font-medium">{t.t}</span>
                      <span className="text-muted-foreground">{t.c}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${t.p}%` }}
                        transition={{ delay: 0.3 + i * 0.06, duration: 0.6 }}
                        className="h-full bg-nebula"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Student list */}
          <div className="mt-6 rounded-3xl glass-card p-2">
            <div className="px-4 py-3 font-display text-lg font-semibold">Student profiles</div>
            <div className="space-y-1">
              {students.map((s, i) => (
                <motion.div
                  key={s.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group flex items-center gap-4 rounded-2xl p-3 transition hover:bg-muted/40 cursor-pointer"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-nebula text-sm font-bold text-primary-foreground">
                    {s.name[0]}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold">{s.name}</div>
                    <div className="text-xs text-muted-foreground">Focus: {s.topic}</div>
                  </div>
                  <div className="hidden md:block">
                    <div className="h-1.5 w-32 overflow-hidden rounded-full bg-muted">
                      <div className="h-full bg-nebula" style={{ width: `${s.engagement}%` }} />
                    </div>
                    <div className="mt-1 text-[10px] text-muted-foreground">{s.engagement}% engaged</div>
                  </div>
                  <div className="text-right">
                    <div className="font-display text-lg font-bold">{s.ci}</div>
                    <div className="text-[10px] text-muted-foreground">CI Score</div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-foreground" />
                </motion.div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Teacher;
