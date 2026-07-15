"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from "recharts";
import {
  Activity,
  Users,
  TrendingUp,
  ScrollText,
  MousePointerClick,
  RefreshCw,
  ArrowLeft,
  Eye,
  Gauge,
} from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

interface AnalyticsData {
  totalEvents: number;
  sessions24h: number;
  leads: number;
  avgScroll: number;
  productViews: { target: string; count: number }[];
  ctaClicks: { target: string; count: number }[];
  hourly: { hour: string; count: number }[];
  recent: { type: string; target: string | null; value: string | null; createdAt: string }[];
}

const PRODUCT_COLORS: Record<string, string> = {
  "breast-toning": "#2F5D43",
  "stretch-mark": "#B5895E",
  "vaginal-tightening": "#7D5A8C",
};

const EVENT_LABELS: Record<string, string> = {
  page_view: "Page view",
  product_view: "Product view",
  scroll_depth: "Scroll depth",
  cta_click: "CTA click",
  section_enter: "Section enter",
  lead_submit: "Lead submitted",
  session_start: "Session started",
  add_to_cart: "Add to cart",
};

export default function AnalyticsView() {
  const goHome = useStore((s) => s.goHome);
  const { toast } = useToast();
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  async function load(silent = false) {
    if (silent) setRefreshing(true);
    try {
      const res = await fetch("/api/track", { cache: "no-store" });
      const json = await res.json();
      if (json.ok) {
        setData(json.data);
        setLastUpdated(new Date());
      }
    } catch {
      if (!silent) toast({ title: "Failed to load analytics", variant: "destructive" });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  useEffect(() => {
    load();
    const id = setInterval(() => load(true), 5000);
    return () => clearInterval(id);
  }, []);

  const kpis = [
    {
      label: "Total events",
      value: data?.totalEvents ?? 0,
      icon: Activity,
      color: "#2F5D43",
      sub: "all-time tracked",
    },
    {
      label: "Sessions (24h)",
      value: data?.sessions24h ?? 0,
      icon: Users,
      color: "#C9A35A",
      sub: "unique visitors",
    },
    {
      label: "Leads captured",
      value: data?.leads ?? 0,
      icon: TrendingUp,
      color: "#7D5A8C",
      sub: "enquiries received",
    },
    {
      label: "Avg. scroll depth",
      value: `${data?.avgScroll ?? 0}%`,
      icon: ScrollText,
      color: "#B5895E",
      sub: "engagement signal",
    },
  ];

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <RefreshCw className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm">Loading live analytics…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-grain">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <button
              onClick={goHome}
              className="mb-3 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4" /> Back to home
            </button>
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Activity className="h-6 w-6" />
              </span>
              <div>
                <h1 className="font-serif text-3xl font-bold text-foreground">Live Analytics</h1>
                <p className="text-sm text-muted-foreground">
                  Real-time, traceable engagement on NatureHurbss
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge className="border-0 bg-green-100 text-green-700">
              <span className="mr-1.5 flex h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Live
            </Badge>
            <Button variant="outline" size="sm" onClick={() => load()} disabled={refreshing}>
              <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
          </div>
        </div>

        {lastUpdated && (
          <p className="mt-3 text-xs text-muted-foreground">
            Last updated {lastUpdated.toLocaleTimeString()} · auto-refreshes every 5s
          </p>
        )}

        {/* KPI cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((k, i) => (
            <motion.div
              key={k.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-soft"
            >
              <div
                className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-15 blur-2xl"
                style={{ background: k.color }}
              />
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: `${k.color}1a`, color: k.color }}>
                  <k.icon className="h-5 w-5" />
                </span>
              </div>
              <p className="mt-4 font-serif text-3xl font-bold text-foreground">{k.value}</p>
              <p className="text-sm font-medium text-foreground">{k.label}</p>
              <p className="text-xs text-muted-foreground">{k.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* charts */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* hourly */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft lg:col-span-2"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-foreground">Engagement — last 24h</h2>
                <p className="text-xs text-muted-foreground">Events recorded per hour</p>
              </div>
              <Gauge className="h-5 w-5 text-primary" />
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={data?.hourly ?? []} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="hourGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2F5D43" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#2F5D43" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2DAC6" vertical={false} />
                <XAxis dataKey="hour" tick={{ fontSize: 11, fill: "#6B7A6E" }} interval={3} />
                <YAxis tick={{ fontSize: 11, fill: "#6B7A6E" }} allowDecimals={false} />
                <Tooltip
                  contentStyle={{ borderRadius: 12, border: "1px solid #E2DAC6", fontSize: 12 }}
                  labelStyle={{ color: "#1E2A22", fontWeight: 600 }}
                />
                <Area type="monotone" dataKey="count" stroke="#2F5D43" strokeWidth={2.5} fill="url(#hourGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* product views */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-foreground">Product views</h2>
                <p className="text-xs text-muted-foreground">By product</p>
              </div>
              <Eye className="h-5 w-5 text-accent" />
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={data?.productViews ?? []} layout="vertical" margin={{ top: 5, right: 10, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2DAC6" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11, fill: "#6B7A6E" }} allowDecimals={false} />
                <YAxis type="category" dataKey="target" tick={{ fontSize: 10, fill: "#6B7A6E" }} width={90} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid #E2DAC6", fontSize: 12 }} />
                <Bar dataKey="count" radius={[0, 8, 8, 0]} barSize={22}>
                  {(data?.productViews ?? []).map((entry, idx) => (
                    <Cell key={idx} fill={PRODUCT_COLORS[entry.target ?? ""] ?? "#8BA888"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* CTA clicks + recent */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-foreground">Top CTA clicks</h2>
                <p className="text-xs text-muted-foreground">Most engaged buttons</p>
              </div>
              <MousePointerClick className="h-5 w-5 text-primary" />
            </div>
            {data?.ctaClicks && data.ctaClicks.length > 0 ? (
              <div className="space-y-3">
                {data.ctaClicks.slice(0, 8).map((c, i) => {
                  const max = Math.max(...data.ctaClicks.map((x) => x.count), 1);
                  return (
                    <div key={i}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span className="font-medium text-foreground">{c.target}</span>
                        <span className="text-muted-foreground">{c.count}</span>
                      </div>
                      <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(c.count / max) * 100}%` }}
                          transition={{ duration: 0.6, delay: i * 0.05 }}
                          className="h-full rounded-full"
                          style={{ background: "linear-gradient(90deg, #2F5D43, #C9A35A)" }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No CTA clicks yet. Try clicking buttons across the site.
              </p>
            )}
          </motion.div>

          {/* recent events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-lg font-semibold text-foreground">Live event feed</h2>
                <p className="text-xs text-muted-foreground">Most recent interactions</p>
              </div>
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-green-500" />
            </div>
            <ScrollArea className="h-[280px] pr-3">
              {data?.recent && data.recent.length > 0 ? (
                <div className="space-y-2">
                  {data.recent.map((e, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.03 }}
                      className="flex items-center justify-between rounded-xl border border-border bg-background/40 px-4 py-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Activity className="h-4 w-4" />
                        </span>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {EVENT_LABELS[e.type] ?? e.type}
                          </p>
                          {e.target && (
                            <p className="text-xs text-muted-foreground">{e.target}{e.value ? ` · ${e.value}` : ""}</p>
                          )}
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(e.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                      </span>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No events yet. Interact with the site to see live data.
                </p>
              )}
            </ScrollArea>
          </motion.div>
        </div>

        {/* tracking explainer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-6 rounded-2xl border border-border bg-gradient-to-br from-primary to-forest p-7 text-primary-foreground shadow-soft"
        >
          <h2 className="font-serif text-xl font-semibold">What we track — transparently</h2>
          <p className="mt-2 max-w-3xl text-sm text-white/80">
            This dashboard reflects real, anonymised engagement signals collected as you browse:
            page views, product views, scroll depth milestones, section enters, and CTA clicks.
            All events are tied to an anonymous session id stored in your browser — never to
            personal identity unless you submit the enquiry form.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["page_view", "product_view", "scroll_depth", "section_enter", "cta_click", "lead_submit", "session_start"].map((t) => (
              <span key={t} className="rounded-full bg-white/10 px-3 py-1 text-xs">
                {EVENT_LABELS[t] ?? t}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
