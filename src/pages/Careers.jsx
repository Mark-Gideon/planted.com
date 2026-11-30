import { Briefcase, Mail, MapPin } from "lucide-react";
import team from "../assets/images/team.webp";
import { jobs } from "../data/insights";
import { contact } from "../data/site";
import { formatDate } from "./Updates";

const Careers = () => (
  <>
    <section className="bg-cream pb-16 pt-12 md:pb-20 md:pt-16">
      <div className="container-page grid gap-10 md:grid-cols-12 md:items-center">
        <div className="md:col-span-6">
          <p className="font-display text-lg italic text-canopy">Insights</p>
          <h1 className="mt-2 text-[2.75rem] font-semibold sm:text-6xl">Careers</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            If you care about good orchards and the people who run them, we'd like to hear from you, whether you
            work in a nursery, in the field or in farm management.
          </p>
        </div>
        <img
          src={team}
          alt="Members of the plantED team laughing together in a nursery"
          className="aspect-[3/2] w-full rounded-2xl object-cover md:col-span-5 md:col-start-8"
        />
      </div>
    </section>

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
