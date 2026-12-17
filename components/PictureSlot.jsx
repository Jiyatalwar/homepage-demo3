/** Placeholder for photography that has not been shot or cleared yet.
 *  Replace with next/image once the asset exists; the aspect ratio is the brief. */
export default function PictureSlot({ caption, note, ratio = '4/3', children, center = false }) {
  return (
    <div className="slot"
         style={{ aspectRatio: ratio, ...(center ? { alignItems: 'center', justifyContent: 'center' } : {}) }}>
      {children ?? (<>
        {caption && <span>{caption}</span>}
        {note && <span>{note}</span>}
        <strong>Needs shooting</strong>
      </>)}
    </div>
  );
}
