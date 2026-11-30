// A soft hill-line between two sections.
// `className` sets the colour of the section the wave flows INTO (use a text-* class),
// and the wave sits on the background of the section above it.
const Wave = ({ className = "text-paper", flip = false }) => (
  <div aria-hidden="true" className={`pointer-events-none leading-[0] ${className}`}>
    <svg
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className={`block h-[44px] w-full sm:h-[70px] ${flip ? "rotate-180" : ""}`}
    >
      <path
        fill="currentColor"
        d="M0,58 C180,18 360,8 560,34 C760,60 920,86 1120,62 C1260,45 1360,26 1440,30 L1440,90 L0,90 Z"
      />
    </svg>
  </div>
);

export default Wave;
