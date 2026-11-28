import React, { useEffect, useRef } from "react";

const format = (n, decimals, compact) => {
  if (compact && n >= 1000) return `${Math.round(n / 1000)}K`;
  return n.toFixed(decimals || 0);
};

// Pre-rendered HTML holds the final number (so bots read it); it animates up when seen.
export default function CountUp({ value, decimals = 0, compact = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let raf;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const dur = 1600;
        const tick = (t) => {
          const p = Math.min(1, (t - start) / dur);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = format(value * eased, decimals, compact);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, decimals, compact]);

  return <span ref={ref}>{format(value, decimals, compact)}</span>;
}
