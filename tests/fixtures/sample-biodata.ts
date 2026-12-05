/**
 * TEST FIXTURE ONLY: entirely fictional values, used to stress-test layouts
 * (website and PDF) with every field filled in. Never imported by the app.
 */
import type { Biodata } from "@/data/types";
import { biodata } from "@/data/biodata";

export const sampleBiodata: Biodata = {
  ...biodata,
  identity: {
    ...biodata.identity,
    introduction:
      "Sample introduction used for layout testing. It is deliberately a little longer than a typical introduction so that the cover composition is tested against generous copy without overflowing its frame.",
  },
  personal: {
    details: biodata.personal.details.map((d) =>
      typeof d.value === "object" && d.value?.kind === "pending"
        ? { ...d, value: `Sample ${d.label.toLowerCase()}` }
        : d,
    ),
  },
  family: {
    summary:
      "Sample family summary. A close-knit family that values education, honesty and respect for elders; this paragraph exists only to test typesetting across a few lines.",
    parents: [
      { relation: { en: "Father", bn: "পিতা" }, name: "Sample Father Name", occupation: "Sample occupation, retired" },
      { relation: { en: "Mother", bn: "মাতা" }, name: "Sample Mother Name", occupation: "Sample occupation" },
    ],
    siblings: [
      {
        relation: { en: "Elder brother", bn: "বড় ভাই" },
        name: "Sample Brother",
        occupation: "Sample profession",
        note: "Married",
      },
      {
        relation: { en: "Younger sister", bn: "ছোট বোন" },
        name: "Sample Sister",
        occupation: "Student",
        note: "Unmarried",
      },
      { relation: { en: "Younger brother", bn: "ছোট ভাই" }, name: "Sample Brother Two", occupation: "Student" },
    ],
    details: [
      { label: "Family residence", labelBn: "পারিবারিক বাসস্থান", value: "Sample Area, Dhaka" },
      { label: "Home district", labelBn: "নিজ জেলা", value: "Sample District", valueBn: "নমুনা জেলা" },
    ],
  },
  education: {
    entries: [
      {
        qualification: "Sample Degree (Honours)",
        subject: "Sample Subject",
        institution: "Sample University",
        year: "2018",
        result: "First class",
      },
      {
        qualification: "Higher Secondary Certificate",
        subject: "Science",
        institution: "Sample College",
        year: "2013",
      },
      {
        qualification: "Secondary School Certificate",
        subject: "Science",
        institution: "Sample High School",
        year: "2011",
      },
    ],
    additional: ["Sample certificate one", "Sample certificate two"],
  },
  profession: {
    summary: "Sample professional summary for layout testing across two lines of text in the lead style.",
    details: [
      { label: "Designation", labelBn: "পদবি", value: "Sample Designation" },
      { label: "Work location", labelBn: "কর্মস্থল", value: "Dhaka" },
    ],
  },
  lifestyle: {
    about: "Sample personality paragraph used to test the lead typography in the interests section.",
    interests: ["Reading", "Travelling", "Cooking", "Photography", "Long walks"],
    values: ["Sample value one", "Sample value two, a little longer to test wrapping", "Sample value three"],
    details: [{ label: "Lifestyle", labelBn: "জীবনযাপন", value: "Sample lifestyle description" }],
  },
  preferences: {
    introduction: "Sample preferences introduction for layout testing.",
    details: [
      { label: "Age range", labelBn: "বয়স", value: "Sample range" },
      { label: "Education", labelBn: "শিক্ষাগত যোগ্যতা", value: "Sample education" },
      { label: "Location", labelBn: "অবস্থান", value: "Sample location" },
      {
        label: "Family values",
        labelBn: "পারিবারিক মূল্যবোধ",
        value: "Sample family values, a longer value to test wrapping in the table",
      },
      { label: "Expectations", labelBn: "প্রত্যাশা", value: "Sample expectations" },
    ],
  },
  letter: {
    salutation: "To the sample reader,",
    paragraphs: ["A sample paragraph for layout testing.", "A second sample paragraph."],
    closing: "With regards,",
    signature: "Sample",
  },
  contact: {
    ...biodata.contact,
    contacts: [
      { relation: "Father", name: "Sample Father Name", phone: "+880 1700-000000", whatsapp: true },
      { relation: "Email", email: "sample@example.com" },
    ],
  },
};
