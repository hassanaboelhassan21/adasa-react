import { Link } from "react-router-dom";
import { useLang } from "../context/LangContext";

export default function NotFound() {
  const { t } = useLang();

  return (
    <section className="hero-bg flex flex-col items-center px-4 py-32 text-center">
      <p className="text-gradient text-9xl font-extrabold">404</p>
      <h1 className="mt-6 text-3xl font-bold">{t.notFound.title}</h1>
      <p className="mt-3 max-w-md text-neutral-400">{t.notFound.text}</p>
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        <Link
          to="/"
          className="rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 font-bold text-white hover:brightness-110"
        >
          {t.notFound.home}
        </Link>
        <Link
          to="/blog"
          className="rounded-full border border-white/15 px-8 py-4 font-bold hover:bg-white/5"
        >
          {t.nav.blog}
        </Link>
      </div>
    </section>
  );
}
