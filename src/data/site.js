// One place for contact details and navigation, so they stay the same everywhere.

export const contact = {
  phone: "+254 706 218 228",
  phoneHref: "tel:+254706218228",
  email: "Ed@planted.co.ke",
  instagram: "https://www.instagram.com/plantedkenya",
  instagramHandle: "@plantedkenya",
  location: "Nairobi, Kenya",
};

// Items with `children` show as a dropdown in the menu.
export const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Projects", path: "/projects" },
  {
    label: "Insights",
    path: "/insights",
    children: [
      { label: "Updates", path: "/insights/updates", desc: "News and videos from our farms" },
      { label: "Careers", path: "/insights/careers", desc: "Open roles and how to apply" },
    ],
  },
  { label: "Contact", path: "/contact" },
];

// Flat list for the footer.
export const footerLinks = navLinks.flatMap((l) => (l.children ? l.children : [l]));
