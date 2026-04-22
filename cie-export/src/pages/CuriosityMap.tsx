import { motion } from "framer-motion";
import { useState } from "react";
import { Sparkles, ArrowLeft, Lock, CheckCircle2 } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Starfield } from "@/components/Starfield";
import { Link } from "react-router-dom";

type Node = { id: string; label: string; x: number; y: number; status: "done" | "active" | "locked"; level: number };

const initialQ = "Why do black holes warp time?";

const nodes: Node[] = [
  { id: "core", label: initialQ, x: 50, y: 50, status: "active", level: 0 },
  { id: "n1", label: "General Relativity", x: 22, y: 25, status: "done", level: 1 },
  { id: "n2", label: "Spacetime Curvature", x: 78, y: 22, status: "done", level: 1 },
  { id: "n3", label: "Event Horizons", x: 18, y: 75, status: "active", level: 1 },
  { id: "n4", label: "Time Dilation", x: 82, y: 78, status: "active", level: 1 },
  { id: "n5", label: "Schwarzschild Radius", x: 8, y: 50, status: "locked", level: 2 },
  { id: "n6", label: "Hawking Radiation", x: 92, y: 50, status: "locked", level: 2 },
];

const edges = [
  ["core", "n1"], ["core", "n2"], ["core", "n3"], ["core", "n4"],
  ["n1", "n5"], ["n2", "n6"], ["n3", "n5"], ["n4", "n6"],
];

const CuriosityMap = () => {
  const [selected, setSelected] = useState<Node>(nodes[0]);
  const find = (id: string) => nodes.find((n) => n.id === id)!;

  const colorFor = (s: Node["status"]) =>
    s === "done" ? "hsl(var(--secondary))" : s === "active" ? "hsl(var(--primary-glow))" : "hsl(var(--muted-foreground))";

  return (
    <div className="relative min-h-screen">
      <Starfield density={60} />
      <div className="relative z-10">
        <Nav />
        <main className="container py-6">
          <Link to="/dashboard" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Link>

          <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
            {/* Graph */}
            <div className="relative h-[560px] overflow-hidden rounded-3xl glass-card">
              <div className="absolute left-5 top-5 z-10">
                <div className="text-xs uppercase tracking-widest text-muted-foreground">Curiosity Map</div>
                <div className="font-display text-xl font-semibold">{initialQ}</div>
              </div>

              <svg className="absolute inset-0 h-full w-full">
                <defs>
                  <linearGradient id="edge" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="hsl(var(--secondary))" stopOpacity="0.4" />
                  </linearGradient>
                </defs>
                {edges.map(([a, b], i) => {
                  const A = find(a); const B = find(b);
                  return (
                    <motion.line
                      key={i}
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ delay: 0.2 + i * 0.08, duration: 0.8 }}
                      x1={`${A.x}%`} y1={`${A.y}%`} x2={`${B.x}%`} y2={`${B.y}%`}
                      stroke="url(#edge)" strokeWidth="1.5" strokeDasharray="4 4"
                    />
                  );
                })}
              </svg>

              {nodes.map((n, i) => {
                const isCore = n.id === "core";
                const size = isCore ? 110 : 80;
                return (
                  <motion.button
                    key={n.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 + i * 0.07, type: "spring" }}
                    onClick={() => setSelected(n)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  >
                    {n.status !== "locked" && (
                      <motion.div
                        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0, 0.4] }}
                        transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                        className="absolute inset-0 rounded-full"
                        style={{ background: colorFor(n.status), filter: "blur(12px)", width: size, height: size, marginLeft: -size/2, marginTop: -size/2 }}
                      />
                    )}
                    <div
                      className={`relative flex items-center justify-center rounded-full border-2 glass-card transition group-hover:scale-110 ${
                        selected.id === n.id ? "ring-2 ring-primary-glow ring-offset-4 ring-offset-background" : ""
                      }`}
                      style={{
                        width: size, height: size,
                        borderColor: colorFor(n.status),
                        boxShadow: n.status !== "locked" ? `0 0 30px ${colorFor(n.status)}66` : undefined,
                      }}
                    >
                      <div className="px-2 text-center text-[10px] font-semibold leading-tight md:text-xs">
                        {n.label}
                      </div>
                    </div>
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                      {n.status === "done" && <CheckCircle2 className="h-4 w-4 text-secondary" />}
                      {n.status === "locked" && <Lock className="h-3.5 w-3.5 text-muted-foreground" />}
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Detail panel */}
            <motion.aside key={selected.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="rounded-3xl glass-card p-6">
              <div className="mb-1 text-xs uppercase tracking-widest text-primary-glow">Topic</div>
              <h3 className="font-display text-2xl font-bold">{selected.label}</h3>
              <div className="mt-4 flex items-center gap-2 text-xs">
                <span className="rounded-full bg-muted px-2.5 py-0.5">Level {selected.level}</span>
                <span className="rounded-full px-2.5 py-0.5 capitalize" style={{ background: `${colorFor(selected.status)}33`, color: colorFor(selected.status) }}>
                  {selected.status}
                </span>
              </div>

              <p className="mt-5 text-sm text-muted-foreground">
                Dive into {selected.label.toLowerCase()} through curated paths, AI-generated subtopics, and peer discussions.
              </p>

              <div className="mt-6 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Suggested next</div>
                {["Read foundational paper", "Watch 8-min explainer", "Join discussion (12 peers)", "Quick check (5 questions)"].map((s, i) => (
                  <motion.div
                    key={s}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-2 rounded-xl glass p-3 text-sm transition hover:border-primary/40 cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary-glow" />
                    {s}
                  </motion.div>
                ))}
              </div>

              <button className="mt-6 w-full rounded-xl bg-nebula py-3 text-sm font-semibold text-primary-foreground transition hover:scale-[1.02]">
                Expand this branch
              </button>
            </motion.aside>
          </div>
        </main>
      </div>
    </div>
  );
};

export default CuriosityMap;
