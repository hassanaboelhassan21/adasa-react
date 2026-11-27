import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { useLang } from "../context/LangContext";

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  const { t } = useLang();

  if (totalPages <= 1) return null; // no need for pagination

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1); // [1, 2, ... totalPages]

  const base =
    "flex h-12 w-12 items-center justify-center rounded-xl border text-sm font-bold transition";
  const normal =
    "border-white/10 bg-[#161616] text-neutral-400 hover:border-orange-500/50 hover:text-white";
  const disabled = "disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <div className="mt-12 flex flex-col items-center gap-4">
      <nav
        className="flex flex-wrap items-center justify-center gap-2"
        aria-label="Pagination"
      >
        <button
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className={`${base} ${normal} ${disabled}`}
        >
          <LuChevronRight className="ltr:rotate-180" />
        </button>

        {pages.map((n) => (
          <button
            key={n}
            onClick={() => onPageChange(n)}
            className={`${base} ${n === currentPage ? "border-orange-500 bg-orange-500 text-white" : normal}`}
          >
            {n}
          </button>
        ))}

        <button
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className={`${base} ${normal} ${disabled}`}
        >
          <LuChevronLeft className="ltr:rotate-180" />
        </button>
      </nav>

      <p className="text-sm text-neutral-500">
        {t.blog.pageOf(currentPage, totalPages)}
      </p>
    </div>
  );
}
