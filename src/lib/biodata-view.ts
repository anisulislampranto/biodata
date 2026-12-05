import type {
  Biodata,
  ContactEntry,
  DetailItem,
  EducationEntry,
  FamilyMember,
  Field,
  Pending,
  SectionId,
  SectionMeta,
} from "@/data/types";
import { SECTIONS } from "@/data/sections";

/**
 * Turns raw biodata into exactly what should be rendered.
 *
 * - Published mode: pending and empty values are removed, then empty groups and
 *   empty sections are removed too, so nothing unknown is ever shown.
 * - Draft mode: pending values are kept as explicit "to be added" slots.
 *
 * Both the website and the PDF render from this view, which keeps them in step.
 */

export type Slot<T = string> = { readonly kind: "value"; readonly value: T } | Pending;

export const isPending = (v: unknown): v is Pending =>
  typeof v === "object" && v !== null && (v as { kind?: unknown }).kind === "pending";

const isBlank = (v: unknown) =>
  v === null || v === undefined || (typeof v === "string" && v.trim() === "") || (Array.isArray(v) && v.length === 0);

export function resolve<T>(field: Field<T>, draft: boolean): Slot<T> | null {
  if (isPending(field)) return draft ? field : null;
  if (isBlank(field)) return null;
  return { kind: "value", value: field as T };
}

export interface RowView {
  readonly label: string;
  readonly labelBn?: string;
  readonly value: Slot;
  readonly valueBn?: string;
}

export interface PersonView {
  readonly relation: string;
  readonly relationBn?: string;
  readonly name: Slot | null;
  readonly occupation: Slot | null;
  readonly note: Slot | null;
}

export interface EducationView {
  readonly qualification: Slot | null;
  readonly subject: Slot | null;
  readonly institution: Slot | null;
  readonly year: Slot | null;
  readonly result: Slot | null;
}

export interface ContactView {
  readonly relation: string;
  readonly name: Slot | null;
  readonly email: Slot | null;
  readonly linkedin: Slot | null;
  /** Each number once, with the ways it can be reached. */
  readonly numbers: readonly ContactNumber[];
}

export interface ContactNumber {
  readonly number: Slot;
  readonly call: boolean;
  readonly whatsapp: boolean;
}

export interface RelativeGroupView {
  readonly title: string;
  readonly titleBn: string | null;
  readonly note: Slot | null;
  readonly members: PersonView[];
}

export interface SectionContent {
  personal: { rows: RowView[] };
  family: {
    summary: Slot | null;
    parents: PersonView[];
    siblings: PersonView[] | Pending | null;
    /** "Brothers", "Sisters" or "Brothers & Sisters", matching who is listed. */
    siblingsHeading: { en: string; bn: string };
    relatives: RelativeGroupView[];
    rows: RowView[];
  };
  education: { entries: EducationView[]; additional: Slot<readonly string[]> | null };
  profession: { summary: Slot | null; rows: RowView[] };
  lifestyle: {
    about: Slot | null;
    interests: Slot<readonly string[]> | null;
    values: Slot<readonly string[]> | null;
    rows: RowView[];
  };
  preferences: { introduction: Slot | null; rows: RowView[] };
  letter: {
    salutation: Slot | null;
    paragraphs: Slot<readonly string[]> | null;
    closing: Slot | null;
    signature: Slot | null;
  };
  contact: { message: string; signOff: string; fallbackNote: string; contacts: ContactView[] };
}

export interface VisibleSection extends SectionMeta {
  /** Two-digit position among visible sections, e.g. "03". */
  readonly number: string;
}

export interface BiodataView {
  readonly draft: boolean;
  readonly identity: Biodata["identity"];
  readonly portrait: Biodata["portrait"];
  readonly sections: readonly VisibleSection[];
  /** Placeholders still showing in visible sections (always 0 when published). */
  readonly pendingCount: number;
  readonly content: SectionContent;
  /** Facts for the hero and the PDF cover: only provided values. */
  readonly keyFacts: readonly { label: string; value: string }[];
}

const rows = (items: readonly DetailItem[], draft: boolean): RowView[] =>
  items.flatMap((item) => {
    const value = resolve(item.value, draft);
    return value ? [{ label: item.label, labelBn: item.labelBn, value, valueBn: item.valueBn }] : [];
  });

const person = (m: FamilyMember, draft: boolean): PersonView | null => {
  const view: PersonView = {
    relation: m.relation.en,
    relationBn: m.relation.bn,
    name: resolve(m.name, draft),
    occupation: resolve(m.occupation, draft),
    note: resolve(m.note, draft),
  };
  return view.name || view.occupation || view.note ? view : null;
};

const education = (e: EducationEntry, draft: boolean): EducationView | null => {
  const view: EducationView = {
    qualification: resolve(e.qualification, draft),
    subject: resolve(e.subject, draft),
    institution: resolve(e.institution, draft),
    year: resolve(e.year, draft),
    result: resolve(e.result, draft),
  };
  // A published entry needs at least a qualification or an institution.
  return view.qualification || view.institution ? view : null;
};

const contact = (c: ContactEntry, draft: boolean): ContactView | null => {
  const phone = resolve(c.phone, draft);
  const whatsapp = typeof c.whatsapp === "boolean" ? null : resolve(c.whatsapp, draft);
  const numbers: ContactNumber[] = [];
  if (phone) numbers.push({ number: phone, call: true, whatsapp: c.whatsapp === true });
  if (whatsapp) numbers.push({ number: whatsapp, call: false, whatsapp: true });
  const view: ContactView = {
    relation: c.relation,
    name: resolve(c.name, draft),
    email: resolve(c.email, draft),
    linkedin: resolve(c.linkedin, draft),
    numbers,
  };
  // A contact without a way to reach anyone is not worth showing.
  return view.numbers.length || view.email || view.linkedin ? view : null;
};

