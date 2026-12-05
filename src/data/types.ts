/**
 * Content model for the biodata.
 *
 * Every piece of personal information lives in `src/data/biodata.ts` and is
 * typed here. Website sections and the PDF document both read from that single
 * source, so a change made there appears everywhere.
 */

/**
 * Marks a value that has not been provided yet.
 *
 * Pending values are never rendered as facts. They are hidden on the published
 * site and in the PDF, and appear as clearly marked "to be added" slots only in
 * draft mode (see `src/config/site.ts`).
 */
export interface Pending {
  readonly kind: "pending";
  /** What is missing, e.g. "Father's name". Shown only in draft mode. */
  readonly label: string;
}

/** A value that is either provided, explicitly pending, or omitted. */
export type Field<T = string> = T | Pending | null | undefined;

/** Text in English with an optional Bangla rendering. */
export interface BilingualText {
  readonly en: string;
  readonly bn?: string;
}

/** One "Label : Value" row, the classic unit of a biodata. */
export interface DetailItem {
  readonly label: string;
  readonly labelBn?: string;
  readonly value: Field;
  /** Optional value in Bangla script, shown beneath the English value. */
  readonly valueBn?: string;
}

export interface Portrait {
  /** Path inside `/public`, e.g. "/portrait/anisul.jpg". `null` until supplied. */
  readonly src: string | null;
  readonly alt: string;
  /** Intrinsic pixel size of the supplied image. */
  readonly width: number;
  readonly height: number;
  /** CSS object-position, used to keep the face well placed in the frame. */
  readonly focus?: string;
}

export interface FamilyMember {
  readonly relation: BilingualText;
  readonly name: Field;
  readonly occupation?: Field;
  /** Short additional note, e.g. "Retired" or "Married, lives in Chattogram". */
  readonly note?: Field;
}

/** A group of relatives beyond parents and siblings, e.g. paternal uncles. */
export interface RelativeGroup {
  readonly title: BilingualText;
  /** One short line shown under the title, e.g. where the father fits in. */
  readonly note?: Field;
  readonly members: readonly FamilyMember[];
}

export interface EducationEntry {
  readonly qualification: Field;
  readonly subject?: Field;
  readonly institution: Field;
  readonly year?: Field;
  readonly result?: Field;
}

export interface ContactEntry {
  /** Who to contact, e.g. "Father" or "Elder brother". */
  readonly relation: string;
  readonly name?: Field;
  readonly phone?: Field;
  readonly email?: Field;
  /**
   * WhatsApp: `true` if the phone number above is on WhatsApp, or a different
   * number that is.
   */
  readonly whatsapp?: boolean | Field;
  /** Full LinkedIn profile URL, e.g. "https://www.linkedin.com/in/your-name". */
  readonly linkedin?: Field;
}

export interface Biodata {
  readonly identity: {
    readonly name: Required<BilingualText>;
    /** Short form used in compact places such as the header. */
    readonly shortName: string;
    /** Single Bangla letter, used large and faint as a background watermark. */
    readonly monogram: string;
    readonly profession: string;
    readonly location: string;
    /** Opening paragraph in the hero and on the PDF cover. */
    readonly introduction: string;
  };
  readonly portrait: Portrait;
  readonly personal: {
    readonly details: readonly DetailItem[];
  };
  readonly family: {
    readonly summary: Field;
    readonly parents: readonly FamilyMember[];
    readonly siblings: Field<readonly FamilyMember[]>;
    /** Uncles, aunts and other relatives, shown after siblings. */
    readonly relatives?: readonly RelativeGroup[];
    readonly details: readonly DetailItem[];
  };
  readonly education: {
    readonly entries: readonly EducationEntry[];
    readonly additional: Field<readonly string[]>;
  };
  readonly profession: {
    readonly summary: Field;
    readonly details: readonly DetailItem[];
  };
  readonly lifestyle: {
    readonly about: Field;
    readonly interests: Field<readonly string[]>;
    readonly values: Field<readonly string[]>;
    readonly details: readonly DetailItem[];
  };
  readonly preferences: {
    readonly introduction: Field;
    readonly details: readonly DetailItem[];
  };
  /** An open letter to a future spouse, shown before the contact section. */
  readonly letter?: {
    /** e.g. "To my future wife," */
    readonly salutation: Field;
    readonly paragraphs: Field<readonly string[]>;
    /** e.g. "With sincerity and hope," */
    readonly closing: Field;
    readonly signature: Field;
  };
  readonly contact: {
    readonly message: string;
    readonly contacts: readonly ContactEntry[];
    readonly signOff: string;
    /** Shown in place of contact details when none are configured. */
    readonly fallbackNote: string;
  };
}

export type SectionId =
  "personal" | "family" | "education" | "profession" | "lifestyle" | "preferences" | "letter" | "contact";

export interface SectionMeta {
  readonly id: SectionId;
  readonly title: string;
  readonly titleBn: string;
  /** Short label for navigation. */
  readonly navLabel: string;
}
