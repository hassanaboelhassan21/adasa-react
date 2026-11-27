// Format a date like "2026-01-15" based on the current language
export function formatDate(date, lang) {
  return new Date(date).toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// The JSON has "8 دقائق للقراءة", so in English we pull the number out
export function formatReadTime(readTime, lang) {
  if (lang === "ar") return readTime;
  const minutes = readTime.match(/\d+/)?.[0];
  return `${minutes} min read`;
}
