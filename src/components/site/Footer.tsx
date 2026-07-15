"use client";

import { Leaf, Mail, Phone, Instagram, Facebook, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { useStore } from "@/lib/store";
import { PRODUCT_LIST } from "@/lib/products";

export default function Footer() {
  const { goHome, goProduct, goAnalytics } = useStore();

  return (
    <footer className="mt-auto bg-gradient-to-br from-[#4A7C5F] via-[#3d7a52] to-[#2F5D43] text-primary-foreground">
      {/* trust strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:px-8">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On all orders over ₹999" },
            { icon: RotateCcw, title: "30-Day Returns", desc: "Hassle-free guarantee" },
            { icon: ShieldCheck, title: "Clinically Inspired", desc: "Dermat-tested formulas" },
          ].map((t) => (
            <div key={t.title} className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10">
                <t.icon className="h-5 w-5 text-accent" />
              </span>
              <div>
                <p className="text-sm font-semibold">{t.title}</p>
                <p className="text-xs text-white/70">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10">
              <Leaf className="h-5 w-5 text-accent" />
            </span>
            <span className="font-serif text-xl font-bold">
              Nature<span className="text-accent">Hurbss</span>
            </span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
            Botanical body care crafted with nature&apos;s purest extracts. We believe in
            honest formulas, visible results, and care for every body.
          </p>
          <div className="mt-5 flex gap-3">
            <a href="#" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-forest">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-accent hover:text-forest">
              <Facebook className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Products */}
        <div>
          <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-accent">Products</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {PRODUCT_LIST.map((p) => (
              <li key={p.slug}>
                <button onClick={() => goProduct(p.slug)} className="transition-colors hover:text-accent text-left">
                  {p.shortName}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Explore */}
        <div>
          <h4 className="font-serif text-sm font-semibold uppercase tracking-wider text-accent">Explore</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li><button onClick={goHome} className="transition-colors hover:text-accent text-left">Home</button></li>
            <li><button onClick={goAnalytics} className="transition-colors hover:text-accent text-left">Live Analytics</button></li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-accent" /> care@naturehurbss.com</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-accent" /> +91 90000 00000</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/55 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} NatureHurbss. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span>Crafted with botanical care</span>
            <span className="text-accent">•</span>
            <span>Privacy</span>
            <span className="text-accent">•</span>
            <span>Terms</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
