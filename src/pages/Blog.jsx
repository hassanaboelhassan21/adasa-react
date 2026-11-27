import { useSearchParams } from "react-router-dom";
import { LuSearch, LuLayoutGrid, LuList } from "react-icons/lu";
import { useData } from "../context/DataContext";
import { useLang } from "../context/LangContext";
import Loader from "../components/Loader";
import PostCard from "../components/PostCard";
import Pagination from "../components/Pagination";

const PAGE_SIZE = 6;

export default function Blog() {
  const { posts, categoryStats, loading, error } = useData();
  const { t, catLabel } = useLang();
  const [searchParams, setSearchParams] = useSearchParams();

  // The state lives in the URL: /blog?q=...&category=...&view=list&page=2
  const q = searchParams.get("q") || "";
  const category = searchParams.get("category") || "all";
  const view = searchParams.get("view") === "list" ? "list" : "grid";
  const page = parseInt(searchParams.get("page")) || 1;

  // Update some params and keep the others. Default values are removed to keep the URL clean
  const updateParams = (changes, replace = false) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(changes).forEach(([key, value]) => {
      const isDefault =
        !value || value === "all" || value === "grid" || value === 1;
      if (isDefault) next.delete(key);
      else next.set(key, value);
    });
    setSearchParams(next, { replace });
  };

  if (loading) return <Loader />;
  if (error) return <p className="py-32 text-center text-red-500">{t.error}</p>;

  // 1) Filter by search text + category
  const query = q.trim().toLowerCase();
  const filtered = posts.filter((post) => {
    const matchesCategory = category === "all" || post.category === category;
    const searchableText = [
      post.title,
      post.excerpt,
      post.author.name,
      ...post.tags,
    ]
      .join(" ")
      .toLowerCase();
    const matchesSearch = !query || searchableText.includes(query);
    return matchesCategory && matchesSearch;
  });

  // 2) Pagination math
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages); // protects against ?page=99
  const start = (currentPage - 1) * PAGE_SIZE;
  const visiblePosts = filtered.slice(start, start + PAGE_SIZE);

  const goToPage = (n) => {
    updateParams({ page: n });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const chipBase = "rounded-xl px-5 py-3 text-sm font-semibold transition";
  const chipActive =
    "bg-gradient-to-r from-orange-500 to-orange-600 text-white";
  const chipNormal =
    "border border-white/10 bg-[#161616] text-neutral-300 hover:border-orange-500/40 hover:text-white";

  const viewBtn = (name, Icon, label) => (
    <button
      onClick={() => updateParams({ view: name })}
      title={label}
      aria-pressed={view === name}
      className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl transition ${
        view === name
          ? "bg-orange-500 text-white"
          : "text-neutral-400 hover:text-white"
      }`}
    >
      <Icon />
    </button>
  );

  return (
    <>
      {/* Page title */}
      <section className="mx-auto max-w-6xl px-4 pb-10 pt-16">
        <h1 className="text-4xl font-extrabold md:text-6xl">{t.blog.title}</h1>
        <p className="mt-4 text-lg text-neutral-400">{t.blog.subtitle}</p>
      </section>

      {/* Filter bar (sticks under the navbar on desktop) */}
      <div className="border-y border-white/10 bg-[#0a0a0a]/95 backdrop-blur lg:sticky lg:top-24 lg:z-30">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative w-full lg:w-96">
            <LuSearch className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-xl text-neutral-500" />
            <input
              type="search"
              value={q}
              onChange={(e) =>
                updateParams({ q: e.target.value, page: 1 }, true)
              }
              placeholder={t.blog.search}
              className="w-full rounded-2xl border border-white/10 bg-[#161616] py-4 pe-4 ps-12 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500/60"
            />
          </div>

          {/* Category chips (normal buttons, not tabs) + view toggle */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => updateParams({ category: "all", page: 1 })}
              className={`${chipBase} ${category === "all" ? chipActive : chipNormal}`}
            >
              {t.blog.all}
            </button>
            {categoryStats.map((c) => (
              <button
                key={c.name}
                onClick={() => updateParams({ category: c.name, page: 1 })}
                className={`${chipBase} ${category === c.name ? chipActive : chipNormal}`}
              >
                {catLabel(c.name)}
              </button>
            ))}

            <div className="flex rounded-xl border border-white/10 bg-[#161616] p-0.5">
              {viewBtn("grid", LuLayoutGrid, t.blog.grid)}
              {viewBtn("list", LuList, t.blog.list)}
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <p className="mb-6 text-sm text-neutral-500">
          {filtered.length} {t.blog.results}
        </p>

        {visiblePosts.length > 0 ? (
          <div
            className={
              view === "grid"
                ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-8"
            }
          >
            {visiblePosts.map((post) => (
              <PostCard key={post.id} post={post} view={view} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-lg text-neutral-400">{t.blog.noResults}</p>
            <button
              onClick={() => setSearchParams({})}
              className="mt-6 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-8 py-3 font-bold text-white"
            >
              {t.blog.reset}
            </button>
          </div>
        )}

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={goToPage}
        />
      </section>
    </>
  );
}
