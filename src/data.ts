// Todo o conteúdo do site fica aqui. Edite este arquivo para mudar textos, projetos e skills.
export type L = { pt: string; en: string };

export const profile = {
  name: "Matheus Jean",
  handle: "DevMatth",
  role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
  headline: {
    pt: "React + C# .NET no centro, com Node.js, Python, Supabase, Flutter e IA em volta. Eu transformo processos de negócio em sistemas que as pessoas usam todo dia.",
    en: "React + C# .NET at the core, with Node.js, Python, Supabase, Flutter and AI around it. I turn business processes into systems people use every day.",
  },
  location: { pt: "São Paulo, Brasil · remoto ou híbrido", en: "São Paulo, Brazil · remote or hybrid" },
  email: "matheusjean28@gmail.com",
  github: "https://github.com/matheusjean28",
  linkedin: "https://www.linkedin.com/in/matheus-jean-devmatth-6b909a1b6/",
  site: "https://devmatth.netlify.app",
  photo: "/foto.jpg",
};

export const summary: L = {
  pt: "Desenvolvedor full stack que entrega sistemas completos, do banco de dados à tela: CRMs internos, sites com SEO, apps mobile, APIs e automações. Meu forte é React (TypeScript) e C# .NET, e uso no dia a dia Node.js (Fastify, Express), Python (FastAPI), Supabase/PostgreSQL, SQLite, Flutter e React Native. Trabalho com IA como ferramenta de produção: orquestro Claude Code, Codex e Gemini para acelerar entregas, gerar testes e automatizar rotinas.",
  en: "Full stack developer who ships complete systems, from database to UI: internal CRMs, SEO websites, mobile apps, APIs and automations. My core is React (TypeScript) and C# .NET, and I use Node.js (Fastify, Express), Python (FastAPI), Supabase/PostgreSQL, SQLite, Flutter and React Native daily. I use AI as a production tool, orchestrating Claude Code, Codex and Gemini to speed up delivery, write tests and automate routines.",
};

export const highlights: { n: string; label: L }[] = [
  { n: "48+", label: { pt: "repositórios no GitHub", en: "GitHub repositories" } },
  { n: "15+", label: { pt: "linguagens usadas", en: "languages used" } },
  { n: "7", label: { pt: "sites e apps no ar", en: "live sites and apps" } },
  { n: "3", label: { pt: "sistemas internos da empresa", en: "internal company systems" } },
];

