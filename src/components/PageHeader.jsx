import { motion } from "framer-motion";
import Wave from "./Wave";

// Full-width photo banner for the inner pages, in the spirit of the original planted.co.ke:
// the title sits on a green tint over the photo.
const PageHeader = ({ title, intro, image, imageAlt, position = "center", eyebrow }) => (
  <section className="relative isolate flex min-h-[420px] items-center overflow-hidden bg-canopy-deep sm:min-h-[62vh]">
    <img
      src={image}
      alt={imageAlt}
      className="absolute inset-0 -z-10 h-full w-full object-cover"
      style={{ objectPosition: position }}
      fetchPriority="high"
    />
    <div className="absolute inset-0 -z-10 bg-gradient-to-r from-canopy-deep/90 via-canopy-deep/60 to-canopy-deep/10" />

    <motion.div
      className="container-page pb-24 pt-16 sm:pb-28"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {eyebrow && <p className="font-display text-lg italic text-lime">{eyebrow}</p>}
      <h1 className="mt-2 max-w-3xl text-[2.75rem] font-semibold text-paper sm:text-6xl lg:text-7xl">{title}</h1>
      {intro && <p className="mt-5 max-w-xl text-lg leading-relaxed text-paper/85">{intro}</p>}
    </motion.div>

    <div className="absolute inset-x-0 bottom-0">
      <Wave className="text-paper" />
    </div>
  </section>
);

export default PageHeader;
