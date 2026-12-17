import Band from '@/components/Band';
import Eyebrow from '@/components/Eyebrow';
import Link from 'next/link';

const TONES = ['page', 'white', 'warm'];
const SKIP = new Set(['read more', 'learn more', 'all', 'get in touch', 'view all']);

/** Renders one page from the verbatim source content in lib/content.js.
 *  Replace this with per-template components as the CMS fields firm up — the
 *  shape of `page` (title, lead, sections[{heading, items[{tag, text}]}]) is the contract. */
export default function SourcePage({ page, eyebrow, crumb, cta = false }) {
  const lead = page.lead?.find((n) => n.tag === 'P' || n.tag === 'DIV');

  return (
    <>
      <Band tone="navy">
        {crumb && <p className="crumb">{crumb}</p>}
        <Eyebrow>{eyebrow ?? 'Binary Global'}</Eyebrow>
        <h1 style={{ maxWidth: '20ch' }}>{page.title}</h1>
        {lead && <p className="lede" style={{ marginTop: 22 }}>{lead.text}</p>}
        {cta && (
          <div className="cta-row">
            <Link className="btn btn-mag arrow" href="/contact-us">Talk to an expert</Link>
            <Link className="btn btn-gh" href="/solutions">Explore our solutions</Link>
          </div>
        )}
      </Band>

      {page.sections.map((section, i) => {
        const subs = [];
        const prose = [];
        const pills = [];
        for (let j = 0; j < section.items.length; j += 1) {
          const node = section.items[j];
          if (node.tag === 'H3' || node.tag === 'H4') {
            const body = [];
            let k = j + 1;
            while (k < section.items.length && ['P', 'DIV', 'LI', 'A'].includes(section.items[k].tag)) {
              const t = section.items[k].text;
              if (!(section.items[k].tag === 'A' && SKIP.has(t.trim().toLowerCase()))) body.push(t);
              k += 1;
            }
            subs.push({ heading: node.text, body });
            j = k - 1;
          } else if (node.tag === 'BUTTON') {
            pills.push(node.text);
          } else if (!(node.tag === 'A' && SKIP.has(node.text.trim().toLowerCase()))) {
            prose.push(node);
          }
        }
        if (!prose.length && !subs.length && !pills.length) return null;

        return (
          <Band tone={TONES[i % TONES.length]} key={`${section.heading}-${i}`}>
            <h2>{section.heading}</h2>
            <div style={{ marginTop: 24 }}>
              {prose.length > 0 && (
                <div className="prose">
                  {prose.map((n, idx) => <p key={idx}>{n.text}</p>)}
                </div>
              )}
              {pills.length > 0 && (
                <ul className="pills" style={{ marginTop: 28 }}>
                  {pills.map((p, idx) => (
                    <li key={p}><span className={`pill${idx === 0 ? ' on' : ''}`}>{p}</span></li>
                  ))}
                </ul>
              )}
              {subs.length >= 2 ? (
                <div className="g3" style={{ marginTop: 32 }}>
                  {subs.map((s) => (
                    <div className="card" key={s.heading}>
                      <h3>{s.heading}</h3>
                      {s.body.slice(0, 2).map((b, idx) => <p key={idx}>{b}</p>)}
                    </div>
                  ))}
                </div>
              ) : (
                subs.map((s) => (
                  <div className="prose" key={s.heading}>
                    <h3>{s.heading}</h3>
                    {s.body.map((b, idx) => <p key={idx}>{b}</p>)}
                  </div>
                ))
              )}
            </div>
          </Band>
        );
      })}

      <ContactBand />
    </>
  );
}

export function ContactBand() {
  return (
    <Band tone="navy" id="cta">
      <div className="stmt contact-layout">
        <div>
          <Eyebrow>Talk to an expert</Eyebrow>
          <h2 style={{ maxWidth: '16ch' }}>Let&apos;s Talk About Your IT &amp; Security Needs</h2>
          <p className="lede">Trusted by enterprises across BFSI, Manufacturing, Healthcare &amp; IT Services.</p>
        </div>
        <div>
          <p style={{ margin: '0 0 8px' }}>
            <strong>Corporate Head Office</strong><br />C-145, Okhla Phase-1, New Delhi-110020
          </p>
          <p style={{ margin: '0 0 18px' }}>
            <a href="mailto:sales@binaryglobal.com">sales@binaryglobal.com</a><br />
            <a href="tel:+911140140000">+91 11 40140000</a><br />
            <a href="tel:18001023579">1800 102 3579</a>
          </p>
          <Link className="btn btn-mag arrow" href="/contact-us">Talk to us</Link>
        </div>
      </div>
    </Band>
  );
}