// Todas as ferramentas que aparecem nos repositórios (forte = uso principal)
export const skills: { group: L; items: { n: string; strong?: boolean }[] }[] = [
  {
    group: { pt: "Linguagens", en: "Languages" },
    items: [
      { n: "TypeScript", strong: true }, { n: "JavaScript", strong: true }, { n: "C#", strong: true },
      { n: "Python" }, { n: "SQL / PLpgSQL" }, { n: "Dart" }, { n: "Kotlin" }, { n: "Java" },
      { n: "C" }, { n: "C++" }, { n: "Lua" }, { n: "GDScript" }, { n: "HTML5" }, { n: "CSS3" },
      { n: "Bash / Shell" }, { n: "PowerShell" },
    ],
  },
  {
    group: { pt: "Front-end", en: "Front-end" },
    items: [
      { n: "React", strong: true }, { n: "Vite", strong: true }, { n: "Tailwind CSS", strong: true },
      { n: "React Router" }, { n: "TanStack Query" }, { n: "TanStack Router" }, { n: "React Hook Form" },
      { n: "Zod" }, { n: "Zustand" }, { n: "Radix UI" }, { n: "Recharts" }, { n: "Axios" },
      { n: "Three.js" }, { n: "SSG / SEO" }, { n: "Lucide" },
    ],
  },
  {
    group: { pt: "Back-end", en: "Back-end" },
    items: [
      { n: "ASP.NET Core (.NET 7/8)", strong: true }, { n: "Entity Framework Core", strong: true },
      { n: "Node.js", strong: true }, { n: "SignalR" }, { n: "Hangfire" }, { n: "RabbitMQ" },
      { n: "Fastify" }, { n: "Express" }, { n: "Prisma" }, { n: "Drizzle ORM" }, { n: "Sequelize" },
      { n: "FastAPI" }, { n: "SQLModel / SQLAlchemy" }, { n: "Pydantic" }, { n: "Spring Boot" },
      { n: "JWT / BCrypt" }, { n: "WebSocket" }, { n: "Swagger / OpenAPI" }, { n: "CsvHelper" },
    ],
  },
  {
    group: { pt: "Mobile", en: "Mobile" },
    items: [
      { n: "React Native" }, { n: "Expo / Expo Router" }, { n: "Flutter" },
      { n: "Firebase Cloud Messaging" }, { n: "Reanimated" },
    ],
  },
  {
    group: { pt: "Banco de dados", en: "Databases" },
    items: [
      { n: "Supabase", strong: true }, { n: "PostgreSQL", strong: true }, { n: "SQLite", strong: true },
      { n: "libSQL" }, { n: "SQL Server" }, { n: "MySQL" }, { n: "MongoDB" }, { n: "IndexedDB" },
      { n: "PGlite" }, { n: "RLS / Edge Functions / Realtime" },
    ],
  },
  {
    group: { pt: "Cloud e DevOps", en: "Cloud & DevOps" },
    items: [
      { n: "Git / GitHub", strong: true }, { n: "GitHub Actions" }, { n: "Netlify" },
      { n: "Cloudflare (Pages, DNS, WAF)" }, { n: "Firebase" }, { n: "Google Analytics 4" },
      { n: "Google APIs (Sheets, Drive)" }, { n: "Linux (Ubuntu)" },
    ],
  },
  {
    group: { pt: "Qualidade", en: "Quality" },
    items: [
      { n: "Vitest" }, { n: "pytest" }, { n: "ESLint" }, { n: "Prettier" }, { n: "oxlint" }, { n: "mypy" },
    ],
  },
  {
    group: { pt: "IA e automação", en: "AI & automation" },
    items: [
      { n: "Claude Code", strong: true }, { n: "OpenAI Codex" }, { n: "Gemini API" }, { n: "DeepSeek API" },
      { n: "Multi-agent orchestration" }, { n: "ElevenLabs / edge-tts" }, { n: "FFmpeg" },
      { n: "Chrome headless" },
    ],
  },
  {
    group: { pt: "Jogos", en: "Games" },
    items: [{ n: "Godot 4" }, { n: "LÖVE (Lua)" }, { n: "Raycasting" }],
  },
];

