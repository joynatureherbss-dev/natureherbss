"use client";

import dynamic from "next/dynamic";

// SSR-safe wrapper: three.js needs the browser, so we load the canvas client-only.
const ProductModel3D = dynamic(() => import("./ProductModel3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-muted-foreground">
        <span className="relative flex h-10 w-10">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/40" />
          <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-full bg-accent/20 text-xs font-medium">
            3D
          </span>
        </span>
        <span className="text-xs">Rendering botanical model…</span>
      </div>
    </div>
  ),
});

export default ProductModel3D;
