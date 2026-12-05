import type { SectionId, SectionMeta } from "./types";

/**
 * Section order and titles. The order follows biodata convention: the person,
 * then the family, then education and work, then character and expectations.
 * Reorder or remove entries here to change both the website and the PDF.
 */
export const SECTIONS: readonly SectionMeta[] = [
  { id: "personal", title: "Personal Details", titleBn: "ব্যক্তিগত তথ্য", navLabel: "Personal" },
  { id: "family", title: "Family Background", titleBn: "পারিবারিক তথ্য", navLabel: "Family" },
  { id: "education", title: "Education", titleBn: "শিক্ষাগত যোগ্যতা", navLabel: "Education" },
  { id: "profession", title: "Profession", titleBn: "পেশাগত তথ্য", navLabel: "Profession" },
  { id: "lifestyle", title: "Interests & Values", titleBn: "আগ্রহ ও মূল্যবোধ", navLabel: "Interests" },
  // Partner Preferences is turned off. To show it again, restore:
  // { id: "preferences", title: "Partner Preferences", titleBn: "জীবনসঙ্গীর প্রত্যাশা", navLabel: "Preferences" },
  // The open letter is turned off. To show it again, restore:
  // {
  //   id: "letter",
  //   title: "A Letter to My Future Wife",
  //   titleBn: "ভবিষ্যৎ জীবনসঙ্গিনীর প্রতি",
  //   navLabel: "Letter",
  // },
  { id: "contact", title: "Contact", titleBn: "যোগাযোগ", navLabel: "Contact" },
] as const satisfies readonly SectionMeta[];

export const sectionById = (id: SectionId): SectionMeta => {
  const meta = SECTIONS.find((s) => s.id === id);
  if (!meta) throw new Error(`Unknown section: ${id}`);
  return meta;
};
