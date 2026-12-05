/**
 * The 1200×630 link-preview image (WhatsApp, Messenger, etc.). Rendered by the
 * same Chromium pass as the PDF so Bangla is shaped correctly.
 */
import type { BiodataView } from "@/lib/biodata-view";
import { Monogram } from "@/components/shared/Monogram";
import { KanthaRule } from "@/components/shared/KanthaRule";

export function OgCard({ view, portraitSrc }: { view: BiodataView; portraitSrc: string | null }) {
  const { identity } = view;
  return (
    <div className="og">
      <div className="og-text">
        <p className="og-masthead">
          <span className="eyebrow">Marriage Biodata</span>
          <span className="og-dot">·</span>
          <span lang="bn">বিবাহ বায়োডাটা</span>
        </p>
        <h1 className="og-name">{identity.name.en}</h1>
        <p className="og-name-bn" lang="bn">
          {identity.name.bn}
        </p>
        <KanthaRule color="#9a7646" style={{ width: 380, marginTop: 34 }} />
        <p className="eyebrow og-role">
          {identity.profession} · {identity.location}
        </p>
      </div>
      <div className="og-arch-wrap">
        <div className="og-arch">
          {portraitSrc ? (
            // eslint-disable-next-line @next/next/no-img-element -- static render, not a Next page
            <img src={portraitSrc} alt="" style={{ objectPosition: view.portrait.focus ?? "50% 30%" }} />
          ) : (
            <Monogram letter={identity.monogram} size={170} color="#f4efe5" accent="#dccaa6" fontFamily="TiroBangla" />
          )}
        </div>
      </div>
    </div>
  );
}

export const ogStyles = String.raw`
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 1200px; height: 630px; background: #f4efe5; }
[lang="bn"] { font-family: "TiroBangla", serif; }
.eyebrow { font-family: "Instrument", sans-serif; font-weight: 500; letter-spacing: 0.26em; text-transform: uppercase; }
.og { position: relative; display: flex; width: 1200px; height: 630px; padding: 0 90px; align-items: center; justify-content: space-between; }
.og::after { content: ""; position: absolute; inset: 22px; border: 1px solid rgba(154,118,70,0.55); pointer-events: none; }
.og-masthead { display: flex; align-items: baseline; gap: 14px; color: #1c1b18; }
.og-masthead .eyebrow { font-size: 17px; }
.og-masthead [lang="bn"] { font-size: 22px; color: #5c6646; }
.og-dot { color: #9a7646; }
.og-name { margin-top: 30px; font-family: "Cormorant", serif; font-weight: 400; font-size: 112px; line-height: 0.95; letter-spacing: -0.015em; color: #1c1b18; }
.og-name-bn { margin-top: 18px; font-size: 44px; color: #26332a; }
.og-role { margin-top: 26px; font-size: 16px; color: #46433c; }
.og-arch-wrap { position: relative; margin-right: 14px; }
.og-arch-wrap::before { content: ""; position: absolute; inset: 0; transform: translate(14px, 14px); border: 1px solid rgba(154,118,70,0.65); border-radius: 165px 165px 0 0; }
.og-arch { position: relative; width: 330px; height: 420px; border-radius: 165px 165px 0 0; overflow: hidden; background: #26332a; display: flex; align-items: center; justify-content: center; }
.og-arch img { width: 100%; height: 100%; object-fit: cover; }
`;
