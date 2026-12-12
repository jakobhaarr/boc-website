"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { saveVippsNumber } from "@/app/actions";
import { announceChange } from "@/components/public/live-refresh";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { CONTRIBUTE_HREF, normalizeVippsNumber } from "@/lib/contribute";

/**
 * The club's Vippsnummer for Tæpp for laget (Club.vippsNumber), on Innstillinger. Shown on «Sånn kan du bidra» with a button
 * that copies it; empty, the page says to find the club in Vipps. The server checks it again (`saveVippsNumber`).
 */
export function VippsNumberForm({ initial }: { initial?: string }) {
  const router = useRouter();
  const [value, setValue] = useState(initial ?? "");
  const [pending, start] = useTransition();
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const checked = normalizeVippsNumber(value);
  const dirty = (checked.ok ? (checked.value ?? "") : value) !== (initial ?? "");

  const save = () =>
    start(async () => {
      setMessage(null);
      const res = await saveVippsNumber(value);
      if (!res.ok) return setMessage({ ok: false, text: res.error });
      const next = normalizeVippsNumber(value);
      setValue(next.ok ? (next.value ?? "") : value);
      setMessage({ ok: true, text: next.ok && next.value ? "Lagret. Nummeret står nå på Sånn kan du bidra." : "Fjernet. Siden ber folk finne klubben i Vipps." });
      announceChange();
      router.refresh();
    });

  return (
    <form
      className="grid gap-3 px-4 py-4 sm:px-5"
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      <Field
        label="Vippsnummer for Tæpp for laget"
        htmlFor="vipps-nummer"
        optional
        error={!checked.ok ? checked.error : undefined}
        hint={
          <>
            Står på{" "}
            <a href={CONTRIBUTE_HREF} target="_blank" rel="noreferrer" className="link">
              Sånn kan du bidra
            </a>{" "}
            med en knapp som kopierer det. Bruk nummeret fra klubbens avtale med Vipps. Uten nummer ber siden folk finne klubben i Vipps.
          </>
        }
      >
        <Input
          id="vipps-nummer"
          inputMode="numeric"
          autoComplete="off"
          maxLength={12}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setMessage(null);
          }}
          aria-invalid={!checked.ok || undefined}
        />
      </Field>
      <div className="flex items-center gap-3">
        <Button type="submit" size="sm" disabled={pending || !dirty || !checked.ok}>
          {pending ? "Lagrer …" : "Lagre"}
        </Button>
        {message && (
          <p role="status" className={message.ok ? "t-small text-success" : "t-small text-danger"}>
            {message.text}
          </p>
        )}
      </div>
    </form>
  );
}
