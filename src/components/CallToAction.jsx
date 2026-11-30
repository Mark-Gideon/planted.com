import { Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { contact } from "../data/site";

const CallToAction = ({
  title = "Planning a new orchard, or converting land to avocado?",
  text = "Tell us about your land and what you want to grow. We'll tell you what it will take.",
}) => {
  return (
    <section className="bg-canopy pb-24 pt-16 md:pb-32 md:pt-24">
      <div className="container-page grid gap-8 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <h2 className="text-3xl font-semibold text-paper sm:text-4xl lg:text-5xl">{title}</h2>
          <p className="mt-5 max-w-xl text-lg text-paper/80">{text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:col-span-4 md:flex-col md:items-start">
          <Link to="/contact" className="btn-lime">
            Start a conversation
          </Link>
          <a href={contact.phoneHref} className="flex items-center gap-2 font-medium text-paper hover:text-lime">
            <Phone size={16} /> {contact.phone}
          </a>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
