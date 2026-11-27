import { Link } from "react-router-dom";
import { LuClock, LuChevronLeft } from "react-icons/lu";
import { useLang } from "../context/LangContext";
import { formatDate, formatReadTime } from "../utils/format";
import CategoryBadge from "./CategoryBadge";

export default function PostCard({ post, view = "grid" }) {
  const { lang } = useLang();
  const isList = view === "list";

  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group overflow-hidden rounded-3xl border border-white/10 bg-[#161616] transition hover:-translate-y-1 hover:border-orange-500/40 ${
        isList ? "flex flex-col md:flex-row" : "flex flex-col"
      }`}
    >
      {/* Image + category badge on top of it */}
      <div
        className={`relative overflow-hidden ${isList ? "h-56 md:h-auto md:w-80 md:shrink-0" : "h-64"}`}
      >
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute start-4 top-4">
          <CategoryBadge name={post.category} variant="overlay" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <LuClock /> {formatReadTime(post.readTime, lang)}
            </span>
            <span>•</span>
            <span>{formatDate(post.date, lang)}</span>
          </div>
          <h3 className="mt-4 line-clamp-2 text-xl font-bold leading-snug text-white">
            {post.title}
          </h3>
          <p className="mt-3 line-clamp-2 text-sm leading-7 text-neutral-400">
            {post.excerpt}
          </p>
        </div>

        {/* Author + round arrow button */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5">
          <div className="flex items-center gap-3">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="h-11 w-11 rounded-full object-cover"
            />
            <div>
              <p className="text-sm font-bold text-white">{post.author.name}</p>
              <p className="text-xs text-neutral-500">{post.author.role}</p>
            </div>
          </div>
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-500/40 text-orange-500 transition group-hover:bg-orange-500 group-hover:text-white">
            <LuChevronLeft className="ltr:rotate-180" />
          </span>
        </div>
      </div>
    </Link>
  );
}
