import { Link } from "react-router-dom";
import {
  LuArrowLeft,
  LuChevronLeft,
  LuInfo,
  LuNewspaper,
  LuUsers,
  LuFolderOpen,
  LuPenTool,
} from "react-icons/lu";
import { useData } from "../context/DataContext";
import { useLang } from "../context/LangContext";
import { categoryIcons } from "../utils/categoryIcons";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import FeaturedCard from "../components/FeaturedCard";
import SectionBadge from "../components/SectionBadge";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import Newsletter from "../components/Newsletter";

const statIcons = [LuNewspaper, LuUsers, LuFolderOpen, LuPenTool];

export default function Home() {
  const { posts, categoryStats, loading, error } = useData();
  const { t, catLabel } = useLang();

  if (loading) return <Loader />;
  if (error) return <p className="py-32 text-center text-red-500">{t.error}</p>;

  const featured = posts.filter((p) => p.featured);
  const latest = posts.filter((p) => !p.featured).slice(0, 3); // latest = not featured

  return (
    <>
      {/* Hero */}
      <section className="hero-bg px-4 py-24 text-center">
        <div className="mx-auto max-w-4xl">
          <SectionBadge>{t.hero.badge}</SectionBadge>

          <h1 className="mt-8 text-5xl font-extrabold leading-tight md:text-7xl">
            <span className="block">
              {t.hero.title1}{" "}
              <span className="text-gradient">{t.hero.highlight}</span>
            </span>
            <span className="block">{t.hero.title2}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-xl leading-9 text-neutral-400">
            {t.hero.subtitle}
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/blog"
              className="flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-4 font-bold text-white shadow-lg shadow-orange-500/20 hover:brightness-110"
            >
              {t.hero.explore} <LuArrowLeft className="ltr:rotate-180" />
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-3 rounded-full border border-white/15 px-8 py-4 font-bold text-white hover:bg-white/5"
            >
              {t.hero.more} <LuInfo />
            </Link>
          </div>

          <div className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-5 md:grid-cols-4">
            {t.hero.stats.map((s, i) => (
              <StatCard
                key={s.label}
                icon={statIcons[i]}
                value={s.value}
                label={s.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured posts */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <SectionHeading
          badge={t.featured.badge}
          title={t.featured.title}
          subtitle={t.featured.subtitle}
          action={
            <Link
              to="/blog"
              className="flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3 font-bold text-white hover:brightness-110"
            >
              {t.featured.viewAll} <LuChevronLeft className="ltr:rotate-180" />
            </Link>
          }
        />
        <div className="flex flex-col gap-10">
          {featured.map((post) => (
            <FeaturedCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Latest posts */}
      <section className="mx-auto max-w-6xl px-4 pb-24">
        <SectionHeading
          badge={t.latest.badge}
          title={t.latest.title}
          subtitle={t.latest.subtitle}
          action={
            <Link
              to="/blog"
              className="flex items-center gap-2 font-bold text-orange-500 hover:underline"
            >
              {t.latest.viewAll} <LuArrowLeft className="ltr:rotate-180" />
            </Link>
          }
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {latest.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Categories: each one opens the blog already filtered */}
      <section className="border-y border-white/5 bg-[#111] py-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            center
            badge={t.categories.badge}
            title={t.categories.title}
            subtitle={t.categories.subtitle}
          />
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {categoryStats.map((c) => {
              const Icon = categoryIcons[c.name];
              return (
                <Link
                  key={c.name}
                  to={`/blog?category=${encodeURIComponent(c.name)}`}
                  className="rounded-3xl border border-white/10 bg-[#161616] p-7 transition hover:-translate-y-1 hover:border-orange-500/40"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-orange-500/20 bg-orange-500/10 text-2xl text-orange-500">
                    {Icon && <Icon />}
                  </span>
                  <p className="mt-6 text-lg font-bold text-white">
                    {catLabel(c.name)}
                  </p>
                  <p className="mt-1 text-sm text-neutral-500">
                    {c.count} {t.categories.articles}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
