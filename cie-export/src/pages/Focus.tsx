import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Play, Pause, RotateCcw, Users, Coffee } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Starfield } from "@/components/Starfield";

const FOCUS = 25 * 60;
const BREAK = 5 * 60;

const Focus = () => {
  const [seconds, setSeconds] = useState(FOCUS);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState<"focus" | "break">("focus");

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          const next = mode === "focus" ? "break" : "focus";
          setMode(next);
          return next === "focus" ? FOCUS : BREAK;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, mode]);

  const total = mode === "focus" ? FOCUS : BREAK;
  const pct = ((total - seconds) / total) * 100;
  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");

  const peers = [
    { n: "Aria", task: "Reading: General Relativity" },
    { n: "Kai", task: "Coding: Python notebook" },
    { n: "Mira", task: "Watching: 3Blue1Brown" },
    { n: "Zen", task: "Notes: Schwarzschild" },
  ];

  return (
    <div className="relative min-h-screen">
      <Starfield density={40} />
      <div className="relative z-10">
        <Nav />
        <main className="container py-8">
          <div className="mb-8 text-center">
            <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">Focus Mode</div>
            <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">
              Deep work, <span className="text-nebula">together</span>
            </h1>
          </div>

          <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
            {/* Timer */}
            <div className="relative flex min-h-[500px] items-center justify-center overflow-hidden rounded-3xl glass-card p-8">
              <div className="absolute inset-0 bg-nebula opacity-5" />
              <div className="relative flex flex-col items-center">
                {/* Mode toggle */}
                <div className="mb-8 flex rounded-full glass p-1">
                  {(["focus", "break"] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => { setMode(m); setSeconds(m === "focus" ? FOCUS : BREAK); setRunning(false); }}
                      className={`flex items-center gap-1.5 rounded-full px-5 py-1.5 text-xs font-semibold capitalize transition ${
                        mode === m ? "bg-nebula text-primary-foreground" : "text-muted-foreground"
                      }`}
                    >
                      {m === "focus" ? "🎯" : <Coffee className="h-3 w-3" />} {m}
                    </button>
                  ))}
                </div>

                {/* Circular progress */}
                <div className="relative h-72 w-72">
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="hsl(var(--muted))" strokeWidth="2" />
                    <motion.circle
                      cx="50" cy="50" r="46" fill="none"
                      stroke="url(#timerGrad)"
                      strokeWidth="3" strokeLinecap="round"
                      strokeDasharray={`${2 * Math.PI * 46}`}
                      animate={{ strokeDashoffset: 2 * Math.PI * 46 * (1 - pct / 100) }}
                      transition={{ duration: 0.5 }}
                    />
                    <defs>
                      <linearGradient id="timerGrad">
                        <stop offset="0%" stopColor="hsl(var(--primary))" />
                        <stop offset="100%" stopColor="hsl(var(--accent))" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <div className="font-display text-7xl font-extrabold tabular-nums text-nebula">
                      {mm}:{ss}
                    </div>
                    <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">
                      {mode === "focus" ? "Stay deep" : "Recharge"}
                    </div>
                  </div>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <button
                    onClick={() => { setSeconds(mode === "focus" ? FOCUS : BREAK); setRunning(false); }}
                    className="rounded-full glass p-4 transition hover:scale-105"
                  >
                    <RotateCcw className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setRunning(!running)}
                    className="rounded-full bg-nebula p-6 text-primary-foreground shadow-[var(--shadow-nebula)] transition hover:scale-105"
                  >
                    {running ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 translate-x-0.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Live participants */}
            <aside className="rounded-3xl glass-card p-6">
              <div className="mb-4 flex items-center gap-2">
                <Users className="h-4 w-4 text-secondary" />
                <h3 className="font-display text-lg font-semibold">In session</h3>
                <span className="ml-auto text-xs text-muted-foreground">{peers.length} live</span>
              </div>
              <div className="space-y-3">
                {peers.map((p, i) => (
                  <motion.div
                    key={p.n}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-3 rounded-xl glass p-3"
                  >
                    <div className="relative">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-nebula text-xs font-bold text-primary-foreground">
                        {p.n[0]}
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 animate-pulse rounded-full border-2 border-card bg-secondary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold">{p.n}</div>
                      <div className="truncate text-[11px] text-muted-foreground">{p.task}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 rounded-2xl bg-nebula/10 p-4 text-center">
                <div className="text-xs text-muted-foreground">Today's focused time</div>
                <div className="mt-1 font-display text-2xl font-bold text-nebula">2h 15m</div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Focus;
