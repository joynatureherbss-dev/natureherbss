"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore, initSession } from "@/lib/store";
import { useTracker } from "@/lib/tracker";
import Navbar from "@/components/site/Navbar";
import Footer from "@/components/site/Footer";
import ScrollProgress from "@/components/site/ScrollProgress";
import HomeView from "@/components/views/HomeView";
import ProductView from "@/components/views/ProductView";
import AnalyticsView from "@/components/views/AnalyticsView";

export default function Page() {
  const { view, activeProduct } = useStore();

  useEffect(() => {
    initSession();
  }, []);

  const viewLabel = view === "product" ? `product:${activeProduct}` : view;
  useTracker(viewLabel);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={view + (activeProduct ?? "")}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {view === "home" && <HomeView />}
            {view === "product" && activeProduct && <ProductView slug={activeProduct} />}
            {view === "analytics" && <AnalyticsView />}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
