import { FaYoutube, FaLinkedin, FaGithub, FaXTwitter } from "react-icons/fa6";
import { useData } from "../context/DataContext";

const icons = {
  youtube: FaYoutube,
  linkedin: FaLinkedin,
  github: FaGithub,
  twitter: FaXTwitter,
};

export default function SocialLinks({
  keys = ["youtube", "linkedin", "github", "twitter"],
  size = "md",
  className = "",
}) {
  const { siteInfo } = useData(); // the links come from the JSON
  if (!siteInfo) return null;

  const box = size === "sm" ? "h-11 w-11 text-base" : "h-12 w-12 text-xl";

  return (
    <div className={`flex gap-3 ${className}`}>
      {keys.map((key) => {
        const Icon = icons[key];
        return (
          <a
            key={key}
            href={siteInfo.social[key]}
            target="_blank"
            rel="noreferrer"
            aria-label={key}
            className={`flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-neutral-400 transition hover:border-orange-500/50 hover:text-orange-500 ${box}`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
