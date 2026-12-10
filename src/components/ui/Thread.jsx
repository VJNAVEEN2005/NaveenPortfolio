import React, { useLayoutEffect, useRef, useState } from "react";

// A thin thread that winds down the page and draws itself as you scroll.
const Thread = () => {
  const svgRef = useRef(null);
  const pathRef = useRef(null);
  const [shape, setShape] = useState(null);

  useLayoutEffect(() => {
    const parent = svgRef.current.parentElement;
    const build = () => {
      const h = parent.offsetHeight;
      const step = 460;
      let x = 600;
      let d = `M ${x} 0`;
      for (let y = step, i = 0; y < h + step; y += step, i++) {
        const nx = i % 2 ? 90 + ((i * 131) % 220) : 910 - ((i * 89) % 220);
        d += ` C ${x} ${y - step * 0.42}, ${nx} ${y - step * 0.58}, ${nx} ${y}`;
        x = nx;
      }
      setShape({ d, h });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!shape) return;
    const path = pathRef.current;
    const parent = svgRef.current.parentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      path.style.strokeDashoffset = "0";
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = parent.getBoundingClientRect();
      // draw slightly ahead of the reader
      const progress = Math.min(Math.max((window.innerHeight * 0.75 - r.top) / r.height, 0), 1);
      path.style.strokeDashoffset = String(1 - progress);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [shape]);

  return (
    <svg
      ref={svgRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox={`0 0 1000 ${shape?.h || 1000}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {shape && (
        <path
          ref={pathRef}
          d={shape.d}
          fill="none"
          stroke="var(--color-thread)"
          strokeWidth="1.4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength="1"
          strokeDasharray="1"
          strokeDashoffset="1"
          opacity="0.8"
        />
      )}
    </svg>
  );
};

export default Thread;
