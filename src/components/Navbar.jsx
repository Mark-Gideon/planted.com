import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import logo from "../assets/images/logo.jpg";
import { navLinks } from "../data/site";

const linkBase =
  "relative py-2 text-[0.95rem] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-lime after:transition-transform after:duration-300";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null);
  const { pathname } = useLocation();
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus when the page changes.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMobileSub(null);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-paper transition-shadow duration-300 ${
        scrolled ? "shadow-[0_2px_18px_rgba(15,59,44,0.08)]" : ""
      }`}
    >
      <div className="container-page flex h-[80px] items-center justify-between gap-6">
        <Link to="/" className="flex shrink-0 items-center" aria-label="plantED home">
          <img src={logo} alt="plantED" className="h-[68px] w-auto" width="1170" height="1014" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) =>
              link.children ? (
                <DesktopDropdown key={link.path} link={link} pathname={pathname} />
              ) : (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `${linkBase} ${
                        isActive
                          ? "font-medium text-canopy after:scale-x-100"
                          : "text-muted hover:text-ink after:scale-x-0 hover:after:scale-x-100"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ),
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link to="/contact" className="btn-primary hidden px-5 py-2.5 text-sm sm:inline-flex">
            Talk to us
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-canopy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 top-[80px] overflow-y-auto border-t border-line bg-paper lg:hidden"
          >
            <ul className="container-page py-6">
              {navLinks.map((link) => (
                <li key={link.path} className="border-b border-line">
                  {link.children ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileSub(mobileSub === link.path ? null : link.path)}
                        aria-expanded={mobileSub === link.path}
                        className={`flex w-full items-center justify-between py-4 font-display text-2xl ${
                          pathname.startsWith(link.path) ? "text-canopy" : "text-ink"
                        }`}
                      >
                        {link.label}
                        <ChevronDown
                          size={22}
                          className={`transition-transform ${mobileSub === link.path ? "rotate-180" : ""}`}
                        />
                      </button>
                      {mobileSub === link.path && (
                        <ul className="pb-4 pl-4">
                          {link.children.map((c) => (
                            <li key={c.path}>
                              <NavLink
                                to={c.path}
                                className={({ isActive }) =>
                                  `block py-2.5 text-lg ${isActive ? "text-canopy" : "text-muted"}`
                                }
                              >
                                {c.label}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink
                      to={link.path}
                      end={link.path === "/"}
                      className={({ isActive }) =>
                        `block py-4 font-display text-2xl ${isActive ? "text-canopy" : "text-ink"}`
                      }
                    >
                      {link.label}
                    </NavLink>
                  )}
                </li>
              ))}
              <li className="pt-8">
                <Link to="/contact" className="btn-primary w-full">
                  Talk to us
                </Link>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

// Opens on hover or keyboard focus; closes on Escape or when focus leaves.
const DesktopDropdown = ({ link, pathname }) => {
  const [show, setShow] = useState(false);
  const ref = useRef(null);
  const active = pathname.startsWith(link.path);

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onBlur={(e) => {
        if (!ref.current?.contains(e.relatedTarget)) setShow(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setShow(false);
      }}
    >
      <button
        type="button"
        onClick={() => setShow((v) => !v)}
        aria-expanded={show}
        aria-haspopup="true"
        className={`${linkBase} flex items-center gap-1 ${
          active ? "font-medium text-canopy after:scale-x-100" : "text-muted hover:text-ink after:scale-x-0"
        }`}
      >
        {link.label}
        <ChevronDown size={16} className={`transition-transform ${show ? "rotate-180" : ""}`} />
      </button>

      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.15 }}
            className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
          >
            <div className="overflow-hidden rounded-xl border border-line bg-paper p-2 shadow-xl shadow-canopy-deep/10">
              {link.children.map((c) => (
                <NavLink
                  key={c.path}
                  to={c.path}
                  onClick={() => setShow(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-4 py-3 transition-colors hover:bg-cream ${isActive ? "bg-cream" : ""}`
                  }
                >
                  <span className="block font-medium text-ink">{c.label}</span>
                  <span className="block text-sm text-muted">{c.desc}</span>
                </NavLink>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
};

export default Navbar;
