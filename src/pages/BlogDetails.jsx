import { Link, useParams } from "react-router-dom";
import { LuArrowRight, LuClock } from "react-icons/lu";
import { useData } from "../context/DataContext";
import { useLang } from "../context/LangContext";
import { formatDate, formatReadTime } from "../utils/format";
import Loader from "../components/Loader";
import CategoryBadge from "../components/CategoryBadge";
import PostCard from "../components/PostCard";
import NotFound from "./NotFound";

export default function BlogDetails() {
  const { slug } = useParams(); // from the route: blog/:slug
  const { posts, loading, error } = useData();
  const { t, lang } = useLang();

  if (loading) return <Loader />;
  if (error) return <p className="py-32 text-center text-red-500">{t.error}</p>;

  const post = posts.find((p) => p.slug === slug);

  // Wrong slug => show the 404 page
  if (!post) return <NotFound />;

  const related = posts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 2);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 font-bold text-orange-500 hover:underline"
      >
        <LuArrowRight className="ltr:rotate-180" /> {t.details.back}
      </Link>

      {/* The article text is Arabic, so this block is always rtl */}
      <article dir="rtl" lang="ar" className="mt-8">
        <CategoryBadge name={post.category} />
        <h1 className="mt-5 text-3xl font-extrabold leading-snug md:text-5xl">
          {post.title}
        </h1>

        <div className="mt-6 flex items-center gap-3">
          <img
            src={post.author.avatar}
            alt={post.author.name}
            className="h-12 w-12 rounded-full object-cover"
          />
          <div className="text-sm">
            <p className="font-bold text-white">
              {post.author.name}{" "}
              <span className="font-normal text-neutral-500">
                · {post.author.role}
              </span>
            </p>
            <p className="flex items-center gap-2 text-neutral-500">
              {formatDate(post.date, lang)} <span>•</span>
              <LuClock /> {formatReadTime(post.readTime, lang)}
            </p>
          </div>
        </div>

        <img
          src={post.image}
          alt={post.title}
          className="my-10 h-64 w-full rounded-3xl object-cover md:h-96"
        />

        {/* content is plain text: blocks separated by \n\n, headings start with "## " */}
        <div>
          {post.content.split("\n\n").map((block, i) =>
            block.startsWith("## ") ? (
              <h2 key={i} className="mb-3 mt-10 text-2xl font-bold text-white">
                {block.replace("## ", "")}
              </h2>
            ) : (
              <p key={i} className="mb-5 text-lg leading-9 text-neutral-300">
                {block}
              </p>
            ),
          )}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-white/10 pt-8">
          <span className="font-bold text-white">{t.details.tags}:</span>
          {post.tags.map((tag) => (
            <Link
              key={tag}
              to={`/blog?q=${encodeURIComponent(tag)}`}
              className="rounded-full border border-white/10 bg-[#161616] px-4 py-1.5 text-sm text-neutral-300 hover:border-orange-500/50 hover:text-orange-500"
            >
              #{tag}
            </Link>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-extrabold">{t.details.related}</h2>
          <div className="grid gap-8 sm:grid-cols-2">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
