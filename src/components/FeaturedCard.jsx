import { Link } from "react-router-dom";
import { LuClock, LuStar, LuArrowLeft } from "react-icons/lu";
import { useLang } from "../context/LangContext";
import { formatReadTime } from "../utils/format";
import CategoryBadge from "./CategoryBadge";

export default function FeaturedCard({ post }) {
  const { t, lang } = useLang();

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#161616] transition hover:border-orange-500/40 md:min-h-[420px] md:flex-row"
    >
      {/* Image is the first child => on the right side in Arabic */}
      <div className="relative h-64 overflow-hidden md:h-auto md:w-1/2">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute start-5 top-5 flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-1.5 text-xs font-bold text-white">
          <LuStar /> {t.featured.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-8 md:p-10">
        <div className="flex items-center gap-3 text-sm text-neutral-500">
          <CategoryBadge name={post.category} />
          <span className="flex items-center gap-1.5">
            <LuClock /> {formatReadTime(post.readTime, lang)}
          </span>
        </div>

        <h3 className="mt-6 text-2xl font-extrabold leading-snug text-white md:text-3xl">
          {post.title}
        </h3>
        <p className="mt-4 text-lg leading-8 text-neutral-400">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between pt-8">
          <div className="flex items-center gap-3">
            <div className="relative">
              <img
                src={post.author.avatar}
                alt={post.author.name}
                className="h-14 w-14 rounded-full border-2 border-white/10 object-cover"
              />
              <span className="absolute bottom-0 end-0 h-3.5 w-3.5 rounded-full bg-orange-500 ring-2 ring-[#161616]" />
            </div>
            <div className="text-sm">
              <p className="font-bold text-white">{post.author.name}</p>
              <p className="text-neutral-500">{post.author.role}</p>
            </div>
          </div>

          <span className="flex items-center gap-2 font-bold text-orange-500">
            {t.readArticle} <LuArrowLeft className="ltr:rotate-180" />
          </span>
        </div>
      </div>
    </Link>
  );
}