const digits = (phone: string) => phone.replace(/[^\d+]/g, "");
/** "+880 1885-837744" → "tel:+8801885837744" */
export const telHref = (phone: string) => `tel:${digits(phone)}`;
/** "+880 1885-837744" → "https://wa.me/8801885837744" (opens a WhatsApp chat). */
export const whatsappHref = (phone: string) => `https://wa.me/${digits(phone).replace(/^\+/, "")}`;

const nonNull = <T>(xs: (T | null)[]): T[] => xs.filter((x): x is T => x !== null);

function hasContent(id: SectionId, c: SectionContent): boolean {
  switch (id) {
    case "personal":
      return c.personal.rows.length > 0;
    case "family": {
      const f = c.family;
      return Boolean(f.summary || f.parents.length || f.siblings || f.relatives.length || f.rows.length);
    }
    case "education":
      return c.education.entries.length > 0 || Boolean(c.education.additional);
    case "profession":
      return Boolean(c.profession.summary) || c.profession.rows.length > 0;
    case "lifestyle": {
      const l = c.lifestyle;
      return Boolean(l.about || l.interests || l.values || l.rows.length);
    }
    case "preferences":
      return Boolean(c.preferences.introduction) || c.preferences.rows.length > 0;
    case "letter":
      return Boolean(c.letter.paragraphs);
    case "contact":
      // Always present: it carries the closing message and the download.
      return true;
  }
}

function siblingsHeading(siblings: PersonView[] | Pending | null): { en: string; bn: string } {
  const relations = Array.isArray(siblings) ? siblings.map((s) => s.relation.toLowerCase()) : [];
  const brothers = relations.length > 0 && relations.every((r) => r.includes("brother"));
  const sisters = relations.length > 0 && relations.every((r) => r.includes("sister"));
  if (brothers) return { en: "Brothers", bn: "ভাই" };
  if (sisters) return { en: "Sisters", bn: "বোন" };
  return { en: "Brothers & Sisters", bn: "ভাইবোন" };
}

export function buildBiodataView(data: Biodata, { draft }: { draft: boolean }): BiodataView {
  const siblingsField = data.family.siblings;
  let siblings: PersonView[] | Pending | null;
  if (isPending(siblingsField)) siblings = draft ? siblingsField : null;
  else if (!siblingsField || siblingsField.length === 0) siblings = null;
  else siblings = nonNull(siblingsField.map((s) => person(s, draft)));
  if (Array.isArray(siblings) && siblings.length === 0) siblings = null;

  const content: SectionContent = {
    personal: { rows: rows(data.personal.details, draft) },
    family: {
      summary: resolve(data.family.summary, draft),
      parents: nonNull(data.family.parents.map((p) => person(p, draft))),
      siblings,
      siblingsHeading: siblingsHeading(siblings),
      relatives: (data.family.relatives ?? []).flatMap((g) => {
        const members = nonNull(g.members.map((m) => person(m, draft)));
        // A group with nobody to show is left out entirely.
        return members.length
          ? [{ title: g.title.en, titleBn: g.title.bn ?? null, note: resolve(g.note, draft), members }]
          : [];
      }),
      rows: rows(data.family.details, draft),
    },
    education: {
      entries: nonNull(data.education.entries.map((e) => education(e, draft))),
      additional: resolve(data.education.additional, draft),
    },
    profession: {
      summary: resolve(data.profession.summary, draft),
      rows: rows(data.profession.details, draft),
    },
    lifestyle: {
      about: resolve(data.lifestyle.about, draft),
      interests: resolve(data.lifestyle.interests, draft),
      values: resolve(data.lifestyle.values, draft),
      rows: rows(data.lifestyle.details, draft),
    },
    preferences: {
      introduction: resolve(data.preferences.introduction, draft),
      rows: rows(data.preferences.details, draft),
    },
    letter: {
      salutation: resolve(data.letter?.salutation, draft),
      paragraphs: resolve(data.letter?.paragraphs, draft),
      closing: resolve(data.letter?.closing, draft),
      signature: resolve(data.letter?.signature, draft),
    },
    contact: {
      message: data.contact.message,
      signOff: data.contact.signOff,
      fallbackNote: data.contact.fallbackNote,
      contacts: nonNull(data.contact.contacts.map((c) => contact(c, draft))),
    },
  };

  const sections = SECTIONS.filter((s) => hasContent(s.id, content)).map((s, i) => ({
    ...s,
    number: String(i + 1).padStart(2, "0"),
  }));

  const keyFactLabels = ["Height", "Weight", "Marital status", "Current location"];
  const keyFacts = keyFactLabels.flatMap((label) => {
    const item = data.personal.details.find((d) => d.label === label);
    const v = item ? resolve(item.value, false) : null;
    return v && v.kind === "value" ? [{ label, value: v.value }] : [];
  });

  return {
    draft,
    identity: data.identity,
    portrait: data.portrait,
    sections,
    pendingCount: sections.reduce((n, s) => n + countPending(content[s.id]), 0),
    content,
    keyFacts,
  };
}

/** Counts pending markers anywhere inside a value. */
function countPending(value: unknown): number {
  if (isPending(value)) return 1;
  if (Array.isArray(value)) return value.reduce((n: number, v) => n + countPending(v), 0);
  if (value && typeof value === "object") return Object.values(value).reduce((n: number, v) => n + countPending(v), 0);
  return 0;
}
