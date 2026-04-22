import { motion } from "framer-motion";
import { useState } from "react";
import { Hash, Send, Mic, Users, Sparkles } from "lucide-react";
import { Nav } from "@/components/Nav";
import { Starfield } from "@/components/Starfield";

const rooms = [
  { name: "black-holes", members: 24, topic: "Spacetime & gravity" },
  { name: "neural-nets", members: 41, topic: "How AI learns" },
  { name: "ancient-rome", members: 18, topic: "Empire dynamics" },
  { name: "quantum-101", members: 33, topic: "Superposition basics" },
];

const initialMessages = [
  { user: "Aria", color: "from-primary to-primary-glow", text: "Wait — so time literally moves slower near a black hole?", time: "2m" },
  { user: "Kai", color: "from-secondary to-primary", text: "Yes! From an outside observer. The closer to the event horizon, the more dilated.", time: "1m" },
  { user: "Mira", color: "from-accent to-primary-glow", text: "Drop the equation 👀", time: "1m" },
  { user: "Kai", color: "from-secondary to-primary", text: "t' = t / √(1 - 2GM/rc²) — Schwarzschild metric", time: "30s" },
];

const Collab = () => {
  const [active, setActive] = useState(rooms[0]);
  const [msgs, setMsgs] = useState(initialMessages);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMsgs([...msgs, { user: "You", color: "from-accent to-secondary", text: input, time: "now" }]);
    setInput("");
  };

  return (
    <div className="relative min-h-screen">
      <Starfield density={40} />
      <div className="relative z-10">
        <Nav />
        <main className="container py-6">
          <div className="mb-6">
            <div className="text-xs uppercase tracking-[0.3em] text-primary-glow">Collaboration Hub</div>
            <h1 className="mt-1 font-display text-3xl font-bold md:text-4xl">
              Explore <span className="text-nebula">together</span>
            </h1>
          </div>

          <div className="grid gap-5 lg:grid-cols-[260px_1fr_280px]">
            {/* Rooms */}
            <aside className="rounded-3xl glass-card p-4">
              <div className="mb-3 px-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Topic rooms</div>
              <div className="space-y-1">
                {rooms.map((r) => (
                  <button
                    key={r.name}
                    onClick={() => setActive(r)}
                    className={`flex w-full items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm transition ${
                      active.name === r.name ? "bg-nebula text-primary-foreground" : "hover:bg-muted"
                    }`}
                  >
                    <Hash className="h-4 w-4 opacity-70" />
                    <div className="flex-1 truncate">{r.name}</div>
                    <span className="text-[10px] opacity-70">{r.members}</span>
                  </button>
                ))}
              </div>
              <button className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl glass py-2.5 text-xs font-semibold transition hover:border-primary/40">
                <Sparkles className="h-3.5 w-3.5" /> AI: find my squad
              </button>
            </aside>

            {/* Chat */}
            <div className="flex h-[600px] flex-col rounded-3xl glass-card">
              <div className="flex items-center justify-between border-b border-border/40 px-6 py-4">
                <div>
                  <div className="flex items-center gap-2 font-display text-lg font-semibold">
                    <Hash className="h-4 w-4 text-primary-glow" /> {active.name}
                  </div>
                  <div className="text-xs text-muted-foreground">{active.topic}</div>
                </div>
                <button className="flex items-center gap-1.5 rounded-full bg-accent/20 px-3 py-1.5 text-xs font-semibold text-accent transition hover:bg-accent/30">
                  <Mic className="h-3.5 w-3.5" /> Voice room
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-6">
                {msgs.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3"
                  >
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${m.color} text-xs font-bold text-primary-foreground`}>
                      {m.user[0]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="font-semibold">{m.user}</span>
                        <span className="text-[10px] text-muted-foreground">{m.time}</span>
                      </div>
                      <div className="mt-0.5 text-sm text-foreground/90">{m.text}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="border-t border-border/40 p-4">
                <div className="flex items-center gap-2 rounded-2xl glass px-4 py-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && send()}
                    placeholder={`Message #${active.name}`}
                    className="flex-1 bg-transparent py-2 text-sm outline-none placeholder:text-muted-foreground"
                  />
                  <button onClick={send} className="rounded-xl bg-nebula p-2 text-primary-foreground transition hover:scale-105">
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Members */}
            <aside className="rounded-3xl glass-card p-5">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                <Users className="h-3.5 w-3.5" /> Online · {active.members}
              </div>
              <div className="space-y-2.5">
                {["Aria", "Kai", "Mira", "Zen", "Ravi", "Nova", "Theo"].map((n, i) => (
                  <div key={n} className="flex items-center gap-2.5 text-sm">
                    <div className="relative">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-nebula text-xs font-bold text-primary-foreground">
                        {n[0]}
                      </div>
                      <div className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-card bg-secondary" />
                    </div>
                    <span>{n}</span>
                    <span className="ml-auto text-[10px] text-muted-foreground">CI {800 - i * 30}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl bg-nebula/10 p-4">
                <Sparkles className="mb-2 h-4 w-4 text-primary-glow" />
                <div className="text-xs font-semibold">Group challenge</div>
                <div className="mt-1 text-xs text-muted-foreground">Build a 3-min explainer on Hawking radiation. 4/7 joined.</div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Collab;
