"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";

/**
 * A figure whose picture is a looping CSS animation. It runs only while at least a third of it is on screen, and the
 * visitor can stop it (WCAG 2.2.2: moving content that goes on for more than five seconds needs a pause). The state is
 * `data-motion` on the figure, «run» or «stop», and the CSS pauses every animation inside unless it says «run», so the
 * picture waits at its first frame until it is seen. With reduced motion the CSS shows a still picture and the button
 * is hidden, as there is nothing to stop.
 */
export function MotionFigure({ className, caption, children }: { className?: string; caption: ReactNode; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [seen, setSeen] = useState(false);
  const [stopped, setStopped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.33 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure ref={ref} data-motion={seen && !stopped ? "run" : "stop"} className={className}>
      {children}
      <figcaption className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 pt-2.5">{caption}</div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setStopped((s) => !s)}
          // 44 px to touch, though the button looks small.
          className="-mr-3 min-h-11 shrink-0 motion-reduce:hidden"
        >
          {stopped ? <Play aria-hidden /> : <Pause aria-hidden />}
          {stopped ? "Spill av" : "Pause"}
          <span className="sr-only"> animasjonen</span>
        </Button>
      </figcaption>
    </figure>
  );
}
