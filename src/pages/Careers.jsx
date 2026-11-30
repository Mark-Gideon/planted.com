import { Briefcase, Mail, MapPin } from "lucide-react";
import banner from "../assets/images/banner-careers.webp";
import PageHeader from "../components/PageHeader";
import { jobs } from "../data/insights";
import { contact } from "../data/site";
import { formatDate } from "./Updates";

const Careers = () => (
  <>
    <PageHeader
      eyebrow="Insights"
      title="Careers"
      intro="If you care about good orchards and the people who run them, we'd like to hear from you, whether you work in a nursery, in the field or in farm management."
      image={banner}
      imageAlt="Rows of mature avocado trees under a blue sky"
    />

    <section className="py-16 md:py-24">
      <div className="container-page max-w-4xl">
        <h2 className="text-3xl font-semibold sm:text-4xl">Open roles</h2>

        {jobs.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-line p-8 md:p-10">
            <p className="text-xl font-semibold text-ink">There are no open roles right now.</p>
            <p className="mt-3 max-w-xl leading-relaxed text-muted">
              Send your CV and a short note about the work you're looking for. We'll keep it on file and get in touch
              when a role comes up.
            </p>
            <a href={`mailto:${contact.email}?subject=CV for plantED`} className="btn-primary mt-6">
              <Mail size={16} aria-hidden="true" /> Email your CV
            </a>
          </div>
        ) : (
          <ul className="mt-8 divide-y divide-line border-y border-line">
            {jobs.map((j) => (
              <li key={j.title} className="grid gap-4 py-8 md:grid-cols-[1fr_auto] md:items-center">
                <div>
                  <h3 className="text-2xl font-semibold">{j.title}</h3>
                  <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                    <span className="flex items-center gap-1.5"><MapPin size={14} className="text-murram" /> {j.location}</span>
                    <span className="flex items-center gap-1.5"><Briefcase size={14} className="text-canopy" /> {j.type}</span>
                    {j.applyBy && <span>Apply by {formatDate(j.applyBy)}</span>}
                  </p>
                  <p className="mt-3 max-w-2xl leading-relaxed text-muted">{j.summary}</p>
                </div>
                <a href={`mailto:${contact.email}?subject=Application: ${encodeURIComponent(j.title)}`} className="btn-primary">
                  Apply by email
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  </>
);

export default Careers;
