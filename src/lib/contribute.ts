import type { Club, ContributeStep, ContributeWay } from "./types";

/** Where «Sånn kan du bidra» lives: a page under Om klubben, as its breadcrumb and the header say. */
export const CONTRIBUTE_HREF = "/om-klubben/bidra";

/** The ways the club shows on «Sånn kan du bidra» (Club.contribute). None: no page, and nothing links to it. */
export function contributeWays(club: Club): ContributeWay[] {
  return club.contribute?.ways ?? [];
}

export const hasContributePage = (club: Club) => contributeWays(club).length > 0;

/** A number the visitor needs in a step: as shown, as copied (digits only, so it pastes into a search) and what it is. */
export interface StepNumber {
  shown: string;
  copy: string;
  /** What is copied, for the button's label and the announcement («Organisasjonsnummeret er kopiert»). */
  label: string;
}

const NUMBER_LABEL: Record<NonNullable<ContributeStep["number"]>, string> = {
  orgNumber: "Organisasjonsnummeret",
  vippsNumber: "Vippsnummeret",
};

/**
 * A step as it is shown: `{nummer}` filled in from the club's data when the number is known, with the number to copy, or
 * the step's `withoutNumber` when it is not (the Vippsnummer until a club administrator has set it). A number is never
 * made up here.
 */
export function stepView(step: ContributeStep, club: Club): { text: string; number?: StepNumber } {
  if (!step.number) return { text: step.text };
  const shown = (step.number === "orgNumber" ? club.orgNumber : club.vippsNumber)?.trim();
  if (!shown) return { text: step.withoutNumber ?? step.text.replace(/[\s,]*\{nummer\}/, "") };
  // Non-breaking spaces inside the number, so «984 061 501» never breaks over two lines.
  return {
    text: step.text.replace("{nummer}", shown.replace(/ /g, " ")),
    number: { shown, copy: shown.replace(/\D/g, ""), label: NUMBER_LABEL[step.number] },
  };
}

/**
 * The Vippsnummer as a club administrator types it: spaces and a leading «#» are dropped, and what is left must be 3 to 7
 * digits (Vipps' numbers for organisations are digits, such as 1896 or 860079). Empty takes the number away. Shared by the
 * form and the server action, which is the check that counts.
 */
export function normalizeVippsNumber(input: string): { ok: true; value?: string } | { ok: false; error: string } {
  const value = input.replace(/[\s#]/g, "");
  if (!value) return { ok: true };
  if (!/^\d{3,7}$/.test(value)) return { ok: false, error: "Vippsnummeret skal bare ha sifre, som regel fire til seks." };
  return { ok: true, value };
}

/** Whether any way asks for the Vippsnummer, so admin offers the field only to a club that uses it. */
export const usesVippsNumber = (club: Club) => contributeWays(club).some((w) => w.steps?.some((s) => s.number === "vippsNumber"));
