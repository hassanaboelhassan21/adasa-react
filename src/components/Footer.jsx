import { useState } from "react";
import { Link } from "react-router-dom";
import { LuHeart } from "react-icons/lu";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";
import SocialLinks from "./SocialLinks";

// Column title with a small orange line after it
function ColTitle({ children }) {
  return (
    <h4 className="mb-6 flex items-center gap-3 font-bold text-white">
      {children}
      <span className="h-0.5 w-10 bg-orange-500" />
    </h4>
  );
}

export default function Footer() {
  const { t, catLabel } = useLang();
  const { categories } = useData();
  const f = t.footer;

  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDone(true);
    setEmail("");
  };

  const linkClass = "text-neutral-500 transition hover:text-orange-500";

  return (
    <footer className="soft-glow border-t border-white/10 bg-[#0a0a0a]">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-2xl font-extrabold">
              {t.brand.charAt(0)}
            </span>
            <span className="text-2xl font-extrabold">{t.brand}</span>
          </div>
          <p className="mt-6 leading-8 text-neutral-500">{f.about}</p>
          <SocialLinks className="mt-6" />
        </div>

        {/* Explore */}
        <div>
          <ColTitle>{f.explore}</ColTitle>
          <ul className="space-y-4">
            <li>
              <Link to="/" className={linkClass}>
                {t.nav.home}
              </Link>
            </li>
            <li>
              <Link to="/blog" className={linkClass}>
                {t.nav.blog}
              </Link>
            </li>
            <li>
              <Link to="/about" className={linkClass}>
                {t.nav.about}
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories: each one opens the blog already filtered */}
        <div>
          <ColTitle>{f.categories}</ColTitle>
          <ul className="space-y-4">
            {categories.map((c) => (
              <li key={c.name}>
                <Link
                  to={`/blog?category=${encodeURIComponent(c.name)}`}
                  className={linkClass}
                >
                  {catLabel(c.name)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <ColTitle>{f.stay}</ColTitle>
          <p className="mb-5 text-neutral-500">{f.stayText}</p>
          {done ? (
            <p className="font-bold text-orange-500">{t.newsletter.success}</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={f.placeholder}
                className="w-full rounded-2xl border border-white/10 bg-[#161616] px-5 py-4 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-orange-500/60"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-gradient-to-r from-orange-500 to-orange-600 py-4 font-bold text-white hover:brightness-110"
              >
                {f.subscribe}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-neutral-500 sm:flex-row">
          <p className="flex items-center gap-1.5">
            © {new Date().getFullYear()} {t.brand}. {f.madeWith}{" "}
            <LuHeart className="fill-orange-500 text-orange-500" /> {f.rights}
          </p>
          <div className="flex gap-6">
            <Link to="/terms" className="hover:text-orange-500">
              {f.terms}
            </Link>
            <Link to="/privacy" className="hover:text-orange-500">
              {f.privacy}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
