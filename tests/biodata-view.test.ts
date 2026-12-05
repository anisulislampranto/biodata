import { describe, expect, it } from "vitest";
import { biodata, pending } from "@/data/biodata";
import { SECTIONS } from "@/data/sections";
import type { Biodata } from "@/data/types";
import { buildBiodataView, isPending, resolve, telHref, whatsappHref } from "@/lib/biodata-view";
import { sampleBiodata } from "./fixtures/sample-biodata";

/** Walks any value and collects every pending marker inside it. */
function findPending(value: unknown, found: string[] = []): string[] {
  if (isPending(value)) found.push(value.label);
  else if (Array.isArray(value)) value.forEach((v) => findPending(v, found));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => findPending(v, found));
  return found;
}

describe("resolve", () => {
  it("drops pending values when published and keeps them in draft", () => {
    const p = pending("Father's name");
    expect(resolve(p, false)).toBeNull();
    expect(resolve(p, true)).toEqual(p);
  });

  it("treats blank strings and empty lists as absent", () => {
    expect(resolve("   ", true)).toBeNull();
    expect(resolve([], true)).toBeNull();
    expect(resolve(null, true)).toBeNull();
    expect(resolve(undefined, true)).toBeNull();
  });

  it("wraps provided values", () => {
    expect(resolve("Dhaka", false)).toEqual({ kind: "value", value: "Dhaka" });
  });
});

describe("published view of the real biodata", () => {
  const view = buildBiodataView(biodata, { draft: false });

  it("never contains a pending placeholder", () => {
    expect(findPending(view.content)).toEqual([]);
    expect(findPending(view.keyFacts)).toEqual([]);
  });

  it("shows only the facts that were actually provided", () => {
    const labels = view.content.personal.rows.map((r) => r.label);
    expect(labels).toEqual(
      expect.arrayContaining([
        "Full name",
        "Height",
        "Marital status",
        "Nationality",
        "Current location",
        "Profession",
        "Languages",
        "Date of birth",
        "Religion",
        "Blood group",
      ]),
    );
    // Rows whose value is still pending in biodata.ts are left out.
    const pendingLabels = biodata.personal.details.filter((d) => isPending(d.value)).map((d) => d.label);
    for (const label of pendingLabels) expect(labels).not.toContain(label);
  });

  it("hides sections that have nothing to show yet, and always keeps the closing", () => {
    const ids = view.sections.map((s) => s.id);
    expect(ids).toContain("personal");
    expect(ids).toContain("contact");
    expect(ids).toContain("family");
    expect(ids).not.toContain("preferences");
  });

  it("titles the siblings group by who is listed", () => {
    expect(view.content.family.siblingsHeading).toEqual({ en: "Brothers", bn: "ভাই" });
    const mixed = buildBiodataView(sampleBiodata, { draft: false });
    expect(mixed.content.family.siblingsHeading.en).toBe("Brothers & Sisters");
  });

  it("keeps the letter out while its section is turned off", () => {
    expect(view.sections.map((s) => s.id)).not.toContain("letter");
  });

  it("shows relative groups and drops empty ones", () => {
    expect(view.content.family.relatives.map((g) => g.title)).toEqual(["Paternal grandparents", "Paternal uncles"]);
    expect(view.content.family.relatives[1].members).toHaveLength(3);
    const empty = buildBiodataView(
      {
        ...biodata,
        family: {
          ...biodata.family,
          relatives: [
            { title: { en: "Maternal uncles" }, members: [{ relation: { en: "Uncle" }, name: pending("x") }] },
          ],
        },
      },
      { draft: false },
    );
    expect(empty.content.family.relatives).toEqual([]);
  });

  it("shows the parents whose details were provided", () => {
    const parents = view.content.family.parents;
    expect(parents.map((p) => p.relation)).toEqual(["Father", "Mother"]);
    expect(parents[0].name).toEqual({ kind: "value", value: "Habibur Rahman" });
    expect(parents[1].name).toEqual({ kind: "value", value: "Shahnaz Parvin" });
  });

  it("numbers visible sections consecutively", () => {
    expect(view.sections.map((s) => s.number)).toEqual(view.sections.map((_, i) => String(i + 1).padStart(2, "0")));
  });

  it("keeps the identity complete", () => {
    expect(view.identity.name.en).toBe("Anisul Islam");
    expect(view.identity.name.bn).toBe("আনিসুল ইসলাম");
    expect(view.identity.profession).toBe("Software Developer");
  });
});

