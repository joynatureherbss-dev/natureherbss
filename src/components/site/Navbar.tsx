"use client";

import { useState } from "react";
import { Menu, X, Leaf, BarChart3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { PRODUCT_LIST } from "@/lib/products";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function NavLink({
  label,
  onClick,
  active,
}: {
  label: string;
  onClick: () => void;
  active: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "relative text-sm font-medium tracking-wide transition-colors hover:text-primary",
        active ? "text-primary" : "text-foreground/70"
      )}
    >
      {label}
      {active && (
        <motion.span
          layoutId="nav-underline"
          className="absolute -bottom-1.5 left-0 h-[2px] w-full rounded-full bg-accent"
        />
      )}
    </button>
  );
}

export default function Navbar() {
  const { view, goHome, goProduct, goAnalytics, activeProduct } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="glass border-b border-border/60">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <button onClick={goHome} className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-soft transition-transform group-hover:scale-105">
              <Leaf className="h-5 w-5" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-lg font-bold tracking-tight text-foreground">
                Nature<span className="text-gradient-forest">Hurbss</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                botanical body care
              </span>
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            <NavLink label="Home" onClick={goHome} active={view === "home"} />
            {PRODUCT_LIST.map((p) => (
              <NavLink
                key={p.slug}
                label={p.shortName}
                onClick={() => goProduct(p.slug)}
                active={view === "product" && activeProduct === p.slug}
              />
            ))}
            <NavLink label="Analytics" onClick={goAnalytics} active={view === "analytics"} />
          </div>

          <div className="hidden md:block">
            <Button
              size="sm"
              onClick={goHome}
              data-track="cta"
              data-track-label="nav_shop_now"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Shop Now
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden p-2 text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden glass border-b border-border/60"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              <button onClick={() => { goHome(); setOpen(false); }} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-muted">
                Home
              </button>
              {PRODUCT_LIST.map((p) => (
                <button key={p.slug} onClick={() => { goProduct(p.slug); setOpen(false); }} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-muted">
                  <span>{p.emoji}</span> {p.shortName}
                </button>
              ))}
              <button onClick={() => { goAnalytics(); setOpen(false); }} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium hover:bg-muted">
                <BarChart3 className="h-4 w-4" /> Analytics
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
