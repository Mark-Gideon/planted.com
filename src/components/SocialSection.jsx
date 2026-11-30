import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import bee from "../assets/images/sv-bee.webp";
import halves from "../assets/images/st-halves.webp";
import grafts from "../assets/images/sv-grafts.webp";
import cluster from "../assets/images/sv-cluster.webp";
import crates from "../assets/images/sv-trees-crates.webp";
import aerial from "../assets/images/sv-aerial.webp";
import { contact, socials } from "../data/site";

const TikTok = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.6 2.6 0 0 1-2.6-2.6 2.6 2.6 0 0 1 3.38-2.48V9.66A5.73 5.73 0 0 0 4.1 15.3a5.73 5.73 0 0 0 5.76 5.7 5.73 5.73 0 0 0 5.76-5.7V9.01a7.35 7.35 0 0 0 4.28 1.37V7.3a4.3 4.3 0 0 1-3.3-1.48Z" />
  </svg>
);

const networks = [
  { key: "tiktok", label: "TikTok", Icon: TikTok },
  { key: "instagram", label: "Instagram", Icon: Instagram },
  { key: "facebook", label: "Facebook", Icon: Facebook },
  { key: "youtube", label: "YouTube", Icon: Youtube },
  { key: "linkedin", label: "LinkedIn", Icon: Linkedin },
].filter((n) => socials[n.key]);

// Photo "posts" scattered around the centre, like a social feed.
// pos: Tailwind classes for the desktop layout.
const cards = [
  { src: grafts, label: "Grafted Hass", alt: "Grafted avocado seedlings", pos: "left-[3%] top-[6%] w-[22%] -rotate-3", ratio: "aspect-[4/5]" },
  { src: bee, label: "Bee friendly", alt: "A bee on avocado flowers", pos: "left-[0%] top-[58%] w-[15%] rotate-2", ratio: "aspect-square" },
  { src: halves, label: "Field to table", alt: "A ripe avocado cut in half", pos: "left-[22%] top-[68%] w-[13%] -rotate-1", ratio: "aspect-[4/5]" },
  { src: cluster, label: "First fruit", alt: "A cluster of Hass avocados", pos: "left-1/2 -translate-x-1/2 top-0 w-[15%] rotate-1", ratio: "aspect-[4/5]" },
  { src: crates, label: "Ready to plant", alt: "Young avocado trees in crates", pos: "right-[2%] top-[10%] w-[20%] rotate-3", ratio: "aspect-[4/5]" },
  { src: aerial, label: "From above", alt: "Aerial view of crop rows", pos: "right-[17%] top-[64%] w-[19%] -rotate-2", ratio: "aspect-[4/3]" },
];

const Card = ({ card, className = "" }) => (
  <a
    href={contact.instagram}
    target="_blank"
    rel="noreferrer"
    className={`group block rounded-2xl bg-paper p-2 shadow-xl shadow-canopy-deep/15 transition-transform duration-300 hover:z-10 hover:scale-[1.04] ${className}`}
    aria-label={`${card.label}, see more on Instagram`}
  >
    <span aria-hidden="true" className="absolute -top-2 left-5 h-4 w-12 rounded-md bg-lime" />
    <span className={`relative block overflow-hidden rounded-xl ${card.ratio}`}>
      <img src={card.src} alt={card.alt} className="h-full w-full object-cover" loading="lazy" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-canopy-deep/80 to-transparent p-3 pt-10">
        <span className="font-display text-lg font-semibold leading-tight text-paper lg:text-xl">{card.label}</span>
      </span>
    </span>
  </a>
);

const SocialSection = () => (
  <section className="overflow-hidden py-20 md:py-28">
    <div className="container-page text-center">
      <h2 className="text-4xl font-semibold text-canopy sm:text-5xl">Follow us on social media</h2>
      <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted">
        See what's happening in our nurseries and orchards: new plantings, first fruit, field days and harvest.
      </p>
      <ul className="mt-8 flex justify-center gap-4">
        {networks.map(({ key, label, Icon }) => (
          <li key={key}>
            <a
              href={socials[key]}
              target="_blank"
              rel="noreferrer"
              aria-label={`plantED on ${label}`}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-canopy text-paper transition-colors hover:bg-lime hover:text-canopy-deep"
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        ))}
      </ul>
    </div>

    {/* Desktop: scattered cards around the centre */}
    <div className="container-page relative mt-14 hidden h-[640px] lg:block">
      {cards.map((c) => (
        <Card key={c.label} card={c} className={`absolute ${c.pos}`} />
      ))}
      <CenterBlock className="absolute left-1/2 top-[58%] -translate-x-1/2 -translate-y-1/2" />
    </div>

    {/* Phones and tablets: swipeable row, then the button */}
    <div className="mt-12 lg:hidden">
      <ul className="flex snap-x gap-4 overflow-x-auto px-5 pb-4 pt-3 sm:px-8">
        {cards.map((c) => (
          <li key={c.label} className="relative w-56 shrink-0 snap-start">
            <Card card={{ ...c, ratio: "aspect-[4/5]" }} />
          </li>
        ))}
      </ul>
      <CenterBlock className="mt-8" />
    </div>
  </section>
);

const CenterBlock = ({ className = "" }) => (
  <div className={`text-center ${className}`}>
    <p className="font-display text-4xl font-semibold leading-tight text-canopy sm:text-5xl">
      Find us
      <br />
      on Instagram
    </p>
    <p className="mt-2 text-muted">{contact.instagramHandle}</p>
    <a href={contact.instagram} target="_blank" rel="noreferrer" className="btn-primary mt-6">
      <Instagram size={18} aria-hidden="true" /> Follow us
    </a>
  </div>
);

export default SocialSection;
