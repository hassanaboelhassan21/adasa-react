import SectionBadge from "./SectionBadge";

// Badge + big title + subtitle (+ optional action on the opposite side)
export default function SectionHeading({
  badge,
  title,
  subtitle,
  action,
  center = false,
}) {
  return (
    <div
      className={`mb-12 flex gap-6 ${
        center
          ? "flex-col items-center text-center"
          : "flex-wrap items-end justify-between"
      }`}
    >
      <div className={center ? "flex flex-col items-center" : ""}>
        <SectionBadge>{badge}</SectionBadge>
        <h2 className="mt-5 text-4xl font-extrabold text-white md:text-6xl">
          {title}
        </h2>
        <p className="mt-4 text-lg text-neutral-400">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}
