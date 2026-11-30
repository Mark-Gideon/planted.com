// A row of photos that scrolls slowly and endlessly. Hovering pauses it.
// items: [{ src, alt, label?, caption? }]
// The list is drawn twice so the loop has no gap.
const ImageStrip = ({ items, seconds = 70, height = "h-72 sm:h-80", reverse = false }) => (
  <div className="marquee overflow-hidden" aria-label="Photo strip">
    <ul
      className="marquee-track flex w-max gap-5"
      style={{ "--marquee-duration": `${seconds}s`, animationDirection: reverse ? "reverse" : "normal" }}
    >
      {[...items, ...items].map((item, i) => {
        const copy = i >= items.length;
        return (
          <li key={i} className={`relative shrink-0 overflow-hidden rounded-2xl ${height}`} aria-hidden={copy || undefined}>
            <img src={item.src} alt={copy ? "" : item.alt} className="h-full w-auto max-w-none object-cover" loading="lazy" />
            {(item.label || item.caption) && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canopy-deep/85 via-canopy-deep/40 to-transparent p-4 pt-12">
                {item.label && (
                  <span className="inline-block rounded-full bg-lime px-3 py-1 text-xs font-semibold text-canopy-deep">
                    {item.label}
                  </span>
                )}
                {item.caption && <p className="mt-2 max-w-[17rem] text-sm leading-snug text-paper">{item.caption}</p>}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  </div>
);

export default ImageStrip;
