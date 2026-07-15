"use client";

import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Leaf,
  ShieldCheck,
  Waves,
  Droplets,
  Activity,
  Sun,
  Wind,
  ShoppingCart,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { PRODUCTS, PRODUCT_LIST, type Product } from "@/lib/products";
import { useStore } from "@/lib/store";
import { track } from "@/lib/tracker";
import Model3DClient from "@/components/site/Model3DClient";
import ScrollReveal from "@/components/site/ScrollReveal";
import Tilt3D from "@/components/site/Tilt3D";
import StarRating from "@/components/site/StarRating";
import LeadForm from "@/components/site/LeadForm";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ICONS: Record<string, React.ElementType> = {
  Sparkles,
  Leaf,
  ShieldCheck,
  Waves,
  Droplets,
  Activity,
  Sun,
  Wind,
  Check,
};

function SectionTag({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em]"
      style={{ borderColor: `${color}33`, color, background: `${color}11` }}
    >
      <Leaf className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

export default function ProductView({ slug }: { slug: keyof typeof PRODUCTS }) {
  const product = PRODUCTS[slug];
  const { goHome, goProduct } = useStore();
  const sessionId = useStore((s) => s.sessionId);
  const a = product.accent;

  // emit a dedicated product_view event for analytics
  useEffect(() => {
    if (sessionId && sessionId !== "ssr") {
      track(sessionId, "product_view", slug);
    }
  }, [slug, sessionId]);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const modelY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -80]);

  const otherProducts = PRODUCT_LIST.filter((p) => p.slug !== slug);

  return (
    <div className="bg-grain">
      {/* ===== HERO ===== */}
      <section ref={heroRef} className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute -left-32 top-0 h-96 w-96 rounded-full blur-3xl opacity-40"
            style={{ background: a.glow }}
          />
          <div className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
          {/* breadcrumb */}
          <button
            onClick={goHome}
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" /> Back to home
          </button>

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            {/* 3D model */}
            <motion.div
              style={{ y: modelY }}
              className="relative order-2 h-[400px] w-full sm:h-[480px] lg:order-1 lg:h-[560px]"
            >
              <div
                className="absolute inset-0 flex items-center justify-center rounded-3xl"
                style={{ background: `radial-gradient(circle at 50% 45%, ${a.soft}, transparent 70%)` }}
              >
                <div className="absolute h-64 w-64 rounded-full blur-3xl opacity-50 sm:h-80 sm:w-80" style={{ background: a.glow }} />
                <div className="relative h-full w-full">
                  <Model3DClient accent={a} className="h-full w-full" />
                </div>
              </div>
              {/* floating chips */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute left-2 top-8 rounded-2xl glass px-4 py-3 shadow-soft sm:left-6"
              >
                <p className="font-serif text-2xl font-bold" style={{ color: a.text }}>{product.heroStat[0].value}</p>
                <p className="text-xs text-muted-foreground">{product.heroStat[0].label}</p>
              </motion.div>
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 0.6 }}
                className="absolute bottom-10 right-2 rounded-2xl glass px-4 py-3 shadow-soft sm:right-6"
              >
                <p className="font-serif text-2xl font-bold" style={{ color: a.text }}>{product.heroStat[2].value}</p>
                <p className="text-xs text-muted-foreground">{product.heroStat[2].label}</p>
              </motion.div>
            </motion.div>

            {/* info */}
            <motion.div style={{ y: textY }} className="order-1 lg:order-2">
              <Badge className="border-0 text-white" style={{ background: a.primary }}>
                {product.badge}
              </Badge>
              <p className="mt-4 text-sm font-medium uppercase tracking-wider" style={{ color: a.text }}>
                {product.subtitle}
              </p>
              <h1 className="mt-2 font-serif text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {product.name}
              </h1>
              <p className="mt-2 font-serif text-xl italic text-muted-foreground">{product.tagline}</p>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground">
                {product.description}
              </p>

              <div className="mt-5">
                <StarRating rating={product.rating} count={product.reviewsCount} />
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-3">
                <span className="font-serif text-4xl font-bold text-foreground">₹{product.price}</span>
                <span className="text-lg text-muted-foreground line-through">₹{product.originalPrice}</span>
                <Badge variant="secondary" className="font-semibold">
                  Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                </Badge>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Button
                  size="lg"
                  data-track="cta"
                  data-track-label={`product_buy_${slug}`}
                  className="text-white"
                  style={{ background: a.primary }}
                >
                  <ShoppingCart className="mr-2 h-4 w-4" />
                  Add to cart — ₹{product.price}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  data-track="cta"
                  data-track-label={`product_enquire_${slug}`}
                  onClick={() => document.getElementById("lead")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Enquire now
                </Button>
              </div>

              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {["Free shipping", "30-day returns", "Discreet packaging"].map((t) => (
                  <span key={t} className="flex items-center gap-2">
                    <Check className="h-4 w-4" style={{ color: a.text }} /> {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== BENEFITS ===== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" data-track-section={`benefits_${slug}`}>
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal><SectionTag color={a.text}>Why {product.shortName}</SectionTag></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mt-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">
              Targeted botanical benefits
            </h2>
          </ScrollReveal>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {product.benefits.map((b, i) => {
            const Icon = ICONS[b.icon] ?? Sparkles;
            return (
              <ScrollReveal key={b.title} delay={i * 0.1}>
                <Tilt3D max={8} className="h-full rounded-2xl border border-border bg-card p-6 shadow-soft">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: a.soft, color: a.text }}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-foreground">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.description}</p>
                </Tilt3D>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ===== INGREDIENTS ===== */}
      <section
        className="py-20"
        style={{ background: `linear-gradient(180deg, transparent, ${a.soft}40, transparent)` }}
        data-track-section={`ingredients_${slug}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <ScrollReveal><SectionTag color={a.text}>The formula</SectionTag></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                Powered by {product.ingredients.length} botanicals
              </h2>
            </ScrollReveal>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {product.ingredients.map((ing, i) => (
              <ScrollReveal key={ing.name} delay={(i % 3) * 0.1} direction={i % 2 === 0 ? "left" : "right"}>
                <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-transform hover:-translate-y-1">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl" style={{ background: a.soft }}>
                    {ing.emoji}
                  </span>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">{ing.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{ing.benefit}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW TO USE ===== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" data-track-section={`howto_${slug}`}>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-center">
          <div>
            <ScrollReveal><SectionTag color={a.text}>The ritual</SectionTag></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                How to use {product.shortName}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-4 text-lg text-muted-foreground">
                A simple daily ritual. Consistency unlocks results — most users see visible change
                in 4–8 weeks.
              </p>
            </ScrollReveal>
          </div>
          <div className="relative">
            {/* progress line */}
            <div className="absolute left-7 top-6 bottom-6 w-px bg-border" />
            <div className="space-y-6">
              {product.steps.map((s, i) => (
                <ScrollReveal key={s.title} delay={i * 0.12}>
                  <div className="flex items-start gap-5">
                    <span
                      className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-serif text-xl font-bold text-white shadow-soft"
                      style={{ background: a.primary }}
                    >
                      {i + 1}
                    </span>
                    <div className="flex-1 rounded-2xl border border-border bg-card p-5 shadow-soft">
                      <h3 className="font-serif text-lg font-semibold text-foreground">{s.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{s.description}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== BEFORE / AFTER ===== */}
      <section
        className="py-20"
        style={{ background: `linear-gradient(180deg, transparent, ${a.soft}50, transparent)` }}
        data-track-section={`results_${slug}`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <ScrollReveal><SectionTag color={a.text}>Real results</SectionTag></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                See the transformation
              </h2>
            </ScrollReveal>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {product.beforeAfter.map((ba, i) => (
              <ScrollReveal key={i} delay={i * 0.12}>
                <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
                  <div className="grid grid-cols-2">
                    <div className="relative aspect-[4/5] bg-muted p-6">
                      <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 text-xs font-semibold text-muted-foreground backdrop-blur">
                        Before
                      </span>
                      <div className="flex h-full items-end">
                        <p className="font-serif text-lg text-muted-foreground">{ba.before}</p>
                      </div>
                    </div>
                    <div className="relative aspect-[4/5] p-6" style={{ background: a.soft }}>
                      <span className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold text-white" style={{ background: a.primary }}>
                        After
                      </span>
                      <div className="flex h-full items-end">
                        <p className="font-serif text-lg font-semibold" style={{ color: a.text }}>{ba.after}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <span className="text-sm text-muted-foreground">Measured improvement</span>
                    <span className="font-serif text-lg font-bold" style={{ color: a.text }}>{ba.metric}</span>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" data-track-section={`reviews_${slug}`}>
        <div className="mx-auto max-w-2xl text-center">
          <ScrollReveal><SectionTag color={a.text}>Verified reviews</SectionTag></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mt-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">
              What customers say
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="mt-4 flex justify-center">
              <StarRating rating={product.rating} count={product.reviewsCount} size={20} />
            </div>
          </ScrollReveal>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {product.reviews.map((r, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-7 shadow-soft">
                <div className="flex gap-1">
                  {Array.from({ length: r.rating }).map((_, k) => (
                    <Sparkles key={k} className="h-4 w-4" style={{ color: a.text }} />
                  ))}
                </div>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground/80">“{r.text}”</p>
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.location} · {r.weeks} use</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ===== LEAD FORM ===== */}
      <section id="lead" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8" data-track-section={`lead_${slug}`}>
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <ScrollReveal><SectionTag color={a.text}>Get personal guidance</SectionTag></ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="mt-5 font-serif text-4xl font-bold text-foreground sm:text-5xl">
                Start your {product.shortName} ritual
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <p className="mt-4 text-lg text-muted-foreground">
                Share your skin goals and our botanical care team will craft a personalised plan and
                a special introductory offer — within 24 hours.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <ul className="mt-6 space-y-3">
                {["Free 1:1 consultation", "Personalised usage plan", "Exclusive launch pricing"].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-foreground">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full text-white" style={{ background: a.primary }}>
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>
          <ScrollReveal direction="left" delay={0.2}>
            <LeadForm productSlug={slug} accent={a.primary} />
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FAQ ===== */}
      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8" data-track-section={`faq_${slug}`}>
        <div className="text-center">
          <ScrollReveal><SectionTag color={a.text}>Good to know</SectionTag></ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="mt-5 font-serif text-4xl font-bold text-foreground">Frequently asked</h2>
          </ScrollReveal>
        </div>
        <ScrollReveal delay={0.2}>
          <Accordion type="single" collapsible className="mt-10">
            {product.faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-border">
                <AccordionTrigger className="text-left font-serif text-lg hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </ScrollReveal>
      </section>

      {/* ===== RELATED ===== */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <ScrollReveal>
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground">
            Complete your ritual
          </h2>
        </ScrollReveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {otherProducts.map((p, i) => (
            <ScrollReveal key={p.slug} delay={i * 0.1}>
              <Tilt3D max={6} className="group h-full overflow-hidden rounded-3xl border border-border bg-card p-1 shadow-soft">
                <button onClick={() => goProduct(p.slug)} className="flex w-full items-center gap-5 rounded-[1.35rem] p-5 text-left">
                  <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl" style={{ background: `radial-gradient(circle, ${p.accent.soft}, transparent 70%)` }}>
                    <Model3DClient accent={p.accent} className="h-full w-full" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: p.accent.text }}>{p.subtitle}</p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-foreground">{p.shortName}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{p.description}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-sm font-medium" style={{ color: p.accent.text }}>
                      Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </button>
              </Tilt3D>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
