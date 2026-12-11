// Todo o conteúdo do site fica aqui. Edite este arquivo para mudar textos, projetos e skills.
export type L = { pt: string; en: string };

export const profile = {
  name: "Matheus Jean",
  handle: "DevMatth",
  role: { pt: "Desenvolvedor Full Stack", en: "Full Stack Developer" },
  headline: {
    pt: "Crio sistemas que resolvem problemas reais de negócio: CRMs, sites que trazem clientes, apps e automações com IA. Meu forte é React e C# .NET, e uso o que cada projeto pedir para entregar rápido e bem feito.",
    en: "I build systems that solve real business problems: CRMs, websites that bring in customers, apps and AI automations. My core is React and C# .NET, and I use whatever each project needs to ship fast and well.",
  },
  location: { pt: "São Paulo, Brasil · remoto ou híbrido", en: "São Paulo, Brazil · remote or hybrid" },
  email: "matheusjean28@gmail.com",
  github: "https://github.com/matheusjean28",
  linkedin: "https://www.linkedin.com/in/matheus-jean-devmatth-6b909a1b6/",
  site: "https://devmatth.netlify.app",
  photo: "/foto.jpg",
};

export const summary: L = {
  pt: "Sou desenvolvedor full stack e gosto de trabalhar perto de quem usa o sistema. Na Lunare, transformei planilhas e processos manuais em ferramentas que a equipe usa todo dia: CRM de consórcios, CRM de leads com login em dois fatores, controle financeiro e um site que capta clientes pelo Google. Meu forte é React com TypeScript e C# .NET, e já entreguei projetos com Node.js, Python, Supabase, Flutter e React Native. Uso IA no meu fluxo de trabalho (Claude Code, Codex e Gemini) para entregar mais rápido, com testes e documentação.",
  en: "I'm a full stack developer who likes working close to the people who use the system. At Lunare, I turned spreadsheets and manual processes into tools the team uses every day: a consortium CRM, a lead CRM with two-factor login, finance control and a website that brings in customers from Google. My core is React with TypeScript and C# .NET, and I have shipped projects with Node.js, Python, Supabase, Flutter and React Native. I use AI in my workflow (Claude Code, Codex and Gemini) to ship faster, with tests and documentation.",
};

