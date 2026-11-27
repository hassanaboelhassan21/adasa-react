import { useLang } from "../context/LangContext";

// variant "overlay" = dark pill on top of images, "outline" = orange outlined pill
export default function CategoryBadge({ name, variant = "outline" }) {
  const { catLabel } = useLang();

  const styles =
    variant === "overlay"
      ? "bg-black/70 text-white backdrop-blur"
      : "border border-orange-500/40 bg-orange-500/10 text-orange-500";

  return (
    <span className={`rounded-full px-3 py-1 text-xs font-bold ${styles}`}>
      {catLabel(name)}
    </span>
  );
}
