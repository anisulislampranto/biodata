import type { ReactNode } from "react";
import { biodata } from "@/data/biodata";
import type { SectionId } from "@/data/types";
import { isDraftMode, siteConfig } from "@/config/site";
import { buildBiodataView, type BiodataView, type VisibleSection } from "@/lib/biodata-view";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { Hero } from "@/components/site/Hero";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Contents } from "@/components/site/Contents";
import { FloatingDownload } from "@/components/site/FloatingDownload";
import { DraftBanner } from "@/components/site/DraftBanner";
import { DesignSwitcher } from "@/components/site/DesignSwitcher";
import { PersonalSection } from "@/components/sections/PersonalSection";
import { FamilySection } from "@/components/sections/FamilySection";
import { EducationSection } from "@/components/sections/EducationSection";
import { ProfessionSection } from "@/components/sections/ProfessionSection";
import { LifestyleSection } from "@/components/sections/LifestyleSection";
import { PreferencesSection } from "@/components/sections/PreferencesSection";
import { LetterSection } from "@/components/sections/LetterSection";
import { ContactSection } from "@/components/sections/ContactSection";

type Renderer = (section: VisibleSection, view: BiodataView) => ReactNode;

/** Maps each section id to its component. Order comes from `src/data/sections.ts`. */
const renderers: Record<SectionId, Renderer> = {
  personal: (s, v) => (
    <PersonalSection
      section={s}
      content={v.content.personal}
      portrait={v.portrait}
      identity={v.identity}
      draft={v.draft}
    />
  ),
  family: (s, v) => <FamilySection section={s} content={v.content.family} />,
  education: (s, v) => <EducationSection section={s} content={v.content.education} />,
  profession: (s, v) => <ProfessionSection section={s} content={v.content.profession} />,
  lifestyle: (s, v) => <LifestyleSection section={s} content={v.content.lifestyle} />,
  preferences: (s, v) => <PreferencesSection section={s} content={v.content.preferences} />,
  letter: (s, v) => <LetterSection section={s} content={v.content.letter} />,
  contact: (s, v) => (
    <ContactSection
      section={s}
      content={v.content.contact}
      identity={v.identity}
      pdfFileName={siteConfig.pdfFileName}
    />
  ),
};

export default function BiodataPage() {
  const view = buildBiodataView(biodata, { draft: isDraftMode() });
  const { identity, sections } = view;

  return (
    <MotionProvider>
      <SiteHeader
        name={identity.name.en}
        monogram={identity.monogram}
        sections={sections}
        pdfFileName={siteConfig.pdfFileName}
      />
      <main className="paper-grain">
        <Hero
          identity={identity}
          keyFacts={view.keyFacts}
          firstSectionId={sections[0]?.id ?? "contact"}
          pdfFileName={siteConfig.pdfFileName}
        />
        <Contents sections={sections} />
        {sections.map((s) => (
          <div key={s.id}>{renderers[s.id](s, view)}</div>
        ))}
      </main>
      <FloatingDownload pdfFileName={siteConfig.pdfFileName} closingId="contact" />
      {view.draft && view.pendingCount > 0 && <DraftBanner />}
      {view.draft && <DesignSwitcher />}
    </MotionProvider>
  );
}
