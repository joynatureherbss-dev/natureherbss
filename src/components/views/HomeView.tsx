"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Leaf,
  ShieldCheck,
  FlaskConical,
  HeartHandshake,
  Rabbit,
  ArrowRight,
  ArrowDown,
  Quote,
  BarChart3,
  Star,
  Check,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { PRODUCT_LIST, PRODUCTS, type Product } from "@/lib/products";
import Model3DClient from "@/components/site/Model3DClient";
import ScrollReveal from "@/components/site/ScrollReveal";
import Tilt3D from "@/components/site/Tilt3D";
import StarRating from "@/components/site/StarRating";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const ICONS: Record<string, React.ElementType> = {
  Sparkles,
  Leaf,
  ShieldCheck,
  FlaskConical,
  HeartHandshake,
  Rabbit,
  Star,
  Check,
};

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-primary backdrop-blur">
      <Leaf className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const goProduct = useStore((s) => s.goProduct);
  const Icon = ICONS[product.benefits[0].icon] ?? Sparkles;

  return (
    <ScrollReveal direction="up" delay={index * 0.12} className="h-full">
      <Tilt3D
        max={10}
        className="group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-1 shadow-soft transition-shadow duration-300 hover:shadow-glow-gold"
      >
        {/* glow */}
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
          style={{ background: product.accent.glow }}
        />
        <div className="relative flex h-full flex-col rounded-[1.35rem] bg-gradient-to-b from-card to-background/40 p-6">
          {/* 3D mini model */}
          <div
            className="relative mb-5 h-52 w-full overflow-hidden rounded-2xl"
            style={{ background: `radial-gradient(circle at 50% 40%, ${product.accent.soft}, transparent 70%)` }}
          >
            <Model3DClient accent={product.accent} className="h-full w-full" />
            <Badge
              className="absolute left-3 top-3 border-0 text-white"
              style={{ background: product.accent.primary }}
            >
              {product.badge}
            </Badge>
          </div>

          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider" style={{ color: product.accent.text }}>
                {product.subtitle}
              </p>
              <h3 className="mt-1 font-serif text-2xl font-semibold leading-tight text-foreground">
                {product.shortName}
              </h3>
            </div>
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={{ background: product.accent.soft, color: product.accent.text }}
            >
              <Icon className="h-5 w-5" />
            </span>
          </div>

          <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground line-clamp-3">
            {product.description}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <StarRating rating={product.rating} count={product.reviewsCount} size={14} />
            <div className="flex items-baseline gap-1">
              <span className="font-serif text-lg font-bold text-foreground">₹{product.price}</span>
              <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice}</span>
            </div>
          </div>

          <Button
            onClick={() => goProduct(product.slug)}
            data-track="cta"
            data-track-label={`home_explore_${product.slug}`}
            className="mt-5 w-full justify-between text-white"
            style={{ background: product.accent.primary }}
          >
            Explore {product.shortName}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </Tilt3D>
    </ScrollReveal>
  );
}

