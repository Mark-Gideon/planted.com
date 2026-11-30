import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import CallToAction from "../components/CallToAction";
import PageHeader from "../components/PageHeader";
import banner from "../assets/images/banner-updates.webp";
import VideoCard from "../components/VideoCard";
import { updates, videos } from "../data/insights";

export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : null;

export const UpdateCard = ({ item }) => (
  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper shadow-sm transition-shadow hover:shadow-lg hover:shadow-canopy-deep/5">
    <img src={item.image} alt={item.imageAlt} className="aspect-[16/10] w-full object-cover" loading="lazy" />
    <div className="flex flex-1 flex-col p-6">
      <p className="text-sm text-muted">
        <span className="font-medium text-canopy">{item.category}</span>
        {item.date && <> · {formatDate(item.date)}</>}
      </p>
      <h3 className="mt-2 text-xl font-semibold leading-snug">{item.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{item.excerpt}</p>
      {item.link && (
        <Link to={item.link} className="btn-lime mt-6 self-start px-5 py-2 text-sm">
          Read more <ArrowRight size={15} aria-hidden="true" />
        </Link>
      )}
    </div>
  </article>
);

const Updates = () => (
  <>
    <PageHeader
      eyebrow="Insights"
      title="Updates"
      intro="News from our nurseries and orchards, and short videos from the field."
      image={banner}
      imageAlt="Mature avocado trees along a grassy row"
    />

    {videos.length > 0 && (
      <section className="py-16 md:py-20">
        <div className="container-page">
          <h2 className="text-3xl font-semibold sm:text-4xl">From the field</h2>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <VideoCard key={v.src} video={v} />
            ))}
          </div>
        </div>
      </section>
    )}

    <section className={`pb-20 md:pb-28 ${videos.length ? "" : "pt-16 md:pt-20"}`}>
      <div className="container-page">
        <h2 className="text-3xl font-semibold sm:text-4xl">Latest news</h2>
        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {updates.map((u) => (
            <UpdateCard key={u.slug} item={u} />
          ))}
        </div>
      </div>
    </section>

    <CallToAction />
  </>
);

export default Updates;
