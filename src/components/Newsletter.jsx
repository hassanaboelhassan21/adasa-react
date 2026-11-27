import { useState } from "react";
import { LuMail } from "react-icons/lu";
import { useLang } from "../context/LangContext";
import { useData } from "../context/DataContext";

export default function Newsletter() {
  const { t } = useLang();
  const { posts } = useData();
  const n = t.newsletter;

  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault(); // stop the page reload
    setDone(true);
    setEmail("");
  };

  const avatars = posts.slice(0, 3).map((p) => p.author.avatar);

  return (
    <section className="soft-glow px-4 py-28">
      <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-[#161616] px-6 py-16 text-center md:px-16">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 text-4xl text-white">
          <LuMail />
        </span>

        <h2 className="mt-8 text-3xl font-extrabold md:text-5xl">
          {n.title1} <span className="text-gradient">{n.highlight}</span>
        </h2>
        <p className="mt-4 text-lg text-neutral-400">{n.subtitle}</p>

        {done ? (
          <p className="mt-10 text-xl font-bold text-orange-500">{n.success}</p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={n.placeholder}
              className="flex-1 rounded-2xl border border-white/10 bg-[#0a0a0a] px-6 py-5 text-white outline-none placeholder:text-neutral-500 focus:border-orange-500/60"
            />
            <button
              type="submit"
              className="rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 px-10 py-5 font-bold text-white hover:brightness-110"
            >
              {n.button}
            </button>
          </form>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm text-neutral-500">
          <div className="flex">
            {avatars.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                className={`h-9 w-9 rounded-full border-2 border-[#161616] object-cover ${i > 0 ? "-ms-3" : ""}`}
              />
            ))}
          </div>
          <span>
            {n.join} <b className="text-white">{n.count}</b>
          </span>
          <span>•</span>
          <span>{n.noSpam}</span>
          <span>•</span>
          <span>{n.cancel}</span>
        </div>
      </div>
    </section>
  );
}
