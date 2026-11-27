// The small pill with two dots, used above section titles
export default function SectionBadge({ children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-500">
      {children}
      <span className="flex items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-orange-500" />
        <span className="h-1.5 w-1.5 rounded-full bg-orange-500/60" />
      </span>
    </span>
  );
}
