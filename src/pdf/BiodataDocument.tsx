/**
 * The printed biodata: an A4 document with its own layout and design system,
 * rendered to static HTML and printed by Chromium (see scripts/generate-assets.tsx).
 *
 * It reads the same BiodataView as the website, so content always matches,
 * but nothing here is shared with the website's layout or styling.
 */
import { Fragment, type ReactNode } from "react";
import type {
  BiodataView,
  ContactView,
  EducationView,
  PersonView,
  RowView,
  SectionContent,
  Slot,
  VisibleSection,
} from "@/lib/biodata-view";
import { isPending, telHref, whatsappHref } from "@/lib/biodata-view";
import { Mail, Phone } from "lucide-react";
import { LinkedInIcon } from "@/components/shared/LinkedInIcon";
import { WhatsAppIcon } from "@/components/shared/WhatsAppIcon";
import type { SectionId } from "@/data/types";
import { KanthaRule } from "@/components/shared/KanthaRule";
import { Monogram } from "@/components/shared/Monogram";

export interface DocumentProps {
  view: BiodataView;
  /** Portrait as a data URI, or null to use the monogram plate. */
  portraitSrc: string | null;
  /** e.g. "December 2026" */
  preparedOn: string;
}

const BRONZE = "#9a7646";
const FOREST = "#26332a";

/* ── Slot rendering ──────────────────────────────────────────────────────── */

function T({ slot }: { slot: Slot | null }) {
  if (!slot) return null;
  if (slot.kind === "pending") return <span className="pending">To add: {slot.label}</span>;
  return <>{slot.value}</>;
}

function List({
  slot,
  render,
}: {
  slot: Slot<readonly string[]> | null;
  render: (xs: readonly string[]) => ReactNode;
}) {
  if (!slot) return null;
  if (slot.kind === "pending") return <span className="pending">To add: {slot.label}</span>;
  return <>{render(slot.value)}</>;
}

/* ── Building blocks ─────────────────────────────────────────────────────── */

function SectionHead({ section }: { section: VisibleSection }) {
  return (
    <header className="section-head">
      <span className="section-number">{section.number}</span>
      <h2 className="section-title">{section.title}</h2>
      <span className="section-title-bn" lang="bn">
        {section.titleBn}
      </span>
    </header>
  );
}

