/** A full-width section. `tone` picks the ground; `size` picks the 80 / 56 / 40px rhythm. */
export default function Band({ tone = 'page', size = '', id, className = '', style, children }) {
  const cls = ['band', size, `b-${tone}`, className].filter(Boolean).join(' ');
  return (
    <section className={cls} id={id} style={style}>
      <div className="wrap">{children}</div>
    </section>
  );
}
