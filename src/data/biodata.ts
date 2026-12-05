import type { Biodata, Pending } from "./types";

/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THE BIODATA — single source of truth for the website and the PDF.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 *  How to edit
 *  • Replace a `pending("…")` with the real value, e.g.
 *        name: "Habibur Rahman"   →   name: "Md. Example Rahman"
 *  • Pending values are NEVER shown as facts. On the published site and in the
 *    PDF they are simply left out; a section with nothing filled in is hidden.
 *    Run `npm run dev` to see every pending slot marked "to be added".
 *  • To drop a row entirely, delete it from its list.
 *  • After editing, run `npm run assets` to regenerate the PDF and preview image
 *    (this also happens automatically on `npm run build`).
 *
 *  Privacy
 *  • Everything in this file is published with the site and the PDF. Only fill
 *    in contact details you are comfortable sharing with anyone who has the link.
 */

/** Marks information that has not been provided yet. */
export const pending = (label: string): Pending => ({ kind: "pending", label });

export const biodata: Biodata = {
  identity: {
    name: { en: "Anisul Islam", bn: "আনিসুল ইসলাম" },
    shortName: "Anisul",
    monogram: "আ",
    profession: "Software Developer",
    location: "Dhaka, Bangladesh",
    introduction:
      "I am Anisul Islam, a software developer living in Dhaka. This biodata has been prepared so that you and your family can come to know me and my family.",
  },

  portrait: {
    // A photo in /public, with its pixel dimensions. It is shown in a tall
    // (4:5) arch, so a square photo loses a little at the sides. A transparent
    // background is filled with a soft warm tone.
    // Upscaled with Real-ESRGAN, blended with the original to keep skin texture
    // natural. The untouched original is in drafts/ (not published).
    src: "/portrait/anisul-islam.png",
    alt: "Portrait of Anisul Islam",
    width: 1200,
    height: 1200,
    focus: "50% 30%",
  },

  personal: {
    details: [
      { label: "Full name", labelBn: "পূর্ণ নাম", value: "Anisul Islam", valueBn: "আনিসুল ইসলাম" },
      { label: "Nickname", labelBn: "ডাকনাম", value: "Pranto", valueBn: "প্রান্ত" },
      { label: "Date of birth", labelBn: "জন্ম তারিখ", value: "16 September 1998" },
      { label: "Height", labelBn: "উচ্চতা", value: "5′ 11″ (180 cm)" },
      { label: "Weight", labelBn: "ওজন", value: "66 kg" },
      { label: "Marital status", labelBn: "বৈবাহিক অবস্থা", value: "Never married" },
      { label: "Religion", labelBn: "ধর্ম", value: "Islam" },
      { label: "Blood group", labelBn: "রক্তের গ্রুপ", value: "O positive (O+)" },
      { label: "Nationality", labelBn: "জাতীয়তা", value: "Bangladeshi" },
      { label: "Current location", labelBn: "বর্তমান অবস্থান", value: "Dhaka, Bangladesh" },
      { label: "Profession", labelBn: "পেশা", value: "Software Developer" },
      { label: "Languages", labelBn: "ভাষা", value: "Bangla and English" },
    ],
  },

  family: {
    summary:
      "Our family believes in a simple yet meaningful way of life, where mutual respect, understanding and strong relationships come first. We value education, personal growth, honesty and compassion, while remaining connected to our cultural roots and traditions. We believe a happy family is built on love, trust and respect for one another.",
    parents: [
      {
        relation: { en: "Father", bn: "পিতা" },
        name: "Habibur Rahman",
        occupation: "Retired; formerly worked abroad as an expatriate",
      },
      {
        relation: { en: "Mother", bn: "মাতা" },
        name: "Shahnaz Parvin",
        occupation: "Housewife",
      },
    ],
    // Eldest first. Each entry may also take a `note`, e.g. "Married".
    siblings: [
      {
        relation: { en: "Elder brother", bn: "বড় ভাই" },
        name: "Mazharul Islam",
        occupation: "Expatriate, working in Saudi Arabia",
        note: "Married, with two children: Musfirah (4 years 8 months) and Ahiya (8 months)",
      },
      {
        relation: { en: "Middle brother", bn: "মেজো ভাই" },
        name: "Rezaul Islam",
        occupation: "Marine Engineer",
        note: "Married, with two children: Nusaiba Islam (5 years) and Mus'ab Ibne Rezaul (8 months)",
      },
    ],
    // Other relatives, each group shown with its own heading.
    relatives: [
      {
        title: { en: "Paternal grandparents", bn: "দাদা-দাদি" },
        members: [
          { relation: { en: "Grandfather", bn: "দাদা" }, name: "Late Mofiz Uddin Bepari" },
          { relation: { en: "Grandmother", bn: "দাদি" }, name: "Late Rabeya Khatun" },
        ],
      },
      {
        title: { en: "Paternal uncles", bn: "চাচা" },
        note: "My father is the youngest of four brothers.",
        members: [
          {
            relation: { en: "Eldest uncle", bn: "বড় চাচা" },
            name: "Aynal Bepari",
            occupation: "Retired; formerly a businessman",
          },
          {
            relation: { en: "Second uncle", bn: "মেজো চাচা" },
            name: "Abdul Jabbar Bepari",
            occupation: "Retired; formerly a businessman",
          },
          {
            relation: { en: "Third uncle", bn: "সেজো চাচা" },
            name: "Saiful Islam",
            occupation: "Expatriate",
          },
        ],
      },
    ],
    details: [
      { label: "Siblings", labelBn: "ভাইবোন", value: "Three brothers, no sisters; I am the youngest" },
      {
        label: "Family residence",
        labelBn: "পারিবারিক বাসস্থান",
        value: "Village: Dohar Puri, Thana: Dohar, Post Office: Dohar, Dhaka\u00a01330",
      },
      { label: "Home district", labelBn: "নিজ জেলা", value: "Dhaka" },
    ],
  },

  education: {
    // Highest level first.
    entries: [
      {
        qualification: "Undergraduate studies (not completed)",
        subject: "Theatre and Media Studies",
        institution: "Tejgaon College, National University",
      },
      {
        qualification: "Higher Secondary Certificate (HSC)",
        subject: "Science",
        result: "GPA 4.00 (out of 5.00)",
        institution: "Uttara Residential College",
        year: "2017",
      },
      {
        qualification: "Secondary School Certificate (SSC)",
        subject: "Science",
        result: "GPA 4.00 (out of 5.00)",
        institution: "Suterpara Abdul Hamid High School",
        year: "2015",
      },
    ],
    additional: [
      "Next Level AI-Driven Software Engineering Bootcamp, Programming Hero",
      "The MERN Fullstack Guide by Maximilian Schwarzmüller, Udemy",
      "Complete Web Development, Programming Hero",
      "Reactive Accelerator, Learn with Sumit",
      "Think in a Redux Way, Learn with Sumit",
    ],
  },

  profession: {
    // Source: the owner's portfolio site. Kept to what a family would want to
    // know; client and project names are deliberately left out.
    summary:
      "I am a software developer with more than four years of experience building web applications for companies in Germany, the United States and Bangladesh. I currently work remotely from Dhaka for a US-based company, and I care about building software that is secure, fast and reliable.",
    details: [
      { label: "Designation", labelBn: "পদবি", value: "Software Developer" },
      { label: "Organisation", labelBn: "প্রতিষ্ঠান", value: "RemoteIntegrity, LLC (Florida, USA)" },
      { label: "Work arrangement", labelBn: "কর্মস্থল", value: "Remote, from Dhaka" },
      { label: "Experience", labelBn: "অভিজ্ঞতা", value: "4+ years, since 2022" },
      {
        label: "Previously",
        labelBn: "পূর্ববর্তী কর্মস্থল",
        value:
          "Next Level Media, Rajshahi (2025–2026) · 10xMedia GmbH, Germany (2023–2024) · Instream Media GmbH, Germany (2022–2023)",
      },
    ],
  },

  lifestyle: {
    about:
      "I would describe myself as an ambivert: I enjoy good company, and I also value quiet time. I prefer a few genuine connections to many surface-level ones, and authenticity is something I try to live by. I believe a person can only truly love others once they have learned to respect and love themselves. I value a calm, sincere life without unnecessary drama, and I look for honesty, purity of heart and sincerity in every relationship. I tend to follow my heart more than my head, and whatever I do, I do sincerely. I am endlessly curious about the universe, from how our planet works to the far reaches of space, and I love getting lost in science-fiction worlds.",
    interests: [
      "Travelling",
      "Football",
      "Learning new technology",
      "Watching films",
      "Time with friends",
      "Walks on full-moon nights",
      "Enjoying natural beauty",
      "Space and the universe",
      "Cosmology",
      "Our planet Earth",
      "Science-fiction worlds",
    ],
    values: [
      "Authenticity: being genuine rather than putting on a show",
      "Honesty and sincerity in relationships",
      "Self-respect and respect for others",
      "A calm, peaceful home without unnecessary drama",
    ],
    details: [
      {
        label: "Faith",
        labelBn: "ধর্মীয় বিশ্বাস",
        value:
          "I believe in Allah, but I don't claim to be a perfect Muslim. I'll be honest: I don't yet fulfil all my religious duties regularly, including praying salah five times a day. I am sincerely working on this and trying to become a better Muslim day by day, not to appear religious to others, but in the hope of being accepted by Allah.",
      },
      { label: "Lifestyle", labelBn: "জীবনযাপন", value: "Health-conscious; I prefer clean, wholesome food" },
      {
        label: "Habits",
        labelBn: "অভ্যাস",
        value: "I don't drink tea or coffee; when I feel low, I prefer a short power nap",
      },
    ],
  },

  // Not shown: the Partner Preferences section is turned off in src/data/sections.ts.
  preferences: {
    introduction: pending("A few lines about the partner you hope for"),
    details: [
      { label: "Age range", labelBn: "বয়স", value: pending("Preferred age range") },
      { label: "Education", labelBn: "শিক্ষাগত যোগ্যতা", value: pending("Preferred education") },
      { label: "Location", labelBn: "অবস্থান", value: pending("Preferred location") },
      { label: "Family values", labelBn: "পারিবারিক মূল্যবোধ", value: pending("Family values") },
      { label: "Expectations", labelBn: "প্রত্যাশা", value: pending("Personal expectations") },
      { label: "Other", labelBn: "অন্যান্য", value: pending("Other preferences") },
    ],
  },

  // An open letter, shown just before Contact. A first draft: rewrite freely in
  // your own words.
  letter: {
    salutation: "To my future wife,",
    paragraphs: [
      "I don't know your name yet, or where you are as you read this. But if this biodata has found its way to you, perhaps Allah has written something for us, and I wanted you to hear a few words from me, not only facts about me.",
      "I am not looking for perfection, because I am far from perfect myself. I am looking for someone honest and sincere, someone I can be completely myself with, and who feels she can be herself with me. I hope we can build a calm, peaceful home together: one where we talk openly, respect each other, and never let small things grow into unnecessary drama.",
      "I am still learning, in my faith and in life. I would love for us to grow together, to remind each other of Allah, to support each other's dreams, and to care for each other's families as our own.",
      "And I hope that along the way there will be room for simple joys: travelling to new places, quiet walks on full-moon nights, and long conversations about the universe and everything in it.",
    ],
    closing: "With sincerity and hope,",
    signature: "Anisul",
  },

  contact: {
    message:
      "Thank you for taking the time to read this biodata. If you feel there may be a good match between our families, we would be glad to hear from you and to answer any questions you may have.",
    contacts: [
      {
        relation: "Father",
        name: "Habibur Rahman",
        phone: "+880 1885-837744",
        // `true` if the phone number above is on WhatsApp, or a separate WhatsApp number.
        whatsapp: true,
      },
      {
        relation: "Self",
        name: "Anisul Islam",
        phone: "+880 1949-503781",
        whatsapp: true,
        email: "anisulislam.pranto@gmail.com",
        linkedin: "https://www.linkedin.com/in/anisul-islam-pranto",
      },
    ],
    signOff: "With warm regards, Anisul Islam and family",
    fallbackNote: "For contact details, please reach out through the person who shared this biodata with you.",
  },
};
