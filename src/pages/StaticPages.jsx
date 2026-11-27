import { Link } from "react-router-dom";
import {
  LuBookOpen,
  LuPenTool,
  LuNewspaper,
  LuUsers,
  LuTarget,
  LuZap,
  LuHeartHandshake,
  LuRefreshCw,
  LuMail,
  LuCheck,
} from "react-icons/lu";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";
import SectionBadge from "../components/SectionBadge";
import SectionHeading from "../components/SectionHeading";
import StatCard from "../components/StatCard";
import SocialLinks from "../components/SocialLinks";

const statIcons = [LuUsers, LuNewspaper, LuPenTool, LuBookOpen];
const valueIcons = [LuTarget, LuZap, LuHeartHandshake, LuRefreshCw];

export function About() {
  const { t } = useLang();
  const { posts, siteInfo } = useData();
  const a = t.about;

  // Unique authors from the posts (change 9 to show more or fewer)
  const authors = [];
  posts.forEach((p) => {
    if (!authors.some((x) => x.name === p.author.name)) authors.push(p.author);
  });
  const team = authors.slice(0, 9);

  return (
    <>
      {/* Hero */}
      <section className="hero-bg px-4 py-24 text-center">
        <SectionBadge>{a.badge}</SectionBadge>
        <h1 className="mx-auto mt-8 max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
          {a.title1} <span className="text-gradient">{a.highlight}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-neutral-400">
          {a.text}
        </p>

        <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-5 md:grid-cols-4">
          {a.stats.map((s, i) => (
            <StatCard
              key={s.label}
              icon={statIcons[i]}
              value={s.value}
              label={s.label}
            />
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-white/5 bg-[#111] px-4 py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="flex items-center justify-center gap-4 text-4xl font-extrabold">
              <span className="h-9 w-1 rounded bg-orange-500" />
              {a.valuesTitle}
              <span className="h-9 w-1 rounded bg-orange-500" />
            </h2>
            <p className="mt-4 text-lg text-neutral-400">{a.valuesSubtitle}</p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {a.values.map((v, i) => {
              const Icon = valueIcons[i];
              return (
                <div
                  key={v.title}
                  className="rounded-3xl border border-white/10 bg-[#161616] p-8 text-center"
                >
                  <Icon className="mx-auto text-5xl text-orange-500" />
                  <h3 className="mt-5 text-xl font-bold">{v.title}</h3>
                  <p className="mt-2 text-sm text-neutral-500">{v.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="mx-auto max-w-6xl px-4 py-24">
        <SectionHeading
          center
          badge={a.teamBadge}
          title={a.teamTitle}
          subtitle={a.teamSubtitle}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((author) => (
            <div
              key={author.name}
              className="rounded-3xl border border-white/10 bg-[#161616] p-8 text-center"
            >
              <div className="relative mx-auto h-28 w-28">
                <img
                  src={author.avatar}
                  alt={author.name}
                  className="h-full w-full rounded-full border-4 border-white/10 object-cover"
                />
                <span className="absolute bottom-1 start-1 flex h-7 w-7 items-center justify-center rounded-full bg-orange-500 text-white ring-4 ring-[#161616]">
                  <LuCheck size={14} />
                </span>
              </div>
              <h3 className="mt-5 text-xl font-bold">{author.name}</h3>
              <p className="mt-1 text-sm text-orange-500">{author.role}</p>
              <SocialLinks
                keys={["twitter", "github", "linkedin"]}
                size="sm"
                className="mt-5 justify-center"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 px-4 py-24 text-center text-white">
        <h2 className="text-4xl font-extrabold md:text-5xl">{a.ctaTitle}</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-9 text-white/90">
          {a.ctaText}
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={`mailto:${siteInfo?.email || ""}`}
            className="flex items-center gap-2 rounded-2xl bg-black px-8 py-4 font-bold text-white hover:bg-neutral-900"
          >
            {a.contact} <LuMail />
          </a>
          <Link
            to="/blog"
            className="rounded-2xl border border-white/50 px-8 py-4 font-bold hover:bg-white/10"
          >
            {a.browse}
          </Link>
        </div>
      </section>
    </>
  );
}

// One reusable layout for Terms / Privacy
function InfoPage({ page }) {
  return (
    <section className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="text-4xl font-extrabold md:text-5xl">{page.title}</h1>
      <div className="mt-10 space-y-5">
        {page.sections.map((s) => (
          <div
            key={s.h}
            className="rounded-2xl border border-white/10 bg-[#161616] p-6"
          >
            <h2 className="mb-2 text-xl font-bold text-orange-500">{s.h}</h2>
            <p className="leading-8 text-neutral-400">{s.p}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Terms() {
  const { t } = useLang();
  return <InfoPage page={t.terms} />;
}

export function Privacy() {
  const { t } = useLang();
  return <InfoPage page={t.privacy} />;
}
