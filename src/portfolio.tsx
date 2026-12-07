import { StrictMode, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { profile, summary, highlights, skills, experience, projects, ui, hiddenRepos, repoInfo, type Project } from "./data";
import allRepos from "./repos.json";
import { useLang, LangToggle, useCopy, Icon, type Lang } from "./shared";

type Repo = { name: string; desc: string; lang: string; priv: boolean; archived: boolean; created: string; pushed: string; url: string; home: string };
type T = (x: { pt: string; en: string }) => string;

const repos = (allRepos as Repo[]).filter((r) => !hiddenRepos.includes(r.name));

function useReveal(dep: unknown) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -6% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [dep]);
}

/* Carrossel no celular (arrastar para o lado) e grade no computador */
function Rail({ children, grid, item = "w-[86%]", rows, hint }: { children: React.ReactNode[]; grid: string; item?: string; rows?: boolean; hint: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(0);
  const [canScroll, setCanScroll] = useState(true);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const on = () => {
      const max = el.scrollWidth - el.clientWidth;
      setCanScroll(max > 4);
      setPos(max > 0 ? el.scrollLeft / max : 0);
    };
    on(); el.addEventListener("scroll", on, { passive: true }); window.addEventListener("resize", on);
    return () => { el.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, [children.length]);
  const go = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.85, behavior: "smooth" });
  const layout = rows
    ? `grid grid-flow-col grid-rows-2 auto-cols-[78%] sm:grid-flow-row sm:grid-rows-none sm:auto-cols-auto ${grid}`
    : `flex sm:grid ${grid}`;
  return (
    <div className="relative">
      <div ref={ref} className={`rail -mx-4 snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:mx-0 sm:snap-none sm:overflow-visible sm:px-0 sm:pb-0 ${layout}`}>
        {children.map((c, i) => (
          <div key={i} className={`${rows ? "" : `${item} shrink-0`} snap-start sm:w-auto`}>{c}</div>
        ))}
      </div>
      {canScroll && (
        <div className="mt-4 flex items-center gap-3 sm:hidden">
          <button onClick={() => go(-1)} aria-label="Anterior" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 active:scale-95">‹</button>
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <div className="absolute inset-y-0 w-1/4 rounded-full bg-teal-300 transition-[left] duration-150" style={{ left: `${pos * 75}%` }} />
          </div>
          <button onClick={() => go(1)} aria-label="Próximo" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-slate-300 active:scale-95">›</button>
          <span className="sr-only">{hint}</span>
        </div>
      )}
    </div>
  );
}

