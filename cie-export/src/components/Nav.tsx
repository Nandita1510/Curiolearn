import { Link, useLocation } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/map", label: "Curiosity Map" },
  { to: "/collab", label: "Collab Hub" },
  { to: "/focus", label: "Focus" },
  { to: "/leaderboard", label: "Leaderboard" },
  { to: "/teacher", label: "Teacher" },
];

export const Nav = () => {
  const { pathname } = useLocation();
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 w-full"
    >
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="group flex items-center gap-2.5">
          <div className="relative">
            <div className="absolute inset-0 rounded-xl bg-nebula opacity-60 blur-md transition group-hover:opacity-100" />
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-nebula">
              <Sparkles className="h-4 w-4 text-primary-foreground" strokeWidth={2.5} />
            </div>
          </div>
          <div className="font-display text-lg font-bold leading-none">
            <span className="text-nebula">Curiosity</span>
            <div className="text-[10px] font-normal uppercase tracking-[0.2em] text-muted-foreground">
              Intelligence Engine
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full glass px-2 py-1.5 md:flex">
          {links.map((l) => {
            const active = pathname === l.to;
            return (
              <Link
                key={l.to}
                to={l.to}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  active ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-nebula"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative">{l.label}</span>
              </Link>
            );
          })}
        </nav>

        <Link
          to="/dashboard"
          className="rounded-full bg-nebula px-5 py-2 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-nebula)] transition hover:scale-105"
        >
          Launch
        </Link>
      </div>
    </motion.header>
  );
};
