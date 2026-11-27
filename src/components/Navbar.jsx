import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { LuAperture, LuSearch, LuMenu, LuX } from "react-icons/lu";
import { useLang } from "../context/LangContext";

export default function Navbar() {
  const { t, toggleLang } = useLang();
  const [open, setOpen] = useState(false);

  const links = [
    { to: "/", label: t.nav.home, end: true },
    { to: "/blog", label: t.nav.blog },
    { to: "/about", label: t.nav.about },
  ];

  // NavLink gives us isActive: the current page becomes an orange pill
  const pillClass = ({ isActive }) =>
    `rounded-full px-5 py-2.5 text-sm font-semibold transition ${
      isActive
        ? "bg-orange-500 text-white"
        : "text-neutral-400 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-40 h-24 border-b border-white/10 bg-[#0a0a0a]/90 backdrop-blur">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-orange-500 text-orange-500">
            <LuAperture size={26} />
          </span>
          <span className="leading-tight">
            <span className="block text-2xl font-extrabold text-white">
              {t.brand}
            </span>
            <span className="block text-xs text-orange-500">{t.tagline}</span>
          </span>
        </Link>

        {/* Pill navigation (desktop) */}
        <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={pillClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleLang}
            className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-neutral-300 hover:border-orange-500/50 hover:text-white"
          >
            {t.langBtn}
          </button>
          <Link
            to="/blog"
            aria-label="search"
            className="hidden text-neutral-400 hover:text-white sm:block"
          >
            <LuSearch size={20} />
          </Link>
          <Link
            to="/blog"
            className="hidden rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 hover:brightness-110 sm:block"
          >
            {t.nav.start}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="rounded-xl border border-white/10 p-2.5 md:hidden"
            aria-label="menu"
          >
            {open ? <LuX size={20} /> : <LuMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav className="absolute inset-x-0 top-full flex flex-col gap-2 border-b border-white/10 bg-[#0a0a0a] p-4 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={pillClass}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
