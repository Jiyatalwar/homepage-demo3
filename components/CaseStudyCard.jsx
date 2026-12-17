import Link from 'next/link';

/** `figure` is deliberately unset until delivery supplies one real outcome per story.
 *  Pass a value and the large number renders in place of the placeholder. */
export default function CaseStudyCard({ tag, title, summary, href, video, figure = null }) {
  return (
    <div className="cs">
      <div className="cs-media">
        {video && (
          <video
            className="cs-video"
            src={video}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />
        )}
      </div>
      <div className="cs-h">
        <span className="cs-tag">{tag}</span>
        {figure != null && <div className="cs-fig">{figure}</div>}
        <h3><Link href={href}>{title}</Link></h3>
      </div>
      <div className="cs-b">{summary}</div>
      <div className="cs-f">
        <Link className="cs-more" href={href} aria-label={`Read story: ${title}`}>↗</Link>
      </div>
    </div>
  );
}
