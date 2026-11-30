import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import poster1 from "../assets/images/video-poster-1.webp";
import poster2 from "../assets/images/video-poster-2.webp";
import poster3 from "../assets/images/video-poster-3.webp";

// The three-part plantED story. Files live in public/videos/.
// `preview` is a short silent loop shown on the page; `src` is the full film.
export const storyVideos = [
  {
    title: "From bare land to seedling",
    text: "How every plantED orchard begins: preparing the land, raising grafted trees and planting them out.",
    src: "/videos/planted_1_land_to_seedling_web.mp4",
    preview: "/videos/planted_1_land_to_seedling_preview.mp4",
    poster: poster1,
  },
  {
    title: "Growing towards harvest",
    text: "Young orchards maturing into production, through to the first fruit setting on the branches.",
    src: "/videos/planted_2_growing_to_maturity_web.mp4",
    preview: "/videos/planted_2_growing_to_maturity_preview.mp4",
    poster: poster2,
  },
  {
    title: "Harvest to final product",
    text: "From the orchard to packed, export-ready fruit, and finally to your table.",
    src: "/videos/planted_3_harvest_to_product_web.mp4",
    preview: "/videos/planted_3_harvest_to_product_preview.mp4",
    poster: poster3,
  },
];

const VideoStory = () => {
  const [current, setCurrent] = useState(null); // index of the video open in the player, or null

  return (
    <>
      <ol className="grid gap-8 md:grid-cols-3 md:gap-6">
        {storyVideos.map((v, i) => (
          <li key={v.src}>
            <button
              type="button"
              onClick={() => setCurrent(i)}
              className="group relative block w-full overflow-hidden rounded-2xl bg-canopy-deep text-left"
              aria-label={`Play part ${i + 1}: ${v.title}`}
            >
              {/* Short silent loop, plays continuously on the page */}
              <video
                src={v.preview}
                poster={v.poster}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-canopy-deep/80 via-transparent to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-xs font-semibold text-canopy-deep">
                Part {i + 1} of {storyVideos.length}
              </span>
              <span className="absolute bottom-4 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-lime text-canopy-deep shadow-lg transition-transform group-hover:scale-110">
                <Play size={22} fill="currentColor" className="ml-0.5" />
              </span>
            </button>
            <h3 className="mt-5 text-2xl font-semibold">{v.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{v.text}</p>
          </li>
        ))}
      </ol>

      {current !== null && <FullscreenPlayer index={current} setIndex={setCurrent} />}
    </>
  );
};

// Fills the whole window, plays the chosen part, then carries on to the next
// one and back to part 1 after the last, until the visitor closes it.
const FullscreenPlayer = ({ index, setIndex }) => {
  const wrap = useRef(null);
  const video = useRef(null);
  const v = storyVideos[index];
  const count = storyVideos.length;

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    setIndex(null);
  }, [setIndex]);

  const go = useCallback((step) => setIndex((i) => (i + step + count) % count), [setIndex, count]);

  // Enter true full screen where the browser allows it; the overlay already covers the window otherwise.
  useEffect(() => {
    wrap.current?.requestFullscreen?.().catch(() => {});
    const onFs = () => {
      if (!document.fullscreenElement) setIndex(null);
    };
    // Only listen for leaving full screen once we've actually entered it.
    const t = setTimeout(() => document.addEventListener("fullscreenchange", onFs), 500);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(t);
      document.removeEventListener("fullscreenchange", onFs);
      document.body.style.overflow = "";
    };
  }, [setIndex]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go]);

  // Start each part from the beginning as soon as it changes.
  useEffect(() => {
    video.current?.play().catch(() => {});
  }, [index]);

  return createPortal(
    <div
      ref={wrap}
      role="dialog"
      aria-modal="true"
      aria-label={`Video: ${v.title}`}
      className="fixed inset-0 z-[100] flex flex-col bg-black"
    >
      <video
        key={v.src}
        ref={video}
        src={v.src}
        poster={v.poster}
        autoPlay
        playsInline
        controls
        onEnded={() => go(1)}
        className="min-h-0 w-full flex-1 object-contain"
      />

      <div className="flex items-center justify-between gap-4 bg-black/90 px-4 py-3 text-paper sm:px-6">
        <div className="min-w-0">
          <p className="text-xs text-paper/60">
            Part {index + 1} of {count} · plays on to the next part automatically
          </p>
          <p className="truncate font-display text-lg">{v.title}</p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => go(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 hover:border-paper" aria-label="Previous part">
            <ChevronLeft size={20} />
          </button>
          <button type="button" onClick={() => go(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/30 hover:border-paper" aria-label="Next part">
            <ChevronRight size={20} />
          </button>
          <button type="button" onClick={close} className="ml-2 flex h-11 items-center gap-2 rounded-full bg-lime px-4 font-medium text-canopy-deep" aria-label="Close video">
            <X size={18} /> Close
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default VideoStory;