describe("draft view of the real biodata", () => {
  const view = buildBiodataView(biodata, { draft: true });

  it("counts only placeholders in visible sections", () => {
    // Partner Preferences is all placeholders but turned off, so nothing counts.
    expect(view.pendingCount).toBe(0);
    const withGap = { ...biodata, family: { ...biodata.family, summary: pending("Family summary") } };
    expect(buildBiodataView(withGap, { draft: true }).pendingCount).toBe(1);
  });

  it("shows every section, with pending slots marked", () => {
    expect(view.sections.map((s) => s.id)).toEqual(SECTIONS.map((s) => s.id));
    const withGap = { ...biodata, family: { ...biodata.family, summary: pending("Family summary") } };
    expect(findPending(buildBiodataView(withGap, { draft: true }).content)).toContain("Family summary");
  });
});

describe("fully populated biodata", () => {
  const view = buildBiodataView(sampleBiodata, { draft: false });

  it("shows all sections in biodata order", () => {
    expect(view.sections.map((s) => s.id)).toEqual([
      "personal",
      "family",
      "education",
      "profession",
      "lifestyle",
      "contact",
    ]);
  });

  it("keeps family members, siblings and contacts", () => {
    expect(view.content.family.parents).toHaveLength(2);
    expect(Array.isArray(view.content.family.siblings) && view.content.family.siblings).toHaveLength(3);
    expect(view.content.contact.contacts).toHaveLength(2);
  });
});

describe("edge cases", () => {
  const withOverrides = (patch: Partial<Biodata>): Biodata => ({ ...biodata, ...patch });

  it("omits a contact that has no way to reach anyone", () => {
    const view = buildBiodataView(
      withOverrides({ contact: { ...biodata.contact, contacts: [{ relation: "Father", name: "Someone" }] } }),
      { draft: false },
    );
    expect(view.content.contact.contacts).toEqual([]);
  });

  it("lists each number once with its call and WhatsApp options", () => {
    const build = (whatsapp: boolean | string) =>
      buildBiodataView(
        withOverrides({
          contact: { ...biodata.contact, contacts: [{ relation: "Father", phone: "+880 1", whatsapp }] },
        }),
        { draft: false },
      ).content.contact.contacts[0].numbers;
    const n = (value: string, call: boolean, whatsapp: boolean) => ({
      number: { kind: "value", value },
      call,
      whatsapp,
    });
    expect(build(true)).toEqual([n("+880 1", true, true)]);
    expect(build(false)).toEqual([n("+880 1", true, false)]);
    expect(build("+880 2")).toEqual([n("+880 1", true, false), n("+880 2", false, true)]);
    expect(whatsappHref("+880 1885-837744")).toBe("https://wa.me/8801885837744");
    expect(telHref("+880 1885-837744")).toBe("tel:+8801885837744");
  });

  it("keeps a contact reachable only through LinkedIn", () => {
    const view = buildBiodataView(
      withOverrides({
        contact: { ...biodata.contact, contacts: [{ relation: "Self", linkedin: "https://www.linkedin.com/in/x/" }] },
      }),
      { draft: false },
    );
    expect(view.content.contact.contacts).toHaveLength(1);
  });

  it("omits an education entry without qualification or institution", () => {
    const view = buildBiodataView(
      withOverrides({
        education: { entries: [{ qualification: null, institution: null, year: "2020" }], additional: null },
      }),
      { draft: false },
    );
    expect(view.sections.map((s) => s.id)).not.toContain("education");
  });

  it("treats an empty sibling list as absent", () => {
    const view = buildBiodataView(withOverrides({ family: { ...sampleBiodata.family, siblings: [] } }), {
      draft: false,
    });
    expect(view.content.family.siblings).toBeNull();
  });
});
