import { Link } from "react-router-dom";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import logo from "../assets/images/logo.jpg";
import { contact, footerLinks } from "../data/site";
import Wave from "./Wave";

const Footer = () => {
  return (
    // The wave overlaps the bottom of whatever section comes before it.
    <footer className="relative -mt-[44px] sm:-mt-[70px]">
      <Wave className="text-cream" />
      <div className="bg-cream text-ink/80">
        <div className="container-page grid gap-12 pb-14 pt-6 md:grid-cols-12 md:pb-16">
          <div className="md:col-span-4">
            {/* The original logo, unchanged, on its own white background */}
            <div className="inline-block rounded-2xl bg-white p-3 shadow-sm">
              <img src={logo} alt="plantED, 0706 218 228, www.planted.co.ke" className="h-36 w-auto" width="1170" height="1014" loading="lazy" />
            </div>
            <p className="mt-6 max-w-sm leading-relaxed text-muted">
              Grafted seedlings, orchard design, planting and advice for avocado growers across East Africa.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 md:col-start-6">
            <h2 className="font-sans text-base font-semibold text-canopy">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="transition-colors hover:text-canopy">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-sans text-base font-semibold text-canopy">Get in touch</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a href={contact.phoneHref} className="flex items-center gap-3 transition-colors hover:text-canopy">
                  <Phone size={16} className="shrink-0 text-canopy" /> {contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`} className="flex items-center gap-3 transition-colors hover:text-canopy">
                  <Mail size={16} className="shrink-0 text-canopy" /> {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3 transition-colors hover:text-canopy">
                  <Instagram size={16} className="shrink-0 text-canopy" /> {contact.instagramHandle}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="shrink-0 text-canopy" /> {contact.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-canopy-deep">
          <div className="container-page flex flex-col gap-2 py-5 text-sm text-paper/70 sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} plantED. All rights reserved.</p>
            <p>Planted in Kenya.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
