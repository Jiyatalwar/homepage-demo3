import Link from 'next/link';

export default function MegaMenu({ columns, mobile = false }) {
  if (mobile) {
    return columns.map((column) => (
      <div className="mnav-group" key={column.title}>
        <p>{column.title}</p>
        <ul>
          {column.items.map((item) => (
            <li key={item.label}><Link href={item.href}>{item.label}</Link></li>
          ))}
        </ul>
      </div>
    ));
  }

  return (
    <div className="mega-in" data-columns={columns.length}>
      {columns.map((column) => (
        <div className="mcol" key={column.title}>
          <p className="mh">{column.title}</p>
          <ul>
            {column.items.map((item) => (
              <li key={item.label}><Link href={item.href}>{item.label}</Link></li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
