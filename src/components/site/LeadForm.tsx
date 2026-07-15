"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { useStore } from "@/lib/store";
import { track } from "@/lib/tracker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function LeadForm({ productSlug, accent }: { productSlug: string; accent: string }) {
  const sessionId = useStore((s) => s.sessionId);
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload = {
      sessionId,
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || ""),
      product: productSlug,
      message: String(form.get("message") || ""),
    };
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.ok) {
        setDone(true);
        track(sessionId, "lead_submit", productSlug, payload.email);
        toast({
          title: "Enquiry received 🌿",
          description: "Our care team will reach out within 24 hours.",
        });
        (e.target as HTMLFormElement).reset();
      } else {
        toast({ title: "Something went wrong", description: data.error || "Please try again.", variant: "destructive" });
      }
    } catch {
      toast({ title: "Network error", description: "Please check your connection.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-border bg-card p-10 text-center shadow-soft"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full" style={{ background: accent }}>
          <Check className="h-7 w-7 text-white" />
        </span>
        <h3 className="font-serif text-2xl font-semibold">Thank you!</h3>
        <p className="max-w-sm text-sm text-muted-foreground">
          Your enquiry has been recorded. Our botanical care team will contact you shortly with
          personalised guidance.
        </p>
        <Button variant="outline" size="sm" onClick={() => setDone(false)} className="mt-2">
          Submit another enquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <Label htmlFor="name">Full name *</Label>
          <Input id="name" name="name" required placeholder="Your name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" placeholder="+91 …" />
        </div>
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="email">Email *</Label>
        <Input id="email" name="email" type="email" required placeholder="you@email.com" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="message">Message (optional)</Label>
        <Textarea id="message" name="message" rows={3} placeholder="Tell us about your skin goals…" />
      </div>
      <Button
        type="submit"
        disabled={loading}
        data-track="cta"
        data-track-label={`lead_submit_${productSlug}`}
        className="mt-1 w-full text-white"
        style={{ background: accent }}
      >
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
        {loading ? "Sending…" : "Request My Botanical Care"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        🔒 Discreet, secure & never shared. We respect your privacy.
      </p>
    </form>
  );
}
