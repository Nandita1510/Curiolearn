import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ArrowRight, Brain, Users, Target, Trophy, Sparkles, Zap, Network, Radio } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Starfield } from "@/components/Starfield";

const features = [
  { icon: Brain, title: "Curiosity Mapping", desc: "AI breaks every question into structured learning paths.", color: "from-primary to-primary-glow" },
  { icon: Users, title: "Smart Matchmaking", desc: "Find peers exploring the same questions through embeddings.", color: "from-secondary to-primary" },
  { icon: Network, title: "Knowledge Graphs", desc: "Visualize how topics connect across your learning universe.", color: "from-accent to-primary" },
  { icon: Target, title: "Focus Mode", desc: "Pomodoro sessions with shared rooms and live participants.", color: "from-primary-glow to-secondary" },
  { icon: Trophy, title: "CI Score", desc: "Gamified scoring across depth, originality, and consistency.", color: "from-accent to-primary-glow" },
  { icon: Radio, title: "Real-time Collab", desc: "Voice rooms, shared notes, and live group challenges.", color: "from-secondary to-accent" },
];

const stats = [
  { v: "10x", l: "Curiosity expansion" },
  { v: "<2s", l: "Path generation" },
  { v: "∞", l: "Branches per question" },
];

const Index = () => {
  const [question, setQuestion] = useState("");

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Starfield />
      <div className="relative z-10">
        <Nav />

        {/* Hero */}
        <section className="container relative pt-12 pb-32 md:pt-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-secondary" />
              Where curiosity becomes intelligence
            </div>

            <h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
              Turn questions into
              <br />
              <span className="text-nebula">learning galaxies.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl">
              CIE transforms a single question into structured paths, connects you with curious minds,
              and rewards how deeply you explore — not just what you finish.
            </p>

            {/* Curiosity Input */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mx-auto mt-10 max-w-2xl"
            >
              <div className="group relative">
                <div className="absolute -inset-1 rounded-3xl bg-nebula opacity-40 blur-2xl transition group-focus-within:opacity-70" />
                <div className="relative glass-card flex items-center gap-3 rounded-2xl p-2 pl-5">
                  <Sparkles className="h-5 w-5 shrink-0 text-primary-glow" />
                  <input
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask anything... 'Why do black holes warp time?'"
                    className="flex-1 bg-transparent py-3 text-base outline-none placeholder:text-muted-foreground"
                  />
                  <Link
                    to="/map"
                    className="flex items-center gap-1.5 rounded-xl bg-nebula px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:scale-105"
                  >
                    Explore <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap justify-center gap-2 text-xs text-muted-foreground">
                {["Quantum entanglement", "Why we dream", "How GPT works", "Roman Empire's fall"].map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuestion(s)}
                    className="rounded-full glass px-3 py-1 transition hover:text-foreground"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
              {stats.map((s) => (
                <div key={s.l} className="text-center">
                  <div className="font-display text-3xl font-bold text-nebula md:text-4xl">{s.v}</div>
                  <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Floating planet visual */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute right-[-10%] top-32 hidden h-[500px] w-[500px] lg:block"
          >
            <div className="absolute inset-0 rounded-full border border-primary/20" />
            <div className="absolute inset-8 rounded-full border border-secondary/10" />
            <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-primary glow-nebula" />
            <div className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-secondary glow-stellar" />
          </motion.div>
        </section>

        {/* Features grid */}
        <section className="container py-24">
          <div className="mb-16 text-center">
            <div className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary-glow">
              The Engine
            </div>
            <h2 className="font-display text-4xl font-bold md:text-5xl">
              Built for the <span className="text-nebula">curious mind</span>
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-2xl glass-card p-6"
              >
                <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${f.color}`}>
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="mb-2 font-display text-xl font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
                <div className="absolute -bottom-20 -right-20 h-40 w-40 rounded-full bg-primary/10 opacity-0 blur-3xl transition group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container pb-32">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl glass-card p-12 text-center md:p-20"
          >
            <div className="absolute inset-0 bg-nebula opacity-10" />
            <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-primary/30 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-accent/30 blur-3xl" />
            <div className="relative">
              <Zap className="mx-auto mb-6 h-12 w-12 text-primary-glow" />
              <h2 className="mx-auto max-w-2xl font-display text-4xl font-bold md:text-5xl">
                Your next question could change everything.
              </h2>
              <Link
                to="/dashboard"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-nebula px-8 py-4 font-semibold text-primary-foreground shadow-[var(--shadow-nebula)] transition hover:scale-105"
              >
                Enter the Engine <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </section>

        <footer className="container border-t border-border/40 py-8 text-center text-xs text-muted-foreground">
          Curiosity Intelligence Engine · Built for explorers ✦
        </footer>
      </div>
    </div>
  );
};

export default Index;
