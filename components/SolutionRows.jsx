import Link from 'next/link';
import { PRACTICES } from '@/lib/content';

export default function SolutionRows() {
  return (
    <div className="rows">
      {PRACTICES.map((p) => (
        <div className="row" key={p.name}>
          <div>
            <div className="row-n"><i /><span>{p.n}</span></div>
            <h3>{p.name}</h3>
            <p>{p.strap}</p>
          </div>
          <div className="kids">
            {p.children.map((c) => (
              <div key={c.label}>
                <Link href={c.href}>{c.label}</Link>
                {c.status === 404 && <span className="dead"> · 404 today</span>}
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
