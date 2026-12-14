import { describe, expect, it } from "vitest";
import { photoAnswersProblem, type PhotoAnswers } from "../photo-meta";

/** A picture of people with everything answered. */
const answered = (over: Partial<PhotoAnswers> = {}): PhotoAnswers => ({
  photographer: true,
  asksPeople: true,
  tagged: 1,
  noPeople: false,
  withoutConsent: [],
  covered: 0,
  drawn: 0,
  consent: true,
  ...over,
});

describe("photoAnswersProblem", () => {
  it("lets a fully answered picture through", () => {
    expect(photoAnswersProblem(answered())).toBeNull();
  });

  it("asks who took it first", () => {
    expect(photoAnswersProblem(answered({ photographer: false, tagged: 0, consent: false }))).toBe("Velg hvem som tok bildet.");
  });

  it("names the people without consent", () => {
    expect(photoAnswersProblem(answered({ withoutConsent: ["Kari Nordmann", "Ola Nordmann"] }))).toMatch(/^Kari Nordmann, Ola Nordmann har ikke samtykket/);
  });

  it("wants a box for every person to be covered up", () => {
    expect(photoAnswersProblem(answered({ covered: 2, drawn: 1 }))).toBe("Dra en boks over hver person som skal sladdes.");
    expect(photoAnswersProblem(answered({ covered: 2, drawn: 2 }))).toBeNull();
  });

  it("wants someone ticked, or «ingen kan kjennes igjen»", () => {
    expect(photoAnswersProblem(answered({ tagged: 0 }))).toMatch(/^Si hvem som er med på bildet/);
    expect(photoAnswersProblem(answered({ tagged: 0, noPeople: true, consent: false }))).toBeNull();
  });

  it("wants the consent confirmed unless nobody can be recognised", () => {
    expect(photoAnswersProblem(answered({ consent: false }))).toMatch(/^Bekreft at alle som kan kjennes igjen/);
  });

  it("asks nobody about people in a picture of a place, only to confirm it may be used", () => {
    const place = answered({ asksPeople: false, tagged: 0 });
    expect(photoAnswersProblem(place)).toBeNull();
    expect(photoAnswersProblem({ ...place, consent: false })).toBe("Bekreft at bildet kan brukes på nettsiden.");
  });
});
