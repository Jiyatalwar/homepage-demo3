import Band from '@/components/Band';
import Eyebrow from '@/components/Eyebrow';
import ContactForm from '@/components/ContactForm';
import { FORM, OFFICES } from '@/lib/content';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact Binary Global | IT & Cybersecurity Services',
  description:
    'Talk to Binary Global about IT infrastructure, cloud and cybersecurity. Offices in New Delhi, Navi Mumbai, Bengaluru and Hyderabad.',
  path: '/contact-us',
});

export default function ContactPage() {
  return (
    <>
      <Band tone="navy">
        <Eyebrow>Contact Us</Eyebrow>
        <h1>Let&apos;s Talk About Your IT &amp; Security Needs</h1>
        <p className="lede" style={{ marginTop: 22 }}>
          Trusted by enterprises across BFSI, Manufacturing, Healthcare &amp; IT Services.
        </p>
      </Band>

      <Band tone="page">
        <div className="split">
          <div>
            <h2>Get in touch</h2>
            <div style={{ marginTop: 24 }}><ContactForm /></div>
          </div>
          <aside className="aside">
            <h3>What we&apos;ll do next?</h3>
            <ol style={{ margin: 0, paddingLeft: 18, color: 'var(--mut)', fontSize: 15, lineHeight: 1.9 }}>
              {FORM.nextSteps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <p style={{ margin: '18px 0 0', fontSize: 15 }}>
              <a href="mailto:sales@binaryglobal.com">sales@binaryglobal.com</a><br />
              <a href="tel:+911140140000">+91 11 40140000</a><br />
              <a href="tel:18001023579">1800 102 3579</a>
            </p>
          </aside>
        </div>
      </Band>

      <Band tone="warm">
        <h2>Other Locations</h2>
        <div className="g3" style={{ marginTop: 28 }}>
          {OFFICES.map((o) => (
            <div className="card" key={o.name}>
              <h3>{o.name}</h3>
              <p>{o.address}</p>
              <p style={{ marginTop: 8 }}>
                <a href="mailto:sales@binaryglobal.com">sales@binaryglobal.com</a>
                {o.phone && (<><br /><a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a></>)}
              </p>
            </div>
          ))}
        </div>
      </Band>
    </>
  );
}
