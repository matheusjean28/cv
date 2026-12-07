import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";
import { profile, summary, skills, experience, projects, ui } from "./data";
import { useLang, LangToggle, useCopy, Icon } from "./shared";

// Projetos que entram no currículo (ordem importa)
const CV_PROJECTS = ["lunare", "leadmaster", "crm", "financeiro", "liftlog", "prosa", "ponte", "orquestra", "macregister", "chat"];

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-3 border-b border-slate-200 pb-1.5 font-display text-[13px] font-bold uppercase tracking-[.14em] text-teal-700">{children}</h2>;
}

function App() {
  const { lang, setLang, t } = useLang();
  const { ok, copy } = useCopy();
  const url = `${profile.site}/cv/${lang === "en" ? "?lang=en" : ""}`;
  const list = CV_PROJECTS.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800">
      <div className="no-print sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-[860px] flex-wrap items-center gap-2 px-4 py-2.5">
          <a href={`/${lang === "en" ? "?lang=en" : ""}`} className="text-sm font-semibold text-slate-600 hover:text-slate-900">← {t(ui.backPortfolio)}</a>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <LangToggle lang={lang} setLang={setLang} light />
            <button onClick={() => copy(url)} className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 px-3 py-1.5 text-xs font-semibold hover:bg-slate-50">{Icon.link("h-3.5 w-3.5")} {ok ? t(ui.copied) : t(ui.share)}</button>
            <button onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-700">{Icon.pdf("h-3.5 w-3.5")} {t(ui.print)}</button>
          </div>
        </div>
      </div>

      <article className="cv-sheet mx-auto my-6 max-w-[860px] bg-white px-6 py-8 shadow-xl sm:my-10 sm:px-12 sm:py-12">
        <header className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <img src={profile.photo} alt="Matheus Jean" className="h-24 w-24 rounded-2xl object-cover" />
          <div className="flex-1">
            <h1 className="font-display text-3xl font-bold text-slate-900">{profile.name}</h1>
            <p className="mt-0.5 text-lg font-medium text-teal-700">{t(profile.role)} · React · C# .NET · Node.js</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-slate-600">
              <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1.5 hover:text-slate-900">{Icon.mail("h-3.5 w-3.5")}{profile.email}</a>
              <a href={profile.github} className="inline-flex items-center gap-1.5 hover:text-slate-900">{Icon.github("h-3.5 w-3.5")}github.com/matheusjean28</a>
              <a href={profile.linkedin} className="inline-flex items-center gap-1.5 hover:text-slate-900">{Icon.linkedin("h-3.5 w-3.5")}LinkedIn</a>
              <a href={profile.site} className="inline-flex items-center gap-1.5 hover:text-slate-900">{Icon.globe("h-3.5 w-3.5")}devmatth.netlify.app</a>
              <span>{t(profile.location)}</span>
            </div>
          </div>
        </header>

        <section className="mt-7 avoid-break">
          <H>{t(ui.summary)}</H>
          <p className="text-[13.5px] leading-relaxed text-slate-700">{t(summary)}</p>
        </section>

        <section className="mt-6">
          <H>{t(ui.expTitle)}</H>
          <div className="space-y-4">
            {experience.map((e) => (
              <div key={e.org} className="avoid-break">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <h3 className="font-semibold text-slate-900">{t(e.role)}</h3>
                  <span className="text-slate-500">· {e.org}</span>
                  <span className="ml-auto text-xs font-medium text-slate-500">{t(e.period)}</span>
                </div>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px] leading-relaxed text-slate-700">
                  {e.points.map((p) => <li key={p.pt}>{t(p)}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <H>{t(ui.cvProjects)}</H>
          <div className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {list.map((p) => (
              <div key={p.slug} className="avoid-break">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-[13.5px] font-semibold text-slate-900">{p.name}</h3>
                  {p.priv && <span className="rounded bg-slate-100 px-1.5 text-[10px] font-medium text-slate-600">{t(ui.privTag)}</span>}
                  {p.internal && <span className="rounded bg-amber-100 px-1.5 text-[10px] font-medium text-amber-800">{t(ui.internalTag)}</span>}
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-slate-600">{t(p.desc)}</p>
                <p className="mt-0.5 text-[11px] text-teal-700">{p.stack.slice(0, 6).join(" · ")}{p.live && <> · <a href={p.live} className="underline">{p.live.replace("https://", "")}</a></>}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 avoid-break">
          <H>{t(ui.nav.skills)}</H>
          <div className="space-y-1.5 text-[12.5px] leading-relaxed">
            {skills.map((g) => (
              <p key={g.group.pt}>
                <span className="font-semibold text-slate-900">{t(g.group)}: </span>
                {g.items.map((s, i) => (
                  <span key={s.n}>
                    <span className={s.strong ? "font-semibold text-teal-700" : "text-slate-700"}>{s.n}</span>
                    {i < g.items.length - 1 ? ", " : ""}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </section>

        <footer className="mt-8 border-t border-slate-200 pt-3 text-center text-[11px] text-slate-500">
          {lang === "pt" ? "Portfólio completo com prints e todos os repositórios:" : "Full portfolio with screenshots and all repositories:"} <a href={profile.site} className="font-semibold text-teal-700">devmatth.netlify.app</a>
        </footer>
      </article>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
