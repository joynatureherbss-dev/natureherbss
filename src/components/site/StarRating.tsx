"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export default function StarRating({
  rating,
  count,
  className,
  size = 16,
}: {
  rating: number;
  count?: number;
  className?: string;
  size?: number;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((i) => (
          <Star
            key={i}
            style={{ width: size, height: size }}
            className={
              i <= Math.round(rating)
                ? "fill-accent text-accent"
                : "fill-muted text-muted-foreground/40"
            }
          />
        ))}
      </div>
      <span className="text-sm font-semibold">{rating.toFixed(1)}</span>
      {count != null && <span className="text-xs text-muted-foreground">({count.toLocaleString()})</span>}
    </div>
  );
}