function Section({ id, n, title, sub, children }: { id: string; n: string; title: string; sub?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-20 py-14 sm:py-20">
      <div className="reveal mb-7 sm:mb-9">
        <p className="mb-2 font-display text-xs font-semibold tracking-[.2em] text-teal-300/80">{n}</p>
        <h2 className="font-display text-2xl font-bold text-white sm:text-4xl">{title}</h2>
        {sub && <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">{sub}</p>}
      </div>
      {children}
    </section>
  );
}

function Badge({ tone, children }: { tone: "amber" | "slate" | "rose"; children: React.ReactNode }) {
  const c = { amber: "bg-amber-300/10 text-amber-200 ring-amber-300/20", slate: "bg-white/5 text-slate-300 ring-white/10", rose: "bg-rose-400/10 text-rose-200 ring-rose-300/20" }[tone];
  return <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ${c}`}>{children}</span>;
}

function Shot({ p, lang }: { p: Project; lang: Lang }) {
  if (!p.img) {
    return (
      <div className="relative flex aspect-[16/10] flex-col items-center justify-center gap-3 overflow-hidden bg-[radial-gradient(ellipse_at_top,_#134e4a_0%,_#0f172a_55%,_#0b0d12_100%)] p-6 text-center">
        <div className="grid-bg absolute inset-0 opacity-70" />
        <span className="relative rounded-2xl border border-teal-300/30 bg-teal-300/10 p-3 text-teal-200 shadow-[0_0_40px_-8px_rgba(94,234,212,.5)]">{p.repo ? Icon.github("h-6 w-6") : Icon.lock("h-6 w-6")}</span>
        <span className="relative font-display text-lg font-semibold text-white">{p.name}</span>
        <span className="relative text-xs text-slate-400">{p.repo ? (lang === "pt" ? "Código aberto no GitHub" : "Open source on GitHub") : lang === "pt" ? "Prints sob demanda" : "Screenshots on request"}</span>
      </div>
    );
  }
  return (
    <a href={`/prints/${p.img}.png`} target="_blank" rel="noopener" className="group/shot relative block aspect-[16/10] overflow-hidden bg-slate-900" aria-label={`Print: ${p.name}`}>
      <img src={`/prints/${p.img}.png`} alt={`Print do projeto ${p.name}`} loading="lazy" className="h-full w-full object-cover object-top transition duration-700 group-hover/shot:scale-[1.04]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0d12]/60 via-transparent to-transparent" />
      <img src={`/prints/${p.img}-m.png`} alt="" loading="lazy" className="absolute bottom-3 right-3 hidden w-[18%] rounded-xl border-[3px] border-slate-950 object-cover object-left-top shadow-2xl sm:block" style={{ aspectRatio: "9/17" }} />
    </a>
  );
}

function ProjectCard({ p, t, lang }: { p: Project; t: T; lang: Lang }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[.06] to-white/[.02] transition duration-300 hover:-translate-y-1 hover:border-teal-300/40 hover:shadow-[0_20px_60px_-25px_rgba(94,234,212,.35)]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/30 px-3.5 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" /><span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" /><span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-2 truncate text-[11px] text-slate-500">{p.live ? p.live.replace("https://", "") : p.internal ? "intranet" : p.repo ? p.repo.replace("https://", "") : "localhost"}</span>
      </div>
      <Shot p={p} lang={lang} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-semibold text-white">{p.name}</h3>
          <span className="ml-auto text-xs text-slate-500">{p.year}</span>
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {p.internal && <Badge tone="amber">{Icon.lock("h-3 w-3")}{t(ui.internalTag)}</Badge>}
          {p.priv && <Badge tone="slate">{Icon.lock("h-3 w-3")}{t(ui.privTag)}</Badge>}
          {p.wip && <Badge tone="rose">⚑ {t(ui.wipTag)}</Badge>}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-300">{t(p.desc)}</p>
        {p.internal && <p className="mt-2 text-xs italic text-slate-500">{t(ui.internalNote)}</p>}
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.stack.map((s, i) => <li key={s} className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${i < 2 && p.slug === "ponte" ? "bg-amber-300 text-slate-950" : "bg-teal-300/10 text-teal-200"}`}>{s}</li>)}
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
  useReveal(filter + q);

  const shown = filter === "all" ? projects : projects.filter((p) => p.kind === filter || (filter === "internal" && !!p.internal));
  const kinds = (Object.keys(ui.filters) as (keyof typeof ui.filters)[]).filter((k) => k === "all" || projects.some((p) => p.kind === k || (k === "internal" && p.internal)));

  const repoList = useMemo(() => {
    const s = q.trim().toLowerCase();
    return repos
      .filter((r) => { const i = repoInfo[r.name]; return !s || [r.name, r.lang, r.desc, i?.title ?? "", i ? t(i.desc) : ""].some((x) => x.toLowerCase().includes(s)); })
      .sort((a, b) => b.pushed.localeCompare(a.pushed));
  }, [q, lang]);

  const cvHref = `/cv/${lang === "en" ? "?lang=en" : ""}`;
  const cvUrl = `${profile.site}${cvHref}`;
  const nav = [["projetos", t(ui.nav.projects)], ["ferramentas", t(ui.nav.skills)], ["experiencia", t(ui.nav.exp)], ["repositorios", t(ui.nav.all)]];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0b0d12] font-sans text-slate-200 selection:bg-teal-300 selection:text-slate-950">
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(60%_40%_at_80%_0%,rgba(94,234,212,.10),transparent),radial-gradient(50%_40%_at_0%_20%,rgba(99,102,241,.10),transparent)]" />
      <header className="sticky top-0 z-40 border-b border-white/5 bg-[#0b0d12]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <img src={profile.photo} alt="" className="h-7 w-7 rounded-full ring-2 ring-teal-300/50" /><span>Dev<span className="text-teal-300">Matth</span></span>
          </a>
          <nav className="ml-6 hidden gap-6 text-sm text-slate-400 md:flex">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} className="transition hover:text-white">{label}</a>)}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <LangToggle lang={lang} setLang={setLang} />
            <a href={cvHref} className="hidden rounded-full bg-teal-300 px-4 py-1.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-200 sm:inline-block">{t(ui.nav.cv)}</a>
            <button className="rounded-lg p-2 text-slate-300 md:hidden" onClick={() => setMenu(!menu)} aria-label="Menu" aria-expanded={menu}>
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={menu ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} /></svg>
            </button>
          </div>
        </div>
        {menu && (
          <nav className="flex flex-col gap-1 border-t border-white/5 px-4 py-3 md:hidden">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)} className="rounded-lg px-3 py-2 text-slate-300 hover:bg-white/5">{label}</a>)}
            <a href={cvHref} className="rounded-lg px-3 py-2 font-semibold text-teal-300">{t(ui.nav.cv)}</a>
          </nav>
        )}
      </header>

      <main id="top" className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* HERO */}
        <section className="relative grid items-center gap-6 pb-8 pt-10 sm:pt-20 md:grid-cols-[1.5fr_1fr] md:gap-10">
          <div className="grid-bg pointer-events-none absolute inset-x-[-20%] top-0 h-[520px]" />
          <div className="relative flex items-center gap-4 md:hidden">
            <img src={profile.photo} alt="Matheus Jean" className="h-20 w-20 rounded-2xl object-cover ring-2 ring-teal-300/40" />
            <div>
              <p className="text-sm font-medium text-teal-300">{t(ui.hi)}</p>
              <h1 className="font-display text-3xl font-bold leading-tight text-white">{profile.name}</h1>
            </div>
          </div>
          <div className="relative">
            <div className="hidden md:block">
              <p className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/5 px-3 py-1 text-xs font-medium text-teal-200"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" />{lang === "pt" ? "Disponível para novos projetos" : "Open to new projects"}</p>
              <h1 className="mt-4 font-display text-6xl font-bold leading-[1.05] text-white">{profile.name}</h1>
            </div>
            <p className="font-display text-lg text-slate-200 sm:text-2xl md:mt-3"><span className="bg-gradient-to-r from-teal-200 to-indigo-300 bg-clip-text text-transparent">{t(profile.role)}</span> · React · C# .NET</p>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:text-base">{t(profile.headline)}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a href="#projetos" className="rounded-full bg-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-[0_8px_30px_-8px_rgba(94,234,212,.6)] transition hover:bg-teal-200">{t(ui.seeProjects)}</a>
              <a href={cvHref} className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/5">{t(ui.openCv)}</a>
              <button onClick={() => copy(profile.site + (lang === "en" ? "/?lang=en" : "/"))} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/5">
                {Icon.link()} {ok ? t(ui.copied) : t(ui.share)}
              </button>
            </div>
            <div className="mt-5 flex gap-4 text-slate-400">
              <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub" className="hover:text-white">{Icon.github("h-5 w-5")}</a>
              <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn" className="hover:text-white">{Icon.linkedin("h-5 w-5")}</a>
              <a href={`mailto:${profile.email}`} aria-label="E-mail" className="hover:text-white">{Icon.mail("h-5 w-5")}</a>
            </div>
          </div>
          <div className="relative mx-auto hidden w-72 md:block">
            <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-teal-300/40 via-transparent to-indigo-500/40 blur-2xl" />
            <img src={profile.photo} alt="Foto de Matheus Jean" className="relative aspect-square w-full rounded-[2.5rem] border border-white/10 object-cover" />
            <div className="absolute -bottom-4 -left-6 rounded-2xl border border-white/10 bg-[#0f131b]/90 px-4 py-2.5 text-xs backdrop-blur">
              <div className="font-semibold text-white">React · C# · TypeScript</div>
              <div className="text-slate-400">Node · Python · Supabase · Flutter</div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-4 gap-2 sm:gap-3">
          {highlights.map((h) => (
            <div key={h.label.pt} className="reveal rounded-2xl border border-white/10 bg-white/[.03] p-3 text-center sm:p-5 sm:text-left">
              <div className="font-display text-2xl font-bold text-white sm:text-4xl">{h.n}</div>
              <div className="mt-1 text-[10px] leading-tight text-slate-400 sm:text-xs">{t(h.label)}</div>
            </div>
          ))}
        </div>

        <Section id="projetos" n="01" title={t(ui.featured)} sub={t(ui.featuredSub)}>
          <div className="rail -mx-4 mb-6 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {kinds.map((k) => (
              <button key={k} onClick={() => setFilter(k)} className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${filter === k ? "border-teal-300 bg-teal-300 text-slate-950" : "border-white/10 text-slate-300 hover:border-white/30"}`}>
                {t(ui.filters[k])}
              </button>
            ))}
          </div>
          <Rail key={filter} grid="sm:grid-cols-2 lg:grid-cols-3" hint={t(ui.swipe)}>
            {shown.map((p) => <ProjectCard key={p.slug} p={p} t={t} lang={lang} />)}
          </Rail>
        </Section>

        <Section id="ferramentas" n="02" title={t(ui.skillsTitle)} sub={t(ui.skillsSub)}>
          <Rail grid="sm:grid-cols-2 lg:grid-cols-3" item="w-[80%]" hint={t(ui.swipe)}>
            {skills.map((g) => (
              <div key={g.group.pt} className="h-full rounded-3xl border border-white/10 bg-white/[.03] p-5">
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-[.15em] text-slate-400">{t(g.group)}</h3>
                <ul className="flex flex-wrap gap-1.5">
                  {g.items.map((s) => (
                    <li key={s.n} className={`rounded-md px-2.5 py-1 text-xs font-medium ${s.strong ? "bg-teal-300 text-slate-950" : "bg-white/5 text-slate-300"}`}>{s.n}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Rail>
        </Section>

        <Section id="experiencia" n="03" title={t(ui.expTitle)}>
          <div className="reveal mb-6 rounded-3xl border border-white/10 bg-gradient-to-br from-teal-300/[.07] to-indigo-500/[.05] p-6 sm:p-8">
            <p className="text-[15px] leading-relaxed text-slate-300 sm:text-base">{t(summary)}</p>
          </div>
          <Rail grid="sm:grid-cols-1" item="w-[88%]" hint={t(ui.swipe)}>
            {experience.map((e) => (
              <div key={e.org} className="h-full rounded-3xl border border-white/10 bg-white/[.03] p-6">
                <div className="flex flex-wrap items-baseline gap-x-3">
                  <h3 className="font-display text-lg font-semibold text-white">{t(e.role)}</h3>
                  <span className="text-teal-300">{e.org}</span>
                  <span className="text-sm text-slate-500 sm:ml-auto">{t(e.period)}</span>
                </div>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {e.points.map((p) => <li key={p.pt} className="flex gap-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-300" />{t(p)}</li>)}
                </ul>
              </div>
            ))}
          </Rail>
        </Section>

        <Section id="repositorios" n="04" title={t(ui.allTitle)} sub={t(ui.allSub)}>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t(ui.search)} aria-label={t(ui.search)}
            className="mb-5 w-full rounded-2xl border border-white/10 bg-white/[.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-teal-300/60 focus:outline-none sm:max-w-sm" />
          <Rail key={q} rows grid="sm:grid-cols-2 lg:grid-cols-3" hint={t(ui.swipe)}>
            {repoList.map((r) => {
              const info = repoInfo[r.name];
              const inner = (
                <>
                  <div className="flex items-center gap-2">
                    <span className="truncate font-medium text-white">{info?.title ?? r.name}</span>
                    {info?.wip && <span className="rounded bg-rose-400/10 px-1.5 py-0.5 text-[10px] text-rose-200">POC</span>}
                    {r.priv && <span className="ml-auto inline-flex items-center gap-1 rounded bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400">{Icon.lock("h-3 w-3")}{t(ui.private)}</span>}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-400">{info ? t(info.desc) : r.desc}</p>
                  <div className="mt-auto flex items-center gap-3 pt-3 text-[11px] text-slate-500">
                    {r.lang && <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: langColor[r.lang] ?? "#94a3b8" }} />{r.lang}</span>}
                    <span>{r.pushed.slice(0, 4)}</span>
                  </div>
                </>
              );
              const cls = "flex h-full min-h-[108px] flex-col rounded-2xl border border-white/10 bg-white/[.02] p-4 transition";
              return r.priv
                ? <div className={cls}>{inner}</div>
                : <a href={r.home || r.url} target="_blank" rel="noopener" className={`${cls} hover:border-teal-300/40 hover:bg-white/[.04]`}>{inner}</a>;
            })}
          </Rail>
        </Section>

        <section className="reveal mb-16 overflow-hidden rounded-[2rem] border border-teal-300/20 bg-gradient-to-br from-teal-300/10 via-transparent to-indigo-500/15 p-8 text-center sm:p-14">
          <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{t(ui.contactTitle)}</h2>
          <p className="mx-auto mt-3 max-w-lg text-slate-300">{t(ui.contactSub)}</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a href={`mailto:${profile.email}`} className="inline-flex items-center justify-center gap-2 rounded-full bg-teal-300 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-200">{Icon.mail()} {profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">{Icon.linkedin()} LinkedIn</a>
            <button onClick={() => copy(cvUrl)} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5">{Icon.link()} {ok ? t(ui.copied) : `${t(ui.share)} · WebCV`}</button>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/5 py-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} {profile.name} · DevMatth
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
