import headerImage from "../assets/images/banner-services.webp";
import svMulch from "../assets/images/sv-mulch.webp";
import svTrunk from "../assets/images/sv-trunk.webp";
import svBee from "../assets/images/sv-bee.webp";
import svFruit from "../assets/images/sv-fruit.webp";
import svCluster from "../assets/images/sv-cluster.webp";
import svGrafts from "../assets/images/sv-grafts.webp";
import svCrates from "../assets/images/sv-crates.webp";
import svDripRows from "../assets/images/sv-drip-rows.webp";
import svTreesCrates from "../assets/images/sv-trees-crates.webp";
import svAerial from "../assets/images/sv-aerial.webp";
import svDrip from "../assets/images/sv-drip.webp";
import svNursery from "../assets/images/sv-nursery.webp";
import svSeedlings from "../assets/images/sv-seedlings.webp";
import svCut from "../assets/images/sv-cut.webp";
import svPair from "../assets/images/sv-pair.webp";
import svSlices from "../assets/images/sv-slices.webp";
import ImageStrip from "../components/ImageStrip";
import fieldRows from "../assets/images/field-rows.webp";
import PageHeader from "../components/PageHeader";
import CallToAction from "../components/CallToAction";
import { services } from "../data/content";

// Photos for the scrolling strip, each tagged with the service it shows.
const strip = [
  { src: svMulch, label: "Sustainable farming", caption: "Mulched rows keep the soil cool and hold moisture.", alt: "Mulch laid along a row of avocado trees" },
  { src: svGrafts, label: "Crop advisory", caption: "Choosing the right variety starts in the nursery.", alt: "Grafted avocado seedlings tagged by variety" },
  { src: svDripRows, label: "Farm operations", caption: "Rows marked, drip lines laid, trees planted on time.", alt: "Young trees planted along drip lines" },
  { src: svAerial, label: "Farm technology", caption: "Drone views show how every block is growing.", alt: "Aerial view of crop rows" },
  { src: svSeedlings, label: "Training for farmers", caption: "Hands-on nursery practice our teams can use the next day.", alt: "Rows of grafted seedlings ready for planting" },
  { src: svCrates, label: "Market access", caption: "Field crates ready for harvest and the packhouse.", alt: "Stacks of green field crates in a packhouse" },
  { src: svBee, label: "Sustainable farming", caption: "Bees and biodiversity help set a good crop.", alt: "A bee on avocado flowers" },
  { src: svCluster, label: "Crop advisory", caption: "Nutrition and timing decide fruit size and quality.", alt: "A cluster of Hass avocados" },
  { src: svTreesCrates, label: "Farm operations", caption: "Trees staged in crates before going into the field.", alt: "Young avocado trees in crates" },
  { src: svDrip, label: "Farm technology", caption: "Drip irrigation puts water exactly where roots need it.", alt: "A young tree beside a drip line" },
  { src: svNursery, label: "Training for farmers", caption: "Good grafting and nursery hygiene, taught on site.", alt: "Grafted avocado seedlings under shade net" },
  { src: svPair, label: "Market access", caption: "Fruit picked to the standard buyers expect.", alt: "Two freshly picked Hass avocados" },
  { src: svTrunk, label: "Sustainable farming", caption: "Whitewashed trunks protect young bark from sun.", alt: "A whitewashed avocado trunk" },
  { src: svFruit, label: "Crop advisory", caption: "Harvest timing advice for the best oil content.", alt: "Hass avocados hanging on the tree" },
  { src: svCut, label: "Market access", caption: "From the orchard to the table.", alt: "Avocado halves on a board" },
  { src: svSlices, label: "Market access", caption: "Ripe, creamy and ready to eat.", alt: "Slices of avocado on a wooden board" },
];

const Services = () => {
  return (
    <>
      <PageHeader
        title="Services"
        intro="Support for every part of an orchard, from choosing the site to selling the fruit."
        image={headerImage}
        imageAlt="Rows of avocado trees stretching toward the hills"
      />

      <section className="py-20 md:py-28">
        <div className="container-page">
          <ul>
            {services.map((s) => (
              <li
                key={s.title}
                className="grid gap-6 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-12"
              >
                <div className="flex items-start gap-4 md:col-span-4">
                  <s.icon className="mt-1 h-7 w-7 shrink-0 text-leaf" strokeWidth={1.6} aria-hidden="true" />
                  <h2 className="text-2xl font-semibold sm:text-3xl">{s.title}</h2>
                </div>
                <p className="text-lg leading-relaxed text-muted md:col-span-5">{s.desc}</p>
                <ul className="space-y-2 md:col-span-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-baseline gap-3 text-ink">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full bg-leaf" />
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <figure className="container-page pb-16 md:pb-20">
        <img
          src={fieldRows}
          alt="Young avocado trees in crates lined up across a field before planting"
          className="aspect-[16/9] w-full rounded-2xl object-cover sm:aspect-[21/9]"
          loading="lazy"
        />
        <figcaption className="mt-3 text-sm text-muted">Young trees lined up across the field, ready to plant.</figcaption>
      </figure>

      <section className="pb-20 md:pb-28">
        <div className="container-page mb-10">
          <h2 className="text-3xl font-semibold sm:text-4xl">Our services in the field</h2>
        </div>
        <ImageStrip items={strip} seconds={110} height="h-80 sm:h-96" />
      </section>

      <CallToAction title="Ready to get started?" text="Let's talk about what your farm needs and where we can help." />
    </>
  );
};

export default Services;