function Rows({ rows }: { rows: readonly RowView[] }) {
  if (rows.length === 0) return null;
  return (
    <table className="rows">
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">
              <span className="label">{r.label}</span>
              {r.labelBn && (
                <span className="label-bn" lang="bn">
                  {r.labelBn}
                </span>
              )}
            </th>
            <td>
              <T slot={r.value} />
              {r.valueBn && r.value.kind === "value" && (
                <span className="value-bn" lang="bn">
                  {r.valueBn}
                </span>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Lead({ slot, italic }: { slot: Slot | null; italic?: boolean }) {
  if (!slot) return null;
  return (
    <p className={`lead${italic ? "italic" : ""}`}>
      <T slot={slot} />
    </p>
  );
}

function SubHead({ children, bn }: { children: ReactNode; bn?: string }) {
  return (
    <h3 className="subhead">
      <span>{children}</span>
      {bn && <span lang="bn">{bn}</span>}
    </h3>
  );
}

function Person({ p }: { p: PersonView }) {
  return (
    <div className="person keep">
      <p className="person-relation">
        {p.relation}
        {p.relationBn && <span lang="bn"> · {p.relationBn}</span>}
      </p>
      {p.name && (
        <p className="person-name">
          <T slot={p.name} />
        </p>
      )}
      {p.occupation && (
        <p className="person-detail">
          <T slot={p.occupation} />
        </p>
      )}
      {p.note && (
        <p className="person-note">
          <T slot={p.note} />
        </p>
      )}
    </div>
  );
}

/* ── Sections ────────────────────────────────────────────────────────────── */

function Family({ c }: { c: SectionContent["family"] }) {
  return (
    <>
      <Lead slot={c.summary} />
      {c.parents.length > 0 && (
        <div className="group keep">
          <SubHead bn="পিতা-মাতা">Parents</SubHead>
          <div className="people">
            {c.parents.map((p) => (
              <Person key={p.relation} p={p} />
            ))}
          </div>
        </div>
      )}
      {c.siblings && (
        <div className="group">
          <SubHead bn={c.siblingsHeading.bn}>{c.siblingsHeading.en}</SubHead>
          {isPending(c.siblings) ? (
            <span className="pending">To add: {c.siblings.label}</span>
          ) : (
            <div className="people">
              {c.siblings.map((s, i) => (
                <Person key={`${s.relation}-${i}`} p={s} />
              ))}
            </div>
          )}
        </div>
      )}
      {c.relatives.map((g) => (
        <div key={g.title} className="group">
          <SubHead bn={g.titleBn ?? undefined}>{g.title}</SubHead>
          {g.note && (
            <p className="group-note">
              <T slot={g.note} />
            </p>
          )}
          <div className={g.members.length === 3 ? "people trio" : "people"}>
            {g.members.map((m, i) => (
              <Person key={`${m.relation}-${i}`} p={m} />
            ))}
          </div>
        </div>
      ))}
      <Rows rows={c.rows} />
    </>
  );
}

function EducationItem({ e }: { e: EducationView }) {
  return (
    <tr>
      <th scope="row" className="edu-year">
        <T slot={e.year} />
      </th>
      <td>
        {e.qualification && (
          <p className="edu-title">
            <T slot={e.qualification} />
          </p>
        )}
        {e.subject && (
          <p className="edu-subject">
            <T slot={e.subject} />
          </p>
        )}
        {e.institution && (
          <p className="edu-institution">
            <T slot={e.institution} />
          </p>
        )}
        {e.result && (
          <p className="edu-result">
            <T slot={e.result} />
          </p>
        )}
      </td>
    </tr>
  );
}

function Education({ c }: { c: SectionContent["education"] }) {
  return (
    <>
      {c.entries.length > 0 && (
        <table className="rows education">
          <tbody>
            {c.entries.map((e, i) => (
              <EducationItem key={i} e={e} />
            ))}
          </tbody>
        </table>
      )}
      {c.additional && (
        <div className="group keep">
          <SubHead bn="অতিরিক্ত সার্টিফিকেশন">Additional certifications</SubHead>
          <List
            slot={c.additional}
            render={(xs) => (
              <ul className="plain-list">
                {xs.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            )}
          />
        </div>
      )}
    </>
  );
}

function Letter({ c }: { c: SectionContent["letter"] }) {
  return (
    <div className="letter">
      {c.salutation && (
        <p className="letter-salutation">
          <T slot={c.salutation} />
        </p>
      )}
      <List
        slot={c.paragraphs}
        render={(xs) =>
          xs.map((x) => (
            <p key={x} className="letter-paragraph">
              {x}
            </p>
          ))
        }
      />
      {c.closing && (
        <p className="letter-closing">
          <T slot={c.closing} />
        </p>
      )}
      {c.signature && (
        <p className="letter-signature">
          <T slot={c.signature} />
        </p>
      )}
    </div>
  );
}

function Lifestyle({ c }: { c: SectionContent["lifestyle"] }) {
  return (
    <>
      <Lead slot={c.about} />
      {c.interests && (
        <div className="group keep">
          <SubHead bn="শখ ও আগ্রহ">Interests</SubHead>
          <List
            slot={c.interests}
            render={(xs) => (
              <p className="interests">
                {xs.map((x, i) => (
                  <Fragment key={x}>
                    {i > 0 && <span className="dot"> ◆ </span>}
                    <span className="nowrap">{x}</span>
                  </Fragment>
                ))}
              </p>
            )}
          />
        </div>
      )}
      {c.values && (
        <div className="group keep">
          <SubHead bn="মূল্যবোধ">Values</SubHead>
          <List
            slot={c.values}
            render={(xs) => (
              <ol className="values">
                {xs.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
            )}
          />
        </div>
      )}
      <Rows rows={c.rows} />
    </>
  );
}

/** A round icon link: clickable in the PDF. */
function IconAction({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  return (
    <a href={href} className="contact-action" aria-label={label}>
      {children}
    </a>
  );
}

function ContactItem({ c }: { c: ContactView }) {
  const { email, linkedin } = c;
  return (
    <div className="contact keep">
      <p className="person-relation">{c.relation}</p>
      {c.name && (
        <p className="person-name">
          <T slot={c.name} />
        </p>
      )}
      {c.numbers.map(({ number, call, whatsapp }, i) => (
        <p key={i} className="contact-line">
          <T slot={number} />
          {number.kind === "value" && call && (
            <IconAction href={telHref(number.value)} label="Call">
              <Phone strokeWidth={1.4} />
            </IconAction>
          )}
          {number.kind === "value" && whatsapp && (
            <IconAction href={whatsappHref(number.value)} label="WhatsApp">
              <WhatsAppIcon strokeWidth={1.4} />
            </IconAction>
          )}
        </p>
      ))}
      {(email || linkedin) && (
        <p className="contact-line">
          {/* Written out so it survives printing; the website shows the icon only. */}
          {email?.kind === "value" && <span>{email.value}</span>}
          {email?.kind === "value" && (
            <IconAction href={`mailto:${email.value}`} label="Email">
              <Mail strokeWidth={1.4} />
            </IconAction>
          )}
          {linkedin?.kind === "value" && (
            <IconAction href={linkedin.value} label="LinkedIn">
              <LinkedInIcon strokeWidth={1.4} />
            </IconAction>
          )}
          {email?.kind === "pending" && <T slot={email} />}
          {linkedin?.kind === "pending" && <T slot={linkedin} />}
        </p>
      )}
    </div>
  );
}

function Closing({ section, c, view }: { section: VisibleSection; c: SectionContent["contact"]; view: BiodataView }) {
  return (
    <section className="section closing keep" id={section.id}>
      <SectionHead section={section} />
      <p className="closing-message">{c.message}</p>
      {c.contacts.length > 0 ? (
        <div className="people contacts">
          {c.contacts.map((ct, i) => (
            <ContactItem key={`${ct.relation}-${i}`} c={ct} />
          ))}
        </div>
      ) : (
        <p className="fallback-note">{c.fallbackNote}</p>
      )}
      <div className="signoff">
        <KanthaRule color={BRONZE} style={{ width: "62mm", margin: "0 auto", opacity: 0.8 }} />
        <Monogram
          letter={view.identity.monogram}
          size={34}
          color={FOREST}
          accent={BRONZE}
          fontFamily="TiroBangla"
          style={{ margin: "4mm auto 2.5mm", display: "block" }}
        />
        <p className="signoff-text">{c.signOff}</p>
      </div>
    </section>
  );
}

const BODY: Record<Exclude<SectionId, "contact">, (v: BiodataView) => ReactNode> = {
  personal: (v) => <Rows rows={v.content.personal.rows} />,
  family: (v) => <Family c={v.content.family} />,
  education: (v) => <Education c={v.content.education} />,
  profession: (v) => (
    <>
      <Lead slot={v.content.profession.summary} />
      <Rows rows={v.content.profession.rows} />
    </>
  ),
  lifestyle: (v) => <Lifestyle c={v.content.lifestyle} />,
  letter: (v) => <Letter c={v.content.letter} />,
  preferences: (v) => (
    <>
      <Lead slot={v.content.preferences.introduction} italic />
      <Rows rows={v.content.preferences.rows} />
    </>
  ),
};

/* ── Cover ───────────────────────────────────────────────────────────────── */

function CoverPortrait({ view, src }: { view: BiodataView; src: string | null }) {
  return (
    <div className="cover-portrait">
      <div className="cover-portrait-frame" />
      <div className="cover-portrait-arch">
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- static print document, not a Next page
          <img src={src} alt={view.portrait.alt} style={{ objectPosition: view.portrait.focus ?? "50% 30%" }} />
        ) : (
          <div className="cover-plate">
            <svg className="cover-plate-lines" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => {
                const inset = 30 + i * 30;
                const w = 400 - inset * 2;
                return (
                  <path
                    key={i}
                    d={`M ${inset} 500 L ${inset} ${200 + inset * 0.2} A ${w / 2} ${w / 2} 0 0 1 ${400 - inset} ${200 + inset * 0.2} L ${400 - inset} 500`}
                    fill="none"
                    stroke={BRONZE}
                    strokeOpacity={0.42 - i * 0.07}
                    strokeWidth="0.8"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>
            <Monogram
              letter={view.identity.monogram}
              size={118}
              color={FOREST}
              accent={BRONZE}
              fontFamily="TiroBangla"
            />
          </div>
        )}
      </div>
    </div>
  );
}

function Cover({ view, portraitSrc, preparedOn }: DocumentProps) {
  const { identity, keyFacts } = view;
  return (
    <section className="cover">
      <div className="cover-frame">
        <div className="cover-inner">
          <header className="cover-masthead">
            <p className="eyebrow">Marriage Biodata</p>
            <p className="cover-masthead-bn" lang="bn">
              বিবাহ বায়োডাটা
            </p>
          </header>

          <CoverPortrait view={view} src={portraitSrc} />

          <h1 className="cover-name">{identity.name.en}</h1>
          <p className="cover-name-bn" lang="bn">
            {identity.name.bn}
          </p>
          <KanthaRule color={BRONZE} style={{ width: "70mm", margin: "6mm auto 5mm" }} />
          <p className="eyebrow cover-role">
            {identity.profession} <span className="sep">·</span> {identity.location}
          </p>
          <p className="cover-intro">{identity.introduction}</p>

          {keyFacts.length > 0 && (
            <dl className="cover-facts">
              {keyFacts.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <p className="cover-date">Prepared {preparedOn}</p>
        </div>
      </div>
    </section>
  );
}

/* ── Document ────────────────────────────────────────────────────────────── */

export function BiodataDocument(props: DocumentProps) {
  const { view } = props;
  return (
    <>
      <Cover {...props} />
      <main className="body">
        {view.sections.map((s) =>
          s.id === "contact" ? (
            <Closing key={s.id} section={s} c={view.content.contact} view={view} />
          ) : (
            <section key={s.id} className="section" id={s.id}>
              <SectionHead section={s} />
              {BODY[s.id](view)}
            </section>
          ),
        )}
      </main>
    </>
  );
}
