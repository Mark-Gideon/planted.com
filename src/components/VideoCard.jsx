import { useRef, useState } from "react";
import { Play } from "lucide-react";

// Shows the poster image with a play button. The video only downloads
// when someone presses play, so phone videos don't slow the page down.
const VideoCard = ({ video, dark = false }) => {
  const [playing, setPlaying] = useState(false);
  const ref = useRef(null);

  const start = () => {
    setPlaying(true);
    requestAnimationFrame(() => ref.current?.play());
  };

  return (
    <figure>
      <div
        className={`relative overflow-hidden rounded-2xl bg-canopy-deep ${
          video.vertical ? "aspect-[9/16] max-h-[640px]" : "aspect-video"
        }`}
      >
        {playing ? (
          <video
            ref={ref}
            src={video.src}
            poster={video.poster}
            controls
            playsInline
            preload="none"
            className="h-full w-full object-contain"
          />
        ) : (
          <button type="button" onClick={start} className="group absolute inset-0" aria-label={`Play video: ${video.title}`}>
            <img src={video.poster} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" loading="lazy" />
            <span className="absolute inset-0 bg-canopy-deep/25 transition-colors group-hover:bg-canopy-deep/10" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-lime text-canopy-deep shadow-lg transition-transform group-hover:scale-110">
              <Play size={26} fill="currentColor" className="ml-1" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-4">
        <span className={`block font-display text-xl font-semibold ${dark ? "text-paper" : "text-ink"}`}>{video.title}</span>
        {video.text && <span className={`mt-1 block ${dark ? "text-paper/70" : "text-muted"}`}>{video.text}</span>}
      </figcaption>
    </figure>
  );
};

export default VideoCard;
