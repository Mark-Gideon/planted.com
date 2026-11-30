// ─────────────────────────────────────────────────────────────
// UPDATES, VIDEOS AND CAREERS
// Edit this file to post news, add a video or list a job.
// Newest items go at the TOP of each list.
// ─────────────────────────────────────────────────────────────

import packedFruit from "../assets/images/packed-fruit.webp";
import teaEstate from "../assets/images/tea-estate.webp";
import stageFruit from "../assets/images/stage-fruit.webp";

// NEWS / UPDATES
// date: write it like "2026-11-30" (leave it out if you don't want a date shown)
// category: a short word such as "Projects", "Nursery", "Farm visit", "Advice"
// link: where "Read more" goes (leave it out to hide the button)
export const updates = [
  {
    slug: "chemusot-first-phase",
    link: "/projects#chemusot",
    category: "Projects",
    title: "First 32 hectares planted at Chemusot",
    excerpt:
      "The first phase of converting the Chemusot tea estate to avocado is in the ground, 40% of the 80-hectare orchard planned.",
    image: teaEstate,
    imageAlt: "Tea estate with a red murram road",
  },
  {
    slug: "mutara-spacing",
    link: "/projects#mutara",
    category: "Projects",
    title: "Mutara Orchards planted on 6 × 4 m spacing",
    excerpt:
      "Every new block at Mutara follows the same layout, with Hass and Fuerte trees and Napier grass windbreaks.",
    image: packedFruit,
    imageAlt: "Hass avocados packed in green crates",
  },
  {
    slug: "souk-assessment",
    link: "/projects#souk",
    category: "Advice",
    title: "Site assessments for Souk Farms in Rwanda",
    excerpt:
      "Soil, drainage and irrigation plans for two regions, including raised mounds to protect roots from waterlogging.",
    image: stageFruit,
    imageAlt: "Avocados growing on a tree",
  },
];

// VIDEOS
// 1. Export the video from your phone as MP4 (H.264). Keep it under about 1 minute and 20 MB.
// 2. Put the file in the  public/videos/  folder, e.g. public/videos/nursery-tour.mp4
// 3. Add an entry below. `poster` is the still image shown before the video plays:
//    import it at the top of this file, e.g.  import stageNursery from "../assets/images/stage-nursery.webp";
// Videos only appear on the site once this list has at least one entry.
export const videos = [
  // {
  //   title: "A walk through the nursery",
  //   text: "Grafted Hass seedlings getting ready for the field.",
  //   src: "/videos/nursery-tour.mp4",
  //   poster: stageNursery,
  //   vertical: true, // set true for videos filmed upright on a phone
  // },
];

// CAREERS
// Add a job like this. When the list is empty the page says there are no open roles.
// {
//   title: "Farm supervisor",
//   location: "Laikipia, Kenya",
//   type: "Full time",
//   summary: "Run day-to-day work on a 30-hectare avocado orchard.",
//   applyBy: "2026-12-31",
// },
export const jobs = [];