export default function HomeView() {
  const { goProduct, goAnalytics } = useStore();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(heroProgress, [0, 1], [0, -120]);
  const heroModelY = useTransform(heroProgress, [0, 1], [0, 80]);
  const heroOpacity = useTransform(heroProgress, [0, 0.8], [1, 0]);

  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: storyProgress } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"],
  });
  const storyImgY = useTransform(storyProgress, [0, 1], [-60, 60]);

  const flagship = PRODUCTS["breast-toning"];

  return (
    <div className="bg-grain">
      {/* ===== HERO ===== */}
      <section ref={heroRef} className="relative min-h-[92vh] overflow-hidden">
        {/* background blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-sage/20 blur-3xl" />
          <div className="absolute right-0 top-1/3 h-[28rem] w-[28rem] rounded-full bg-accent/15 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        </div>

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 pb-16 pt-12 sm:px-6 lg:grid-cols-2 lg:gap-4 lg:px-8 lg:pt-20">
          <motion.div style={{ y: heroTextY, opacity: heroOpacity }} className="relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <SectionTag>Botanical body care, reimagined</SectionTag>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-5 font-serif text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            >
              Care for every body,
              <br />
              <span className="text-gradient-forest">powered by plants.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground"
            >
              Three precision botanical formulas — for toning, repair and intimate care. Crafted
              with wild-harvested extracts, clinically-inspired actives, and zero compromise.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <Button
                size="lg"
                onClick={() => goProduct("breast-toning")}
                data-track="cta"
                data-track-label="hero_shop_flagship"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
              >
                Discover BustLift
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={goAnalytics}
                data-track="cta"
                data-track-label="hero_analytics"
              >
                <BarChart3 className="mr-2 h-4 w-4" />
                See live tracking
              </Button>
            </motion.div>

            {/* trust row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground"
            >
              {[
                { icon: Leaf, label: "100% botanical" },
                { icon: ShieldCheck, label: "Dermat-tested" },
                { icon: HeartHandshake, label: "Cruelty-free" },
              ].map((t) => (
                <span key={t.label} className="flex items-center gap-2">
                  <t.icon className="h-4 w-4 text-primary" />
                  {t.label}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* 3D hero model */}
          <motion.div
            style={{ y: heroModelY, opacity: heroOpacity }}
            className="relative h-[420px] w-full sm:h-[520px] lg:h-[600px]"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="absolute h-72 w-72 rounded-full bg-accent/20 blur-3xl sm:h-96 sm:w-96" />
              <div className="relative h-full w-full">
                <Model3DClient accent={flagship.accent} className="h-full w-full" />
              </div>
            </div>
            {/* floating stat chips */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-2 top-10 rounded-2xl glass px-4 py-3 shadow-soft sm:left-6"
            >
              <p className="font-serif text-2xl font-bold text-primary">92%</p>
              <p className="text-xs text-muted-foreground">felt firmer in 6 weeks</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              className="absolute bottom-12 right-2 rounded-2xl glass px-4 py-3 shadow-soft sm:right-6"
            >
              <p className="font-serif text-2xl font-bold text-accent">4.8★</p>
              <p className="text-xs text-muted-foreground">2,884 reviews</p>
            </motion.div>
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
            <ArrowDown className="h-5 w-5" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== MARQUEE ===== */}
      <div className="overflow-hidden border-y border-border bg-forest py-4 text-primary-foreground">
        <div className="flex w-max animate-marquee items-center gap-12 pr-12">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center gap-12">
              {[
                "Pueraria Mirifica",
                "Rosehip Oil",
                "Manjakani",
                "Bakuchiol",
                "Gotu Kola",
                "Wild Yam",
                "Sea Buckthorn",
                "Tea Tree",
              ].map((ing) => (
                <span key={ing} className="flex items-center gap-3 font-serif text-lg italic">
                  <Leaf className="h-4 w-4 text-accent" />
                  {ing}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ===== PRODUCTS ===== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28" data-track-section="products">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <SectionTag>Our botanical collection</SectionTag>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mt-5 font-serif text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Three formulas. <span className="text-gradient-forest">One philosophy.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="mt-4 text-lg text-muted-foreground">
              Each product is a focused ritual — targeted actives, sensorial textures, results you
              can feel. Explore in immersive 3D.
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PRODUCT_LIST.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* ===== BRAND STORY (parallax) ===== */}
      <section
        ref={storyRef}
        className="relative overflow-hidden bg-gradient-to-b from-background to-muted/40 py-24"
        data-track-section="story"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div style={{ y: storyImgY }} className="relative">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                <div className="h-3/4 w-3/4">
                  <Model3DClient accent={PRODUCTS["stretch-mark"].accent} className="h-full w-full" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl glass p-5 shadow-soft">
                <p className="font-serif text-lg font-semibold">From soil to skin</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Wild-harvested, cold-pressed, small-batch crafted in India.
                </p>
              </div>
            </div>
          </motion.div>

          <div>
            <ScrollReveal>
              <SectionTag>Our story</SectionTag>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-bold leading-tight text-foreground sm:text-5xl">
                Nature has always held the answer.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                NatureHurbss began with a simple belief: that the body deserves care rooted in
                honesty, not hype. We partner with herbalists and formulators to bring you
                phyto-active rituals that respect your skin&apos;s intelligence.
              </p>
            </ScrollReveal>
            <div className="mt-8 grid grid-cols-2 gap-5">
              {[
                { icon: Leaf, title: "Wild-harvested", desc: "Ethically sourced botanicals" },
                { icon: FlaskConical, title: "Clinically-inspired", desc: "Actives at meaningful %" },
                { icon: ShieldCheck, title: "Dermat-tested", desc: "Gentle, patch-tested" },
                { icon: HeartHandshake, title: "Cruelty-free", desc: "Never on animals" },
              ].map((f, i) => (
                <ScrollReveal key={f.title} delay={0.3 + i * 0.08}>
                  <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <f.icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-semibold text-foreground">{f.title}</p>
                      <p className="text-sm text-muted-foreground">{f.desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="bg-forest py-20 text-primary-foreground" data-track-section="stats">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
            {[
              { value: "2,884+", label: "Happy customers" },
              { value: "96%", label: "Would repurchase" },
              { value: "18", label: "Botanical actives" },
              { value: "0", label: "Parabens & sulfates" },
            ].map((s, i) => (
              <ScrollReveal key={s.label} delay={i * 0.1}>
                <div>
                  <p className="font-serif text-4xl font-bold text-accent sm:text-5xl">{s.value}</p>
                  <p className="mt-2 text-sm text-white/70">{s.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8" data-track-section="testimonials">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal>
            <SectionTag>Real results, real voices</SectionTag>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mt-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">
              Loved by thousands
            </h2>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PRODUCT_LIST.map((p, i) => {
            const r = p.reviews[0];
            return (
              <ScrollReveal key={p.slug} delay={i * 0.1}>
                <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
                  <Quote className="h-8 w-8" style={{ color: p.accent.text }} />
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">“{r.text}”</p>
                  <div className="mt-6 flex items-center justify-between border-t border-border pt-4">
                    <div>
                      <p className="font-semibold text-foreground">{r.name}</p>
                      <p className="text-xs text-muted-foreground">{r.location} · {r.weeks}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: r.rating }).map((_, k) => (
                        <Star key={k} className="h-3.5 w-3.5 fill-accent text-accent" />
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => goProduct(p.slug)}
                    className="mt-4 text-left text-sm font-medium transition-colors hover:underline"
                    style={{ color: p.accent.text }}
                  >
                    Read more about {p.shortName} →
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ===== ANALYTICS CTA ===== */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8" data-track-section="analytics_cta">
        <ScrollReveal direction="scale">
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary to-forest p-10 text-primary-foreground shadow-soft sm:p-14">
            <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-sage/30 blur-3xl" />
            <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <BarChart3 className="h-10 w-10 text-accent" />
                <h2 className="mt-4 font-serif text-3xl font-bold sm:text-4xl">
                  Transparent by design — watch your impact live
                </h2>
                <p className="mt-3 text-white/80">
                  Every visit, scroll and enquiry powers a real analytics dashboard. We believe in
                  honest, traceable engagement. See it for yourself.
                </p>
              </div>
              <Button
                size="lg"
                onClick={goAnalytics}
                data-track="cta"
                data-track-label="home_analytics_cta"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                Open live dashboard
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="mx-auto max-w-4xl px-4 pb-28 text-center sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="font-serif text-4xl font-bold text-foreground sm:text-5xl">
            Begin your botanical ritual today.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
            Choose your formula. Consistency is the secret — and we&apos;ll be with you every step.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {PRODUCT_LIST.map((p) => (
              <Button
                key={p.slug}
                variant="outline"
                size="lg"
                onClick={() => goProduct(p.slug)}
                data-track="cta"
                data-track-label={`home_final_${p.slug}`}
              >
                <span className="mr-1">{p.emoji}</span> {p.shortName}
              </Button>
            ))}
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