export const highlights: { n: string; label: L }[] = [
  { n: "48+", label: { pt: "repositórios no GitHub", en: "GitHub repositories" } },
  { n: "15+", label: { pt: "linguagens usadas", en: "languages used" } },
  { n: "5", label: { pt: "sites e apps no ar", en: "live sites and apps" } },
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
  wip?: boolean; // POC / inacabado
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
    slug: "carteira", name: "Carteira · gestão de vendas", kind: "internal", year: "2026", internal: true,
    desc: {
      pt: "Sistema de gestão de vendas de produtos bancários: login com JWT, admin único, permissões por usuário, comissão por produto e por vendedor, metas mensais, equipes, painel com ranking, importação de planilhas com prévia e auditoria de acessos.",
      en: "Sales management system for banking products: JWT login, single admin, per-user permissions, commission per product and per seller, monthly goals, teams, ranking dashboard, spreadsheet import with preview and access audit.",
    },
    stack: ["React", "TypeScript", "Vite", "Express", "Prisma", "SQLite", "JWT", "XLSX"],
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
      pt: "App Android que controla o PC à distância. O Firebase Cloud Messaging manda notificações push em tempo real (render pronto, resumo do dia, tarefa concluída) e o Supabase guarda a fila de comandos, tarefas e resumos sincronizados com o Obsidian. Tem voz para texto, compartilhar do celular direto para o PC e atualização automática do app (OTA). Do lado do PC, um agente em Python executa os comandos e envia logs e prints.",
      en: "Android app that controls the PC remotely. Firebase Cloud Messaging sends real-time push notifications (render done, daily summary, task finished) and Supabase stores the command queue, tasks and summaries synced with Obsidian. It has speech-to-text, share-from-phone-to-PC and over-the-air app updates. On the PC side, a Python agent runs the commands and sends logs and screenshots.",
    },
    stack: ["Firebase Cloud Messaging", "Firebase Core", "Flutter", "Dart", "Kotlin", "Supabase", "Supabase Realtime", "speech_to_text", "OTA update", "Python", "CustomTkinter", "psutil"],
  },
  {
    slug: "studyplay", name: "StudyPlay", kind: "web", year: "2026",
    desc: {
      pt: "Plataforma de preparação para vestibulares que funciona como um professor particular: conhece os objetivos do aluno, organiza o plano de estudos, acompanha a evolução e gera conteúdo com IA (Gemini, OpenAI ou Anthropic). Ainda não publicada.",
      en: "College entrance exam prep platform that works like a private tutor: it learns the student's goals, organizes the study plan, tracks progress and generates content with AI (Gemini, OpenAI or Anthropic). Not published yet.",
    },
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Recharts", "Node.js", "Express", "SQLite", "LLM agnóstico"],
    img: "studyplay",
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
    slug: "chat", name: "Realtime Chat (SignalR)", kind: "api", year: "2023–2025", wip: true,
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
      pt: "Metroidvania 2D em LÖVE com 16 salas, chefe, habilidades, save e 228 testes automáticos; depois portado para Godot 4 em 3D, com mapas abertos em 3ª pessoa, 20 fases geradas por código e testes automáticos de alcance. Sons e cenários gerados por scripts.",
      en: "2D metroidvania in LÖVE with 16 rooms, a boss, abilities, saves and 228 automated tests; later ported to Godot 4 in 3D, with open third-person maps, 20 code-generated levels and automated reachability tests. Sounds and backgrounds generated by scripts.",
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
  wipTag: { pt: "POC · inacabado", en: "POC · unfinished" },
  swipe: { pt: "Arraste para o lado", en: "Swipe sideways" },
  privTag: { pt: "Código privado", en: "Private code" },
  internalTag: { pt: "Uso interno", en: "Internal" },
  live: { pt: "Ver site", en: "Live site" },
  code: { pt: "Código", en: "Code" },
  filters: { all: { pt: "Todos", en: "All" }, web: { pt: "Sites", en: "Web" }, internal: { pt: "Sistemas internos", en: "Internal systems" }, mobile: { pt: "Mobile", en: "Mobile" }, api: { pt: "APIs", en: "APIs" }, ai: { pt: "IA e automação", en: "AI & automation" }, game: { pt: "Jogos", en: "Games" } },
  skillsTitle: { pt: "Meu mapa de tecnologias", en: "My tech map" },
  skillsSub: { pt: "Cada ponto é uma ferramenta que está no meu código. Os maiores, que pulsam, são os que uso todo dia. Toque em um para ver em quais projetos eu usei.", en: "Each dot is a tool found in my code. The bigger, pulsing ones are my daily drivers. Tap one to see which projects use it." },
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

// Repositórios que não aparecem na lista (pouca relevância, internos ou duplicados)
export const hiddenRepos = [
  "brain-dump-template", "nutrition-tracking-api", "ultralow-video-generator-ia", "mac_register", "webmacregister",
  "bianca-link-bio", "capitura-leads-video-supabase", "cv", "portifolio", "Todo-Js", "composicao", "sqlite_concept_api",
  "dio-lab-open-source", "cisco-project", "menu", "Dashboard", "btcc", "expo-study", "watterfall_random_game",
  "tools-and-configurations", "workbook", "training-progress-front", "workoutplan", "nutri-macro", "future-saas",
  "python-sheets-graph", "geo-tracking", "obsidian-sync", "matheusjean28",
];

// Nome e descrição de cada repositório na lista
export const repoInfo: Record<string, { title?: string; desc: L; wip?: boolean }> = {
  "carteira-clientes": { title: "Carteira", desc: { pt: "Gestão de vendas, metas e comissões (uso interno).", en: "Sales, goals and commissions management (internal)." } },
  "leadmaster": { title: "LEADMASTER", desc: { pt: "CRM de leads com Supabase, RLS e 2FA (uso interno).", en: "Lead CRM with Supabase, RLS and 2FA (internal)." } },
  "Lunare-dashboard": { title: "CRM Consórcios", desc: { pt: "CRM interno de consórcios: React + Express + Prisma.", en: "Internal consortium CRM: React + Express + Prisma." } },
  "dashboard-financeiro-controle": { title: "Sistema Financeiro", desc: { pt: "Fastify, Drizzle, libSQL, WebSocket e React (uso interno).", en: "Fastify, Drizzle, libSQL, WebSocket and React (internal)." } },
  "android-control-task": { title: "Ponte", desc: { pt: "App Flutter + Firebase que controla o PC pelo celular.", en: "Flutter + Firebase app that controls the PC from the phone." } },
  "workout-calo": { title: "LiftLog", desc: { pt: "Treino e dieta com Expo, Supabase e IA.", en: "Workout and diet with Expo, Supabase and AI." } },
  "abismo": { title: "Abismo", desc: { pt: "Metroidvania em LÖVE portado para Godot 4 em 3D.", en: "LÖVE metroidvania ported to Godot 4 in 3D." } },
  "patrocinadores-prosadeouro": { title: "Prosa de Ouro", desc: { pt: "Landing de patrocínio do podcast (React + TS).", en: "Podcast sponsorship landing page (React + TS)." } },
  "studyplay": { title: "StudyPlay", desc: { pt: "Preparação para vestibular com tutor de IA.", en: "Entrance exam prep with an AI tutor." } },
  "singalrchathub": { title: "Realtime Chat API", desc: { pt: "Chat com salas em ASP.NET Core 7 + SignalR + JWT.", en: "Chat with rooms in ASP.NET Core 7 + SignalR + JWT." }, wip: true },
  "signalr_chat": { title: "Realtime Chat Web", desc: { pt: "Front React do chat em tempo real com SignalR.", en: "React front-end for the SignalR real-time chat." }, wip: true },
  "QueueHangFire": { title: "Queue Hangfire", desc: { pt: "CSV em segundo plano com Hangfire e ASP.NET Core.", en: "Background CSV processing with Hangfire and ASP.NET Core." } },
  "DOOM-BROWSER-MOBILE-CONTROLLER-WS": { title: "DOOM no navegador", desc: { pt: "Raycaster controlado pelo celular via QR Code e WebSocket.", en: "Raycaster controlled by phone via QR code and WebSocket." } },
  "fast-draw-AI": { title: "Fast Draw AI", desc: { pt: "Gera código React e converte para a stack do usuário com LLM.", en: "Generates React code and converts it to the user's stack with an LLM." } },
  "fast-draw-ui": { title: "Fast Draw UI", desc: { pt: "Desenhe caixas e exporte a interface para Expo.", en: "Draw boxes and export the UI to Expo." } },
  "soilanalyse": { title: "Soil Analyse", desc: { pt: "Análise de solo na web (React + TS).", en: "Soil analysis web app (React + TS)." } },
  "soilmobileapp": { title: "Soil Mobile", desc: { pt: "Versão mobile da análise de solo (Expo).", en: "Mobile soil analysis app (Expo)." } },
  "finance": { title: "Finance App", desc: { pt: "App de finanças pessoais em Expo/React Native.", en: "Personal finance app in Expo/React Native." } },
  "fam-delivery-system": { title: "Fam Delivery", desc: { pt: "Modelagem de sistema de delivery em C# com UML.", en: "Delivery system design in C# with UML." } },
  "CLI_zero_http": { title: "Zero HTTP CLI", desc: { pt: "Servidor HTTP em C++ para Linux, via linha de comando.", en: "C++ HTTP server for Linux, run from the CLI." } },
  "Sanitizer_ObjectMap_Regex": { title: "Object Sanitizer", desc: { pt: "Filtro de objetos com regex em C#.", en: "Regex-based object filter in C#." } },
  "santander-dev-week-2023-api": { title: "Santander Dev Week", desc: { pt: "API REST em Java 17 com Spring Boot 3.", en: "REST API in Java 17 with Spring Boot 3." } },
};
