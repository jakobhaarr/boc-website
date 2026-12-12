"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { StepNumber } from "@/lib/contribute";

/**
 * A number a step on «Sånn kan du bidra» needs (the organisation number, the Vippsnummer), set large with a «Kopier» button,
 * so someone on a phone can copy it here and paste it into the search at Norsk Tipping or in Vipps. The digits alone are
 * copied. The press is acknowledged in place (the icon turns to a tick, «Kopiert» for two seconds) and read out by a screen
 * reader through a status line. Without clipboard access (an old browser, an insecure address) the number is selected
 * instead, one key from being copied. The button's height (44 px) is a full touch target.
 */
export function CopyNumber({ shown, copy, label, way, className }: StepNumber & { way: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const id = useId();
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  async function copyNumber() {
    try {
      await navigator.clipboard.writeText(copy);
    } catch {
      const node = document.getElementById(id);
      if (node) {
        const range = document.createRange();
        range.selectNodeContents(node);
        window.getSelection()?.removeAllRanges();
        window.getSelection()?.addRange(range);
      }
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className={cn("inline-flex max-w-full items-center gap-3 rounded-[var(--radius-button)] bg-surface py-1 pr-1 pl-4 shadow-[inset_0_0_0_1px_var(--border)]", className)}>
      <span id={id} className="font-display text-[1.25rem] leading-none font-medium tracking-[-0.01em] whitespace-nowrap tnum text-ink select-all">
        {shown}
      </span>
      <button
        type="button"
        onClick={copyNumber}
        aria-label={`Kopier ${label.toLowerCase()}`}
        data-event="contribute_copy"
        data-way={way}
        className={cn(
          "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-[calc(var(--radius-button)-2px)] px-3.5 text-[14px] font-medium transition-colors duration-150",
          copied ? "bg-success-surface text-success" : "text-ink hover:bg-sunken",
        )}
      >
        <span aria-hidden className="relative size-4">
          <Copy className={cn("absolute inset-0 size-4 transition-[opacity,transform] duration-200 motion-reduce:transition-none", copied && "scale-50 opacity-0")} />
          <Check className={cn("absolute inset-0 size-4 transition-[opacity,transform] duration-200 motion-reduce:transition-none", !copied && "scale-50 opacity-0")} />
        </span>
        {copied ? "Kopiert" : "Kopier"}
      </button>
      <span role="status" className="sr-only">
        {copied ? `${label} er kopiert.` : ""}
      </span>
    </div>
  );
}
