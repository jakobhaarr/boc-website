import { describe, expect, it } from "vitest";
import { unsavedRegistry } from "../unsaved-changes";

describe("unsaved changes on an open page", () => {
  it("holds live refresh and asks before leaving while a form has changes", () => {
    const page = unsavedRegistry();
    expect(page.any()).toBe(false);
    expect(page.askBeforeLeaving()).toBe(false);
    const release = page.hold();
    expect(page.any()).toBe(true);
    expect(page.askBeforeLeaving()).toBe(true);
    release();
    expect(page.any()).toBe(false);
    expect(page.askBeforeLeaving()).toBe(false);
  });

  it("keeps holding until every form on the page is saved or discarded", () => {
    const page = unsavedRegistry();
    const text = page.hold();
    const film = page.hold();
    text();
    expect(page.any()).toBe(true);
    film();
    expect(page.any()).toBe(false);
  });

  it("does not ask «Vil du forlate siden?» on the reload after a save", () => {
    const page = unsavedRegistry();
    page.hold();
    page.saved();
    expect(page.askBeforeLeaving()).toBe(false);
    // Still nothing refreshed under the form while it reloads.
    expect(page.any()).toBe(true);
  });

  it("releasing twice is harmless", () => {
    const page = unsavedRegistry();
    const release = page.hold();
    const other = page.hold();
    release();
    release();
    expect(page.any()).toBe(true);
    other();
    expect(page.any()).toBe(false);
  });
});
