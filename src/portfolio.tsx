import { StrictMode, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { profile, summary, highlights, skills, experience, projects, ui, type Project } from "./data";
import repos from "./repos.json";
import { useLang, LangToggle, useCopy, Icon, type Lang } from "./shared";

type Repo = { name: string; desc: string; lang: string; priv: boolean; archived: boolean; created: string; pushed: string; url: string; home: string };

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  });
}

function Section({ id, title, sub, children }: { id: string; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-16 sm:py-20">
      <div className="reveal mb-8">
        <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        {sub && <p className="mt-2 max-w-2xl text-slate-400">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

function Shot({ p, lang }: { p: Project; lang: Lang }) {
  if (!p.img) {
    return (
      <div className="relative flex aspect-[16/10] flex-col items-center justify-center gap-3 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-teal-950 p-6 text-center">
        <div className="grid-bg absolute inset-0 opacity-60" />
        <span className="relative rounded-full border border-teal-300/30 bg-teal-300/10 p-3 text-teal-200">{p.repo ? Icon.github("h-6 w-6") : Icon.lock("h-6 w-6")}</span>
        <span className="relative font-display text-lg font-semibold text-white">{p.name}</span>
        <span className="relative text-xs text-slate-400">{p.repo ? (lang === "pt" ? "Código aberto no GitHub" : "Open source on GitHub") : lang === "pt" ? "Prints sob demanda" : "Screenshots on request"}</span>
      </div>
    );
  }
  return (
    <a href={`/prints/${p.img}.png`} target="_blank" rel="noopener" className="group/shot relative block aspect-[16/10] overflow-hidden bg-slate-900" aria-label={`Print: ${p.name}`}>
      <img src={`/prints/${p.img}.png`} alt={`Print do projeto ${p.name}`} loading="lazy" className="h-full w-full object-cover object-top transition duration-500 group-hover/shot:scale-[1.03]" />
      <img src={`/prints/${p.img}-m.png`} alt="" loading="lazy" className="absolute bottom-3 right-3 hidden w-[19%] rounded-lg border-2 border-slate-950 object-cover object-top shadow-2xl sm:block" style={{ aspectRatio: "390/700" }} />
    </a>
  );
}

function ProjectCard({ p, t, lang }: { p: Project; t: (x: { pt: string; en: string }) => string; lang: Lang }) {
  return (
    <article className="reveal group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[.03] transition hover:border-teal-300/40 hover:bg-white/[.05]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/30 px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 truncate text-[11px] text-slate-500">{p.live ? p.live.replace("https://", "") : p.internal ? "intranet" : p.repo ? p.repo.replace("https://", "") : "localhost"}</span>
      </div>
      <Shot p={p} lang={lang} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
          {p.internal && <span className="inline-flex items-center gap-1 rounded-full bg-amber-300/10 px-2 py-0.5 text-[11px] font-medium text-amber-200">{Icon.lock("h-3 w-3")}{t(ui.internalTag)}</span>}
          {p.priv && <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-[11px] font-medium text-slate-300">{Icon.lock("h-3 w-3")}{t(ui.privTag)}</span>}
          <span className="ml-auto text-xs text-slate-500">{p.year}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">{t(p.desc)}</p>
        {p.internal && <p className="mt-2 text-xs italic text-slate-500">{t(ui.internalNote)}</p>}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s) => <li key={s} className="rounded-md bg-teal-300/10 px-2 py-0.5 text-[11px] font-medium text-teal-200">{s}</li>)}
        </ul>
        <div className="mt-auto flex gap-4 pt-5 text-sm font-medium">
          {p.live && <a href={p.live} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-teal-300 hover:text-teal-200">{t(ui.live)} {Icon.ext()}</a>}
          {p.repo && <a href={p.repo} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-slate-300 hover:text-white">{Icon.github()} {t(ui.code)}</a>}
        </div>
      </div>
    </article>
  );
}

const langColor: Record<string, string> = {
  TypeScript: "#3178c6", JavaScript: "#f1e05a", "C#": "#9b4fd8", Python: "#3572A5", Dart: "#00B4AB", GDScript: "#355570",
  C: "#8d8d8d", "C++": "#f34b7d", Java: "#b07219", Lua: "#6b7cff", CSS: "#663399", HTML: "#e34c26",
};

function App() {
  const { lang, setLang, t } = useLang();
  const { ok, copy } = useCopy();
  const [filter, setFilter] = useState<"all" | Project["kind"]>("all");
  const [q, setQ] = useState("");
  const [menu, setMenu] = useState(false);
  useReveal();

  const shown = filter === "all" ? projects : projects.filter((p) => p.kind === filter || (filter === "internal" && !!p.internal));
  const kinds = (Object.keys(ui.filters) as (keyof typeof ui.filters)[]).filter((k) => k === "all" || projects.some((p) => p.kind === k || (k === "internal" && p.internal)));

  const repoList = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (repos as Repo[])
      .filter((r) => !s || r.name.toLowerCase().includes(s) || r.lang.toLowerCase().includes(s) || r.desc.toLowerCase().includes(s))
      .sort((a, b) => b.pushed.localeCompare(a.pushed));
  }, [q]);

  const cvUrl = `${profile.site}/cv/${lang === "en" ? "?lang=en" : ""}`;
  const nav = [
    ["projetos", t(ui.nav.projects)], ["ferramentas", t(ui.nav.skills)], ["experiencia", t(ui.nav.exp)], ["repositorios", t(ui.nav.all)],
  ];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0b0d12] font-sans text-slate-200 selection:bg-teal-300 selection:text-slate-950">
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0b0d12]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="font-display text-lg font-bold text-white">Dev<span className="text-teal-300">Matth</span></a>
          <nav className="ml-6 hidden gap-5 text-sm text-slate-400 md:flex">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="hover:text-white">{label}</a>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <LangToggle lang={lang} setLang={setLang} />
            <a href={`/cv/${lang === "en" ? "?lang=en" : ""}`} className="hidden rounded-full bg-teal-300 px-4 py-1.5 text-sm font-semibold text-slate-950 hover:bg-teal-200 sm:inline-block">{t(ui.nav.cv)}</a>
            <button className="rounded-lg p-2 text-slate-300 md:hidden" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </button>
          </div>
        </div>
        {menu && (
          <nav className="flex flex-col gap-1 border-t border-white/5 px-4 py-3 md:hidden">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="rounded-lg px-3 py-2 text-slate-300 hover:bg-white/5">{label}</a>)}
            <a href={`/cv/${lang === "en" ? "?lang=en" : ""}`} className="rounded-lg px-3 py-2 font-semibold text-teal-300">{t(ui.nav.cv)}</a>
          </nav>
        )}
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* HERO */}
        <section className="relative grid items-center gap-10 pb-10 pt-14 sm:pt-20 md:grid-cols-[1.4fr_1fr]">
          <div className="grid-bg pointer-events-none absolute inset-x-[-20%] top-0 -z-0 h-[520px]" />
          <div className="relative">
            <p className="text-sm font-medium text-teal-300">{t(ui.hi)}</p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-white sm:text-6xl">{profile.name}</h1>
            <p className="mt-3 font-display text-xl text-slate-300 sm:text-2xl">{t(profile.role)} · React · C# .NET</p>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400">{t(profile.headline)}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projetos" className="rounded-full bg-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-200">{t(ui.seeProjects)}</a>
              <a href={`/cv/${lang === "en" ? "?lang=en" : ""}`} className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">{t(ui.openCv)}</a>
              <button onClick={() => copy(profile.site + (lang === "en" ? "/?lang=en" : "/"))} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-300 hover:bg-white/5">
                {Icon.link()} {ok ? t(ui.copied) : t(ui.share)}
              </button>
            </div>
            <div className="mt-6 flex gap-4 text-slate-400">
              <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub" className="hover:text-white">{Icon.github("h-5 w-5")}</a>
              <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="hover:text-white">{Icon.linkedin("h-5 w-5")}</a>
              <a href={`mailto:${profile.email}`} aria-label="E-mail" className="hover:text-white">{Icon.mail("h-5 w-5")}</a>
            </div>
          </div>
          <div className="relative mx-auto w-56 sm:w-72">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-teal-300/40 via-transparent to-indigo-500/30 blur-2xl" />
            <img src={profile.photo} alt="Foto de Matheus Jean" className="relative aspect-square w-full rounded-[2rem] border border-white/10 object-cover" />
          </div>
        </section>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.n + h.label.pt} className="reveal rounded-2xl border border-white/10 bg-white/[.03] p-4">
              <div className="font-display text-3xl font-bold text-white">{h.n}</div>
              <div className="mt-1 text-xs text-slate-400">{t(h.label)}</div>
            </div>
          ))}
        </div>

        <Section id="projetos" title={t(ui.featured)} sub={t(ui.featuredSub)}>
          <div className="mb-6 flex flex-wrap gap-2">
            {kinds.map((k) => (
              <button key={k} onClick={() => setFilter(k)} className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${filter === k ? "border-teal-300 bg-teal-300 text-slate-950" : "border-white/10 text-slate-300 hover:border-white/30"}`}>
                {t(ui.filters[k])}
              </button>
            ))}
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => <ProjectCard key={p.slug} p={p} t={t} lang={lang} />)}
          </div>
        </Section>

        <Section id="ferramentas" title={t(ui.skillsTitle)} sub={t(ui.skillsSub)}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group.pt} className="reveal rounded-2xl border border-white/10 bg-white/[.03] p-5">
                <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">{t(g.group)}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s.n} className={`rounded-md px-2.5 py-1 text-xs font-medium ${s.strong ? "bg-teal-300 text-slate-950" : "bg-white/5 text-slate-300"}`}>{s.n}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experiencia" title={t(ui.expTitle)}>
          <div className="space-y-5">
            {experience.map((e) => (
              <div key={e.org} className="reveal rounded-2xl border border-white/10 bg-white/[.03] p-6">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-display text-lg font-semibold text-white">{t(e.role)}</h3>
                  <span className="text-teal-300">{e.org}</span>
                  <span className="ml-auto text-sm text-slate-500">{t(e.period)}</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {e.points.map((p) => <li key={p.pt} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />{t(p)}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p className="reveal mt-6 text-sm leading-relaxed text-slate-400">{t(summary)}</p>
        </Section>

        <Section id="repositorios" title={`${t(ui.allTitle)} (${repos.length})`} sub={t(ui.allSub)}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(ui.search)} aria-label={t(ui.search)}
            className="mb-5 w-full rounded-xl border border-white/10 bg-white/[.03] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-teal-300/60 focus:outline-none sm:max-w-sm" />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {repoList.map((r) => {
              const inner = (
                <>
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-white">{r.name}</span>
                    {r.priv && <span className="inline-flex items-center gap-1 rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400">{Icon.lock("h-3 w-3")}{t(ui.private)}</span>}
                  </div>
                  {r.desc && <p className="mt-1 line-clamp-2 text-xs text-slate-400">{r.desc}</p>}
                  <div className="mt-auto flex items-center gap-3 pt-3 text-[11px] text-slate-500">
                    {r.lang && <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: langColor[r.lang] ?? "#94a3b8" }} />{r.lang}</span>}
                    <span>{r.pushed.slice(0, 4)}</span>
                  </div>
                </>
              );
              const cls = "flex min-h-[104px] flex-col rounded-xl border border-white/10 bg-white/[.02] p-4 transition";
              return r.priv
                ? <div key={r.name} className={cls}>{inner}</div>
                : <a key={r.name} href={r.home || r.url} target="_blank" rel="noopener" className={`${cls} hover:border-teal-300/40 hover:bg-white/[.04]`}>{inner}</a>;
            })}
          </div>
        </Section>

        <section className="reveal mb-16 rounded-3xl border border-teal-300/20 bg-gradient-to-br from-teal-300/10 to-indigo-500/10 p-8 text-center sm:p-12">
          <h2 className="font-display text-3xl font-bold text-white">{t(ui.contactTitle)}</h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-300">{t(ui.contactSub)}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-200">{Icon.mail()} {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">{Icon.linkedin()} LinkedIn</a>
            <button onClick={() => copy(cvUrl)} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">{Icon.link()} {ok ? t(ui.copied) : `${t(ui.share)} · WebCV`}</button>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name} · DevMatth · React + Vite + Tailwind
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