export const experience: { role: L; org: string; period: L; points: L[] }[] = [
  {
    role: { pt: "Desenvolvedor de Sistemas e Administração", en: "Systems Developer & Operations" },
    org: "Lunare Seguros & Consórcios",
    period: { pt: "Atual", en: "Current" },
    points: [
      {
        pt: "Criei o CRM interno de consórcios (React + TypeScript, Express + Prisma): clientes, cotas, lances, assembleias e importação de planilhas.",
        en: "Built the internal consortium CRM (React + TypeScript, Express + Prisma): clients, quotas, bids, assemblies and spreadsheet import.",
      },
      {
        pt: "Entreguei em uma semana o LEADMASTER, CRM de leads com Supabase, regras de acesso por linha (RLS), login com 2FA e 25 testes de banco.",
        en: "Shipped LEADMASTER in one week: a lead CRM with Supabase, row-level security, 2FA login and 25 database tests.",
      },
      {
        pt: "Desenvolvi o site lunaresolucoes.com.br com SEO por cidade (SSG), simulador, eventos de conversão no GA4 e segurança no Cloudflare.",
        en: "Developed lunaresolucoes.com.br with city-level SEO (SSG), a simulator, GA4 conversion events and Cloudflare security.",
      },
      {
        pt: "Automatizei rotinas com IA: orquestra de agentes (Claude Code, Codex, Gemini), registro automático no Obsidian e app Android que conversa com o PC.",
        en: "Automated routines with AI: an agent orchestra (Claude Code, Codex, Gemini), automatic logging to Obsidian and an Android app that talks to the PC.",
      },
    ],
  },
  {
    role: { pt: "Desenvolvedor (projetos próprios e estudos)", en: "Developer (own projects & studies)" },
    org: "DevMatth · GitHub",
    period: { pt: "2023 – atual", en: "2023 – present" },
    points: [
      {
        pt: "APIs em C# .NET com SignalR, Hangfire, RabbitMQ e Entity Framework; APIs em Python (FastAPI) e Node.js.",
        en: "C# .NET APIs with SignalR, Hangfire, RabbitMQ and Entity Framework; Python (FastAPI) and Node.js APIs.",
      },
      {
        pt: "Landing pages, páginas de link na bio e sites com SEO (React, Tailwind, Netlify, Cloudflare).",
        en: "Landing pages, link-in-bio pages and SEO websites (React, Tailwind, Netlify, Cloudflare).",
      },
      {
        pt: "Apps mobile em React Native/Expo e Flutter, e jogos em Godot e LÖVE.",
        en: "Mobile apps in React Native/Expo and Flutter, and games in Godot and LÖVE.",
      },
    ],
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: "web" | "internal" | "mobile" | "api" | "ai" | "game";
  desc: L;
  stack: string[];
  img?: string; // print em /public/prints
  live?: string;
  repo?: string;
  internal?: boolean; // ferramenta interna da empresa
  priv?: boolean; // projeto pessoal com código privado
  year: string;
};

export const projects: Project[] = [
  {
    slug: "lunare", name: "Lunare Resoluções", kind: "web", year: "2026",
    desc: {
      pt: "Site institucional de consórcios com páginas por cidade geradas no build (SEO local), simulador de parcelas, eventos de lead no GA4, links curtos com UTM e Cloudflare com HTTPS, WAF e anti-bot.",
      en: "Consortium company website with build-time city pages (local SEO), installment simulator, GA4 lead events, UTM short links and Cloudflare with HTTPS, WAF and bot protection.",
    },
    stack: ["React", "React Router", "Tailwind", "SSG", "GA4", "Firebase", "Cloudflare"],
    img: "lunare", live: "https://lunaresolucoes.com.br",
  },
  {
    slug: "prosa", name: "Prosa de Ouro · Patrocínio", kind: "web", year: "2026",
    desc: {
      pt: "Landing page de patrocínio do podcast Prosa de Ouro: planos, condições e contato direto com a equipe, com visual premium e carregamento rápido.",
      en: "Sponsorship landing page for the Prosa de Ouro podcast: plans, terms and direct contact with the team, with a premium look and fast loading.",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind"],
    img: "prosa", live: "https://podcastprosadeouro.com.br",
  },
  {
    slug: "leadmaster", name: "LEADMASTER", kind: "internal", year: "2026", internal: true,
    desc: {
      pt: "CRM de leads de uso interno: filas do dia, funil em quadro, ficha do lead, equipe e permissões, importação/exportação de Excel e relatórios. Vendedor vê só os próprios leads (RLS) e o login tem 2FA (TOTP).",
      en: "Internal lead CRM: daily queues, kanban funnel, lead profile, team and permissions, Excel import/export and reports. Sellers see only their own leads (RLS) and login uses 2FA (TOTP).",
    },
    stack: ["React", "TypeScript", "Tailwind", "Supabase", "PostgreSQL", "RLS", "PGlite", "Netlify"],
    img: "leadmaster",
  },
  {
    slug: "crm", name: "CRM Consórcios", kind: "internal", year: "2026", internal: true,
    desc: {
      pt: "CRM interno para gestão de consórcios: clientes com várias cotas, administradoras, parcelas, lances, assembleias, contemplações, tarefas e importação de planilhas, com autenticação JWT e integração Google.",
      en: "Internal consortium management CRM: clients with multiple quotas, administrators, installments, bids, assemblies, awards, tasks and spreadsheet import, with JWT auth and Google integration.",
    },
    stack: ["React", "TypeScript", "TanStack Query", "React Hook Form", "Zod", "Recharts", "Express", "Prisma", "JWT", "Google APIs"],
  },
  {
    slug: "financeiro", name: "Sistema Financeiro", kind: "internal", year: "2026", internal: true,
    desc: {
      pt: "Controle financeiro interno com API em Fastify, banco libSQL via Drizzle, atualizações em tempo real por WebSocket, documentação Swagger, testes com Vitest e front com Radix UI, TanStack e modo offline (IndexedDB).",
      en: "Internal finance control with a Fastify API, libSQL database via Drizzle, real-time updates over WebSocket, Swagger docs, Vitest tests and a front-end with Radix UI, TanStack and offline mode (IndexedDB).",
    },
    stack: ["Fastify", "Drizzle ORM", "libSQL", "WebSocket", "Vitest", "React", "Radix UI", "TanStack Router", "Zustand", "IndexedDB"],
  },
  {
    slug: "liftlog", name: "LiftLog", kind: "mobile", year: "2026",
    desc: {
      pt: "App de treino e dieta para duas pessoas: progressão de carga, 143 exercícios, refeições, sincronização em tempo real e feedback de IA (Gemini via Edge Function). Deploy automático com GitHub Actions.",
      en: "Workout and diet app for two people: load progression, 143 exercises, meals, real-time sync and AI feedback (Gemini via Edge Function). Automatic deploy with GitHub Actions.",
    },
    stack: ["React Native", "Expo Router", "TypeScript", "Supabase Realtime", "Edge Functions", "Gemini", "GitHub Actions", "Cloudflare Pages"],
    img: "liftlog", live: "https://liftlog-dsd.pages.dev",
  },
  {
    slug: "ponte", name: "Ponte", kind: "mobile", year: "2026", priv: true,
    desc: {
      pt: "App Android que controla tarefas do PC: avisos push de renders, fila de comandos, copia e cola para o Obsidian, resumos do dia, voz para texto e atualização automática (OTA). O agente do PC roda em Python.",
      en: "Android app that controls PC tasks: push alerts for renders, command queue, copy/paste to Obsidian, daily summaries, speech-to-text and over-the-air updates. The PC agent runs in Python.",
    },
    stack: ["Flutter", "Dart", "Kotlin", "Supabase", "Firebase FCM", "Python", "CustomTkinter"],
  },
  {
    slug: "studyplay", name: "StudyPlay", kind: "web", year: "2026",
    desc: {
      pt: "Plataforma de estudo gamificada: metas, conquistas e progresso, com modo visitante e API própria para uploads.",
      en: "Gamified study platform: goals, achievements and progress, with guest mode and its own upload API.",
    },
    stack: ["React", "TypeScript", "Tailwind", "Recharts", "Express", "Multer"],
    img: "studyplay", live: "https://studyplay.netlify.app",
  },
  {
    slug: "bianca", name: "Bianca Rodrigues · Link na bio", kind: "web", year: "2026",
    desc: {
      pt: "Página de link na bio para consultora de consórcio e investimentos: atalhos para WhatsApp, Instagram e mentoria, com identidade visual em preto e dourado.",
      en: "Link-in-bio page for a consortium and investment advisor: shortcuts to WhatsApp, Instagram and mentoring, with a black and gold visual identity.",
    },
    stack: ["React", "Vite", "Tailwind", "Netlify"],
    img: "bianca", live: "https://bianca-link-bio.netlify.app",
  },
  {
    slug: "orquestra", name: "Orquestra de IAs + Segundo Cérebro", kind: "ai", year: "2026", priv: true,
    desc: {
      pt: "Sistema que coordena Claude Code, Codex e Gemini (Antigravity): perguntas em paralelo, uma IA consultando outra, hooks que registram cada pedido numa linha do tempo no Obsidian e resumo diário automático.",
      en: "System that coordinates Claude Code, Codex and Gemini (Antigravity): parallel prompts, one AI consulting another, hooks that log every request to an Obsidian timeline and an automatic daily summary.",
    },
    stack: ["Node.js", "Claude Code", "OpenAI Codex", "Gemini", "Hooks", "Obsidian", "Bash"],
  },
  {
    slug: "viral", name: "Gerador de vídeos virais", kind: "ai", year: "2026", priv: true,
    desc: {
      pt: "Pipeline noturno que pesquisa tendências, escreve roteiros PT/EN, narra com TTS, anima personagens 3D em Three.js, renderiza com Chrome + FFmpeg e entrega no Google Drive com aviso no celular.",
      en: "Nightly pipeline that researches trends, writes PT/EN scripts, narrates with TTS, animates 3D characters in Three.js, renders with Chrome + FFmpeg and delivers to Google Drive with a phone alert.",
    },
    stack: ["Node.js", "Python", "Three.js", "FFmpeg", "edge-tts", "ElevenLabs", "Gemini", "Google Drive API"],
  },
  {
    slug: "leads", name: "Captação de leads com vídeo", kind: "web", year: "2026",
    desc: {
      pt: "Página de captura com isca em vídeo que grava os leads no Supabase, pensada para tráfego pago e remarketing.",
      en: "Capture page with a video lead magnet that stores leads in Supabase, built for paid traffic and remarketing.",
    },
    stack: ["React", "Vite", "Supabase", "Netlify"],
  },
  {
    slug: "macregister", name: "MAC Register", kind: "api", year: "2023–2025",
    desc: {
      pt: "API e interface para cadastro e histórico de dispositivos de rede (MAC, modelo, fabricante), com importação de CSV em segundo plano (Hangfire) e fila RabbitMQ.",
      en: "API and UI for registering network devices and their history (MAC, model, vendor), with background CSV import (Hangfire) and a RabbitMQ queue.",
    },
    stack: ["ASP.NET Core", "C#", "Entity Framework", "SQLite", "Hangfire", "RabbitMQ", "React"],
    img: "macregister", live: "https://macregister.netlify.app", repo: "https://github.com/matheusjean28/mac_register",
  },
  {
    slug: "chat", name: "Realtime Chat (SignalR)", kind: "api", year: "2023–2025",
    desc: {
      pt: "Chat em tempo real com salas, moderadores e chats privados: API ASP.NET Core 7 com SignalR, EF Core, JWT e BCrypt, e front em React.",
      en: "Real-time chat with rooms, moderators and private chats: ASP.NET Core 7 API with SignalR, EF Core, JWT and BCrypt, and a React front-end.",
    },
    stack: ["ASP.NET Core 7", "SignalR", "EF Core", "JWT", "BCrypt", "React"],
    repo: "https://github.com/matheusjean28/singalrchathub",
  },
  {
    slug: "doom", name: "DOOM no navegador + controle pelo celular", kind: "game", year: "2026",
    desc: {
      pt: "Jogo com raycaster no navegador controlado pelo celular: o PC mostra um QR Code e o celular vira controle via WebSocket.",
      en: "Browser raycaster game controlled by your phone: the PC shows a QR code and the phone becomes a controller over WebSocket.",
    },
    stack: ["JavaScript", "Canvas", "WebSocket", "Node.js", "QR Code"],
    repo: "https://github.com/matheusjean28/DOOM-BROWSER-MOBILE-CONTROLLER-WS",
  },
  {
    slug: "abismo", name: "Abismo", kind: "game", year: "2026", priv: true,
    desc: {
      pt: "Metroidvania 2D em LÖVE com 16 salas, chefe, habilidades, save e 228 testes automáticos; depois portado para Godot 4 em 3D e para um mapa aberto em 3ª pessoa. Sons e cenários gerados por scripts.",
      en: "2D metroidvania in LÖVE with 16 rooms, a boss, abilities, saves and 228 automated tests; later ported to Godot 4 in 3D and to an open third-person map. Sounds and backgrounds generated by scripts.",
    },
    stack: ["Lua", "LÖVE", "Godot 4", "GDScript", "Python"],
  },
];

export const ui = {
  nav: { projects: { pt: "Projetos", en: "Projects" }, skills: { pt: "Ferramentas", en: "Tools" }, exp: { pt: "Experiência", en: "Experience" }, all: { pt: "Todos os repositórios", en: "All repositories" }, cv: { pt: "Currículo", en: "Resume" } },
  hi: { pt: "Olá, eu sou", en: "Hi, I'm" },
  seeProjects: { pt: "Ver projetos", en: "See projects" },
  openCv: { pt: "Abrir WebCV", en: "Open WebCV" },
  share: { pt: "Copiar link", en: "Copy link" },
  copied: { pt: "Link copiado!", en: "Link copied!" },
  featured: { pt: "Projetos em destaque", en: "Featured projects" },
  featuredSub: { pt: "Sites no ar, sistemas internos, apps e automações que desenvolvi.", en: "Live websites, internal systems, apps and automations I built." },
  internalNote: {
    pt: "Ferramenta interna (CRM/sistema de uso da empresa): código privado e dados de clientes protegidos.",
    en: "Internal tool (company CRM/system): private code and protected client data.",
  },
  privTag: { pt: "Código privado", en: "Private code" },
  internalTag: { pt: "Uso interno", en: "Internal" },
  live: { pt: "Ver site", en: "Live site" },
  code: { pt: "Código", en: "Code" },
  filters: { all: { pt: "Todos", en: "All" }, web: { pt: "Sites", en: "Web" }, internal: { pt: "Sistemas internos", en: "Internal systems" }, mobile: { pt: "Mobile", en: "Mobile" }, api: { pt: "APIs", en: "APIs" }, ai: { pt: "IA e automação", en: "AI & automation" }, game: { pt: "Jogos", en: "Games" } },
  skillsTitle: { pt: "Todas as ferramentas que já usei", en: "Every tool I have used" },
  skillsSub: { pt: "Tiradas dos meus repositórios. Em destaque, as que uso no dia a dia.", en: "Pulled from my repositories. Highlighted: the ones I use daily." },
  expTitle: { pt: "Experiência", en: "Experience" },
  allTitle: { pt: "Todos os repositórios", en: "All repositories" },
  allSub: { pt: "Projetos, estudos e experimentos. Privados aparecem sem link.", en: "Projects, studies and experiments. Private ones are shown without a link." },
  search: { pt: "Buscar por nome ou linguagem…", en: "Search by name or language…" },
  private: { pt: "privado", en: "private" },
  contactTitle: { pt: "Vamos conversar?", en: "Let's talk?" },
  contactSub: { pt: "Aberto a vagas full stack, front-end ou back-end .NET, e a projetos freelance.", en: "Open to full stack, front-end or .NET back-end roles, and freelance projects." },
  summary: { pt: "Resumo", en: "Summary" },
  print: { pt: "Baixar PDF", en: "Download PDF" },
  backPortfolio: { pt: "Ver portfólio", en: "View portfolio" },
  cvProjects: { pt: "Projetos selecionados", en: "Selected projects" },
  languagesTitle: { pt: "Idiomas", en: "Languages" },
  languages: { pt: "Português (nativo) · Inglês (leitura técnica) · Espanhol (básico)", en: "Portuguese (native) · English (technical reading) · Spanish (basic)" },
};
