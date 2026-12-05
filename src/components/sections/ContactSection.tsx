import { Mail, Phone } from "lucide-react";
import type { ReactNode } from "react";
import {
  telHref,
  whatsappHref,
  type BiodataView,
  type ContactView,
  type SectionContent,
  type VisibleSection,
} from "@/lib/biodata-view";
import { Reveal } from "@/components/motion/Reveal";
import { KanthaRule } from "@/components/shared/KanthaRule";
import { LinkedInIcon } from "@/components/shared/LinkedInIcon";
import { Monogram } from "@/components/shared/Monogram";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import { DownloadButton } from "@/components/site/DownloadButton";
import { PendingMark } from "@/components/site/SlotText";

/** A round icon button: call, WhatsApp, email or LinkedIn. */
function IconAction({
  href,
  label,
  external,
  children,
}: {
  href: string;
  label: string;
  external?: boolean;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      title={label}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="inline-flex size-11 items-center justify-center rounded-full border border-paper/25 text-champagne transition-colors hover:border-champagne hover:bg-champagne hover:text-forest focus-visible:border-champagne"
    >
      {children}
    </a>
  );
}

const iconProps = { className: "size-[1.125rem]", strokeWidth: 1.25 } as const;

function ContactCard({ contact }: { contact: ContactView }) {
  const { name, email, linkedin, numbers } = contact;
  const who = name?.kind === "value" ? name.value : contact.relation;
  const pending = [name, email, linkedin, ...numbers.map((n) => n.number)].filter((s) => s?.kind === "pending");
  return (
    <div className="border-t border-paper/20 pt-5">
      <p className="eyebrow text-champagne/80">{contact.relation}</p>
      {name?.kind === "value" && <p className="mt-3 font-display text-[1.625rem] leading-tight">{name.value}</p>}
      <div className="mt-4 flex flex-col items-start gap-3">
        {numbers.map(({ number, call, whatsapp }) =>
          number.kind === "value" ? (
            <div key={number.value} className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="figures font-display text-[1.375rem]">{number.value}</span>
              <span className="flex gap-2">
                {call && (
                  <IconAction href={telHref(number.value)} label={`Call ${who}`}>
                    <Phone {...iconProps} aria-hidden />
                  </IconAction>
                )}
                {whatsapp && (
                  <IconAction href={whatsappHref(number.value)} label={`Message ${who} on WhatsApp`} external>
                    <WhatsAppIcon className="size-5" />
                  </IconAction>
                )}
              </span>
            </div>
          ) : null,
        )}
        {(email?.kind === "value" || linkedin?.kind === "value") && (
          <div className="flex gap-2">
            {email?.kind === "value" && (
              <IconAction href={`mailto:${email.value}`} label={`Email ${who}`}>
                <Mail {...iconProps} aria-hidden />
              </IconAction>
            )}
            {linkedin?.kind === "value" && (
              <IconAction href={linkedin.value} label={`${who} on LinkedIn`} external>
                <LinkedInIcon {...iconProps} />
              </IconAction>
            )}
          </div>
        )}
        {pending.map((s) => s?.kind === "pending" && <PendingMark key={s.label} label={s.label} tone="dark" />)}
      </div>
    </div>
  );
}

export function ContactSection({
  section,
  content,
  identity,
  pdfFileName,
}: {
  section: VisibleSection;
  content: SectionContent["contact"];
  identity: BiodataView["identity"];
  pdfFileName: string;
}) {
  const headingId = `${section.id}-title`;
  return (
    <section
      id={section.id}
      aria-labelledby={headingId}
      tabIndex={-1}
      className="relative isolate overflow-hidden bg-forest text-paper outline-none"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-[18vw] -left-[6vw] -z-10 font-bangla text-[48vw] leading-none text-paper/[0.035] select-none"
      >
        {identity.monogram}
      </div>

      <div className="mx-auto max-w-[88rem] px-5 pt-20 pb-12 sm:px-8 sm:pt-28 lg:px-12 lg:pt-36">
        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-12">
          <header className="lg:col-span-4">
            <Reveal y={16}>
              <div className="flex items-baseline gap-4 lg:block">
                <span className="font-display text-[2.75rem] leading-none font-light text-champagne italic lg:text-[4.5rem]">
                  {section.number}
                </span>
                <div className="lg:mt-6">
                  <h2
                    id={headingId}
                    className="font-display text-[2.25rem] leading-[1.02] sm:text-[2.75rem] lg:text-[3.25rem]"
                  >
                    {section.title}
                  </h2>
                  <p lang="bn" className="mt-2 font-bangla text-[1.0625rem] text-champagne/80 lg:mt-3 lg:text-lg">
                    {section.titleBn}
                  </p>
                </div>
              </div>
            </Reveal>
          </header>

          <div className="lg:col-span-8 lg:pt-3">
            <Reveal>
              <p className="font-display text-[1.625rem] leading-[1.45] text-paper/90 sm:text-[2rem] lg:text-[2.375rem] lg:leading-[1.35]">
                {content.message}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-14">
              {content.contacts.length > 0 ? (
                <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
                  {content.contacts.map((c, i) => (
                    <ContactCard key={`${c.relation}-${i}`} contact={c} />
                  ))}
                </div>
              ) : (
                <p className="max-w-lg border-t border-paper/20 pt-5 text-[0.9375rem] leading-relaxed text-paper/70">
                  {content.fallbackNote}
                </p>
              )}
            </Reveal>

            <Reveal delay={0.15} className="mt-16 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <DownloadButton fileName={pdfFileName} variant="light" size="lg" className="w-full sm:w-auto" />
              <p className="max-w-xs text-[0.8125rem] leading-relaxed text-paper/60">
                A printable A4 copy, easy to save or forward to family.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-24 sm:mt-32">
          <KanthaRule className="text-champagne/50" />
          <div className="mt-10 flex flex-col items-center text-center">
            <Monogram
              letter={identity.monogram}
              size={64}
              color="var(--color-paper)"
              accent="var(--color-champagne)"
              solidInk="var(--color-forest)"
              switchable
            />
            <p className="mt-6 font-display text-[1.625rem] text-paper/90 italic sm:text-[1.875rem]">
              {content.signOff}
            </p>
          </div>
        </Reveal>

        <footer className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-paper/15 pt-6 text-paper/55 sm:flex-row">
          <p className="eyebrow text-[0.625rem]">Marriage Biodata · {identity.name.en}</p>
          <a href="#top" className="eyebrow text-[0.625rem] transition-colors hover:text-champagne">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
