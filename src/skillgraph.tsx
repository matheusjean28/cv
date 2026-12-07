import { useEffect, useMemo, useRef, useState } from "react";
import { skills, projects, profile, type L } from "./data";
import type { Lang } from "./shared";

/* Grafo interativo das ferramentas: centro (eu) → categorias → ferramentas.
   Canvas puro, simulação de forças simples, partículas nas ligações e destaque ao passar o mouse/tocar. */

const COLORS = ["#5eead4", "#818cf8", "#f472b6", "#fbbf24", "#34d399", "#60a5fa", "#a78bfa", "#fb7185", "#facc15"];

// Nomes alternativos usados nos cards de projeto
const ALIAS: Record<string, string[]> = {
  "Tailwind CSS": ["Tailwind"], "ASP.NET Core (.NET 7/8)": ["ASP.NET Core", "ASP.NET Core 7"],
  "Entity Framework Core": ["EF Core", "Entity Framework"], "Supabase": ["Supabase Realtime", "Edge Functions"],
  "Expo / Expo Router": ["Expo Router", "Expo"], "Cloudflare (Pages, DNS, WAF)": ["Cloudflare", "Cloudflare Pages"],
  "Google Analytics 4": ["GA4"], "Gemini API": ["Gemini"], "Bash / Shell": ["Bash"], "LÖVE (Lua)": ["LÖVE"],
  "SSG / SEO": ["SSG"], "JWT / BCrypt": ["JWT", "BCrypt"], "RLS / Edge Functions / Realtime": ["RLS", "Edge Functions", "Supabase Realtime"],
  "Firebase": ["Firebase", "Firebase Core", "Firebase Cloud Messaging"], "Firebase Cloud Messaging": ["Firebase Cloud Messaging"],
  "SQLModel / SQLAlchemy": ["SQLModel"], "Google APIs (Sheets, Drive)": ["Google APIs", "Google Drive API"],
  "Git / GitHub": ["GitHub Actions"], "Claude Code": ["Claude Code"], "Multi-agent orchestration": ["Hooks"],
  "React": ["React"], "TypeScript": ["TypeScript"], "C#": ["C#", "ASP.NET Core 7"], "Node.js": ["Node.js"],
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9#+]/g, "");

type N = { id: string; label: string; kind: "me" | "cat" | "tool"; cat: number; strong?: boolean; x: number; y: number; vx: number; vy: number; r: number; fx?: number; fy?: number };
type E = { a: number; b: number; len: number; p: number };

export default function SkillGraph({ lang }: { lang: Lang }) {
  const t = (x: L) => x[lang];
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [sel, setSel] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [list, setList] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  // Monta nós e ligações uma vez
  const g = useMemo(() => {
    const nodes: N[] = [{ id: "me", label: "Matheus", kind: "me", cat: -1, x: 0, y: 0, vx: 0, vy: 0, r: 30 }];
    const edges: E[] = [];
    skills.forEach((grp, ci) => {
      const ang = (ci / skills.length) * Math.PI * 2;
      const hi = nodes.length;
      nodes.push({ id: "c" + ci, label: grp.group.pt, kind: "cat", cat: ci, x: Math.cos(ang) * 150, y: Math.sin(ang) * 150, vx: 0, vy: 0, r: 13 });
      edges.push({ a: 0, b: hi, len: 180, p: Math.random() });
      grp.items.forEach((it, k) => {
        const a2 = ang + (k - grp.items.length / 2) * 0.12;
        nodes.push({ id: it.n, label: it.n, kind: "tool", cat: ci, strong: it.strong, x: Math.cos(a2) * 260, y: Math.sin(a2) * 260, vx: 0, vy: 0, r: it.strong ? 7.5 : 4.5 });
        edges.push({ a: hi, b: nodes.length - 1, len: it.strong ? 74 : 96, p: Math.random() });
      });
    });
    return { nodes, edges };
  }, []);

  // Projetos em que cada ferramenta aparece
  const usedIn = (label: string) => {
    const keys = [label, ...(ALIAS[label] ?? []), ...label.split(/\s*[\/(]\s*/).map((s) => s.replace(")", "").trim())].map(norm).filter((k) => k.length > 1);
    return projects.filter((p) => p.stack.some((s) => keys.includes(norm(s))));
  };

  useEffect(() => {
    const img = new Image(); img.src = profile.photo; img.onload = () => { imgRef.current = img; };
  }, []);

  // Simulação + desenho
  useEffect(() => {
    const canvas = cv.current!, box = wrap.current!;
    const ctx = canvas.getContext("2d")!;
    let W = 0, H = 0, scale = 1, raf = 0, tick = 0, visible = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { nodes, edges } = g;
    const adj = new Map<number, Set<number>>();
    edges.forEach((e) => { (adj.get(e.a) ?? adj.set(e.a, new Set()).get(e.a)!).add(e.b); (adj.get(e.b) ?? adj.set(e.b, new Set()).get(e.b)!).add(e.a); });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = box.clientWidth; H = box.clientHeight;
      canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scale = Math.min(W, H) / 600;
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(box);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }); io.observe(box);

    const step = () => {
      const n = nodes.length;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const a = nodes[i], b = nodes[j];
        let dx = b.x - a.x, dy = b.y - a.y; let d2 = dx * dx + dy * dy || 0.01;
        if (d2 > 52000) continue;
        const f = (a.kind === "tool" && b.kind === "tool" ? 380 : 1200) / d2;
        const d = Math.sqrt(d2); dx /= d; dy /= d;
        a.vx -= dx * f; a.vy -= dy * f; b.vx += dx * f; b.vy += dy * f;
      }
      edges.forEach((e) => {
        const a = nodes[e.a], b = nodes[e.b];
        const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
        const f = (d - e.len) * 0.02;
        a.vx += (dx / d) * f; a.vy += (dy / d) * f; b.vx -= (dx / d) * f; b.vy -= (dy / d) * f;
        e.p = (e.p + 0.006) % 1;
      });
      nodes.forEach((nd, i) => {
        if (i === 0) { nd.x = 0; nd.y = 0; return; }
        if (nd.fx !== undefined) { nd.x = nd.fx; nd.y = nd.fy!; nd.vx = nd.vy = 0; return; }
        nd.vx += -nd.x * 0.0015 + (reduce ? 0 : Math.sin(tick * 0.01 + i) * 0.012);
        nd.vy += -nd.y * 0.0015 + (reduce ? 0 : Math.cos(tick * 0.012 + i * 1.3) * 0.012);
        nd.vx *= 0.82; nd.vy *= 0.82; nd.x += nd.vx; nd.y += nd.vy;
      });
    };
    for (let i = 0; i < 220; i++) step();

    const focus = () => (hoverRef.current ?? selRef.current);
    const draw = () => {
      tick++;
      if (visible) {
        step();
        ctx.clearRect(0, 0, W, H);
        ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(scale, scale);
        const f = focus();
        const lit = new Set<number>();
        if (f !== null) {
          lit.add(f); adj.get(f)?.forEach((x) => lit.add(x));
          if (nodes[f].kind === "cat") adj.get(f)?.forEach((x) => lit.add(x));
          if (nodes[f].kind === "tool") { const hub = [...(adj.get(f) ?? [])][0]; lit.add(0); if (hub !== undefined) lit.add(hub); }
        }
        // ligações
        edges.forEach((e) => {
          const a = nodes[e.a], b = nodes[e.b];
          const on = f === null || (lit.has(e.a) && lit.has(e.b));
          const col = COLORS[(b.cat + 9) % 9];
          ctx.strokeStyle = on ? col + (f === null ? "40" : "aa") : "#ffffff08";
          ctx.lineWidth = on && f !== null ? 1.6 : 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          if (on && (b.strong || b.kind === "cat" || f !== null)) {
            const px = a.x + (b.x - a.x) * e.p, py = a.y + (b.y - a.y) * e.p;
            ctx.fillStyle = col; ctx.globalAlpha = 0.9;
            ctx.beginPath(); ctx.arc(px, py, 1.8, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
          }
        });
        // nós
        nodes.forEach((nd, i) => {
          const on = f === null || lit.has(i);
          const col = nd.kind === "me" ? "#5eead4" : COLORS[nd.cat % 9];
          ctx.globalAlpha = on ? 1 : 0.15;
          if (nd.kind === "me") {
            ctx.shadowColor = "#5eead4"; ctx.shadowBlur = 30;
            ctx.beginPath(); ctx.arc(0, 0, nd.r + 3, 0, 7); ctx.fillStyle = "#5eead4"; ctx.fill(); ctx.shadowBlur = 0;
            ctx.save(); ctx.beginPath(); ctx.arc(0, 0, nd.r, 0, 7); ctx.clip();
            if (imgRef.current) ctx.drawImage(imgRef.current, -nd.r, -nd.r, nd.r * 2, nd.r * 2); else { ctx.fillStyle = "#0b0d12"; ctx.fill(); ctx.fillStyle = "#5eead4"; ctx.font = "700 18px 'Space Grotesk', sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText("MJ", 0, 1); ctx.textBaseline = "alphabetic"; }
            ctx.restore();
          } else {
            const pulse = nd.strong && !reduce ? 1 + Math.sin(tick * 0.05 + i) * 0.12 : 1;
            if (nd.strong || nd.kind === "cat" || i === f) { ctx.shadowColor = col; ctx.shadowBlur = i === f ? 28 : 14; }
            ctx.beginPath(); ctx.arc(nd.x, nd.y, nd.r * pulse * (i === f ? 1.5 : 1), 0, 7);
            ctx.fillStyle = nd.kind === "cat" ? "#0b0d12" : col; ctx.fill(); ctx.shadowBlur = 0;
            if (nd.kind === "cat") { ctx.lineWidth = 2.5; ctx.strokeStyle = col; ctx.stroke(); }
          }
          // rótulos
          const showLabel = nd.kind === "cat" || nd.strong || (f !== null && lit.has(i) && nd.kind !== "me");
          if (showLabel && nd.kind !== "me") {
            const label = nd.kind === "cat" ? t(skills[nd.cat].group) : nd.label;
            ctx.font = `${nd.kind === "cat" ? 600 : 500} ${nd.kind === "cat" ? 13 : 11.5}px Inter, sans-serif`;
            ctx.textAlign = "center";
            const ty = nd.y - nd.r - 7;
            ctx.lineWidth = 4; ctx.strokeStyle = "#0b0d12"; ctx.strokeText(label, nd.x, ty);
            ctx.fillStyle = nd.kind === "cat" ? col : "#e2e8f0"; ctx.fillText(label, nd.x, ty);
          }
          ctx.globalAlpha = 1;
        });
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    // interação: hover, toque e arrastar
    const pick = (ev: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      const x = (ev.clientX - r.left - W / 2) / scale, y = (ev.clientY - r.top - H / 2) / scale;
      let best = -1, bd = 1e9;
      nodes.forEach((nd, i) => { const d = Math.hypot(nd.x - x, nd.y - y); if (d < Math.max(nd.r + 10, 16) && d < bd) { bd = d; best = i; } });
      return { i: best, x, y };
    };
    let drag = -1, moved = false;
    const down = (ev: PointerEvent) => { const p = pick(ev); moved = false; if (p.i > 0) { drag = p.i; canvas.setPointerCapture(ev.pointerId); } };
    const move = (ev: PointerEvent) => {
      const p = pick(ev);
      if (drag > 0) { moved = true; nodes[drag].fx = p.x; nodes[drag].fy = p.y; return; }
      if (ev.pointerType === "mouse") { setHover(p.i >= 0 ? p.i : null); canvas.style.cursor = p.i >= 0 ? "pointer" : "default"; }
    };
    const up = (ev: PointerEvent) => {
      if (drag > 0) { nodes[drag].fx = undefined; nodes[drag].fy = undefined; }
      if (!moved) { const p = pick(ev); setSel(p.i >= 1 ? p.i : null); }
      drag = -1;
    };
    const leave = () => setHover(null);
    canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up); canvas.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointerleave", leave);
    };
  }, [g, lang]);

  const hoverRef = useRef<number | null>(null); hoverRef.current = hover;
  const selRef = useRef<number | null>(null); selRef.current = sel;

  const cur = hover ?? sel;
  const node = cur !== null ? g.nodes[cur] : null;
  const total = skills.reduce((s, x) => s + x.items.length, 0);

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_300px]">
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_center,rgba(94,234,212,.08),transparent_65%)]">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-50" />
        <div ref={wrap} className="relative aspect-square w-full touch-none sm:aspect-[4/3] lg:aspect-[16/11]">
          <canvas ref={cv} role="img" aria-label={lang === "pt" ? `Grafo com ${total} ferramentas em ${skills.length} categorias` : `Graph with ${total} tools in ${skills.length} categories`} />
        </div>
        <div className="pointer-events-none absolute bottom-3 left-4 text-[11px] text-slate-500">
          {lang === "pt" ? "Passe o mouse ou toque · arraste os pontos" : "Hover or tap · drag the dots"}
        </div>
      </div>

      <aside className="flex flex-col rounded-3xl border border-white/10 bg-white/[.03] p-5">
        {!node || node.kind === "me" ? (
          <>
            <p className="font-display text-4xl font-bold text-white">{total}</p>
            <p className="text-sm text-slate-400">{lang === "pt" ? `ferramentas em ${skills.length} áreas, tiradas do meu código` : `tools across ${skills.length} areas, pulled from my code`}</p>
            <ul className="mt-4 grid grid-cols-2 gap-1.5 lg:grid-cols-1">
              {skills.map((s, i) => (
                <li key={s.group.pt}>
                  <button onClick={() => setSel(g.nodes.findIndex((n) => n.id === "c" + i))} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs text-slate-300 transition hover:bg-white/5">
                    <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: COLORS[i % 9], boxShadow: `0 0 10px ${COLORS[i % 9]}` }} />
                    <span className="flex-1 truncate">{t(s.group)}</span><span className="text-slate-500">{s.items.length}</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : node.kind === "cat" ? (
          <>
            <p className="text-xs font-semibold uppercase tracking-[.15em]" style={{ color: COLORS[node.cat % 9] }}>{lang === "pt" ? "Área" : "Area"}</p>
            <p className="mt-1 font-display text-2xl font-bold text-white">{t(skills[node.cat].group)}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {skills[node.cat].items.map((s) => (
                <li key={s.n}><button onClick={() => setSel(g.nodes.findIndex((n) => n.id === s.n))} className={`rounded-md px-2 py-1 text-xs font-medium ${s.strong ? "text-slate-950" : "bg-white/5 text-slate-300 hover:bg-white/10"}`} style={s.strong ? { background: COLORS[node.cat % 9] } : undefined}>{s.n}</button></li>
              ))}
            </ul>
            <button onClick={() => setSel(null)} className="mt-auto pt-4 text-left text-xs text-slate-500 hover:text-white">← {lang === "pt" ? "todas as áreas" : "all areas"}</button>
          </>
        ) : (
          (() => {
            const used = usedIn(node.label);
            return (
              <>
                <p className="text-xs font-semibold uppercase tracking-[.15em]" style={{ color: COLORS[node.cat % 9] }}>{t(skills[node.cat].group)}</p>
                <p className="mt-1 font-display text-2xl font-bold text-white">{node.label}</p>
                {node.strong && <span className="mt-2 inline-flex w-fit rounded-full bg-teal-300 px-2 py-0.5 text-[11px] font-semibold text-slate-950">{lang === "pt" ? "uso no dia a dia" : "daily driver"}</span>}
                <p className="mt-4 text-xs font-semibold text-slate-400">{used.length ? (lang === "pt" ? `Usei em ${used.length} projeto${used.length > 1 ? "s" : ""}:` : `Used in ${used.length} project${used.length > 1 ? "s" : ""}:`) : (lang === "pt" ? "Usei em estudos e repositórios do GitHub." : "Used in studies and GitHub repositories.")}</p>
                <ul className="mt-2 space-y-1.5">
                  {used.map((p) => (
                    <li key={p.slug}><a href="#projetos" className="flex items-center gap-2 rounded-lg bg-white/[.04] px-3 py-2 text-sm text-slate-200 hover:bg-white/[.08]"><span className="h-1.5 w-1.5 rounded-full bg-teal-300" />{p.name}</a></li>
                  ))}
                </ul>
                <button onClick={() => setSel(null)} className="mt-auto pt-4 text-left text-xs text-slate-500 hover:text-white">← {lang === "pt" ? "todas as áreas" : "all areas"}</button>
              </>
            );
          })()
        )}
        <button onClick={() => setList(!list)} className="mt-4 border-t border-white/10 pt-3 text-left text-xs font-semibold text-teal-300 hover:text-teal-200">
          {list ? (lang === "pt" ? "Esconder lista" : "Hide list") : (lang === "pt" ? "Ver tudo em lista" : "See everything as a list")}
        </button>
      </aside>

      {/* Lista completa: sempre no HTML (SEO e leitores de tela), visível ao pedir */}
      <div className={list ? "grid gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3" : "sr-only"}>
        {skills.map((grp, i) => (
          <div key={grp.group.pt} className="rounded-2xl border border-white/10 bg-white/[.02] p-4">
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-[.15em]" style={{ color: COLORS[i % 9] }}>{t(grp.group)}</h3>
            <p className="text-xs leading-relaxed text-slate-300">{grp.items.map((s) => s.n).join(" · ")}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
