import Link from 'next/link';
import { FOOTER, LEGAL, SOCIAL, CONTACT } from '@/lib/nav';

const ICONS = {
  LinkedIn: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M7 10v7M7 7v.01M11 17v-4a2 2 0 014 0v4" /></>,
  YouTube: <><rect x="2" y="6" width="20" height="12" rx="3" /><path d="M10 9.5l5 2.5-5 2.5z" /></>,
  X: <path d="M4 4l16 16M20 4L4 20" />,
};

const FLAGS = [
  {
    label: 'India',
    content: <><path fill="#f93" d="M0 0h36v8H0z" /><path fill="#fff" d="M0 8h36v8H0z" /><path fill="#128807" d="M0 16h36v8H0z" /><circle cx="18" cy="12" r="3" fill="none" stroke="#000080" strokeWidth="1" /><circle cx="18" cy="12" r=".7" fill="#000080" /></>,
  },
  {
    label: 'Singapore',
    content: <><path fill="#ed2939" d="M0 0h36v12H0z" /><path fill="#fff" d="M0 12h36v12H0z" /><circle cx="8" cy="6" r="3.5" fill="#fff" /><circle cx="9.5" cy="5.3" r="3" fill="#ed2939" /><path fill="#fff" d="m15 2 .7 1.4 1.5.2-1.1 1 .3 1.5L15 5.4l-1.4.7.3-1.5-1.1-1 1.5-.2z" /></>,
  },
  {
    label: 'United Kingdom',
    content: <><path fill="#012169" d="M0 0h36v24H0z" /><path d="m0 0 36 24M36 0 0 24" stroke="#fff" strokeWidth="6" /><path d="m0 0 36 24M36 0 0 24" stroke="#c8102e" strokeWidth="2.4" /><path d="M18 0v24M0 12h36" stroke="#fff" strokeWidth="8" /><path d="M18 0v24M0 12h36" stroke="#c8102e" strokeWidth="3.5" /></>,
  },
  {
    label: 'United States',
    content: <><path fill="#fff" d="M0 0h36v24H0z" />{[0, 4, 8, 12, 16, 20].map((y) => <path key={y} fill="#b22234" d={`M0 ${y}h36v2H0z`} />)}<path fill="#3c3b6e" d="M0 0h16v13H0z" />{[3, 7, 11].map((x) => [3, 7, 11].map((y) => <circle key={`${x}-${y}`} cx={x} cy={y} r=".7" fill="#fff" />))}</>,
  },
];

export default function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-g">
          <div className="ftr-brand">
            <Link className="logo" href="/" aria-label="Binary Global home">
              <img src="/binary-logo/Binary-Logo-White.png" alt="Binary Global" />
            </Link>
            <div className="ftr-contact">
              <div className="ftr-contact-row">
                <span className="ftr-contact-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11 11 0 003.4.54 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11 11 0 00.54 3.4 1 1 0 01-.25 1z" /></svg>
                </span>
                <div>{CONTACT.phones.map((phone) => <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>)}</div>
              </div>
              <div className="ftr-contact-row">
                <span className="ftr-contact-icon">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1" /><path d="m4 7 8 6 8-6" /></svg>
                </span>
                <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              </div>
            </div>
            <div className="ftr-address">
              <strong>{CONTACT.address[0]}</strong>
              <p>{CONTACT.address.slice(1).map((line) => <span key={line}>{line}<br /></span>)}</p>
            </div>
            <div className="ftr-flags" aria-label="Our locations">
              {FLAGS.map((flag) => (
                <svg key={flag.label} viewBox="0 0 36 24" role="img" aria-label={flag.label}>{flag.content}</svg>
              ))}
            </div>
            <div className="soc">
              {SOCIAL.map((s) => (
                <a key={s.label} href={s.href} aria-label={`Binary Global on ${s.label}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                       strokeWidth="1.5" aria-hidden="true">{ICONS[s.label]}</svg>
                </a>
              ))}
            </div>
          </div>

          {FOOTER.map((col) => (
            <div key={col.title}>
              <p className="fh">{col.title.toUpperCase()}</p>
              <ul>
                {col.items.map((l) => <li key={l.label}><Link href={l.href}>{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="ftr-b">
          <span>© {new Date().getFullYear()} Binary Global Limited. All Rights Reserved.</span>
          {LEGAL.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
        </div>
      </div>
    </footer>
  );
}
