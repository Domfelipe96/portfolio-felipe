const projetos = [
  {
    nome: "Leaf Tech",
    descricao:
      "Loja virtual de hortifruti inspirada em delivery: catálogo com categorias, busca, estoque, carrinho, cadastro, login e rastreamento de entrega. Front-end em HTML, CSS e JavaScript publicado no GitHub Pages, com API Node/Express e MongoDB no Render.",
    link: "https://domfelipe96.github.io/leaftech-frontend/",
    rotulo: "Abrir a loja",
    tags: ["JavaScript", "Node.js", "MongoDB", "GitHub Pages"],
  },
  {
    nome: "Football Predict",
    descricao:
      "Plataforma gratuita de palpites de placares de futebol, criada em parceria: placar exato vale 5 pontos, resultado certo vale 2, com ranking entre amigos e perfil público. Monorepo TypeScript com app Expo, API Fastify, worker e PostgreSQL.",
    link: "https://football-predict-web.pages.dev/matches",
    rotulo: "Abrir a plataforma",
    tags: ["TypeScript", "React", "Fastify", "PostgreSQL"],
  },
  {
    nome: "Currículo Felipe",
    descricao:
      "Minha primeira página pessoal, um currículo web em HTML criado em 2023, no começo da transição para a área de tecnologia. Fica como registro histórico de onde essa trajetória começou.",
    link: "https://github.com/Domfelipe96/curriculo-felipe",
    rotulo: "Ver no GitHub",
    tags: ["HTML5", "CSS"],
  },
];

const competencias = [
  { nome: "JavaScript", prova: "Leaf Tech em produção" },
  { nome: "HTML5", prova: "Currículo web e Leaf Tech" },
  { nome: "CSS", prova: "Interfaces responsivas dos projetos" },
  { nome: "TypeScript", prova: "Football Predict" },
  { nome: "React.js", prova: "Football Predict (Expo / React Native Web)" },
  { nome: "SQL", prova: "Banco de dados no Football Predict" },
  { nome: "Testes automatizados", prova: "Suíte do Football Predict" },
  { nome: "Java", prova: "Certificado Curso em Vídeo" },
  { nome: "Python", prova: "Certificado Curso em Vídeo" },
  { nome: "PHP", prova: "Certificado Curso em Vídeo" },
];

const trajetoria = [
  {
    periodo: "2023 — 2024",
    titulo: "Análise e Desenvolvimento de Sistemas — UNIP",
    descricao: "Formação em ADS, base da transição para a área de tecnologia.",
  },
  {
    periodo: "mar/2024 — ago/2024",
    titulo: "Analista de Desenvolvimento de Sistemas — Unistore",
    descricao:
      "Controle do sistema interno, administração do banco de dados e suporte às plataformas de e-commerce.",
  },
  {
    periodo: "abr/2019 — dez/2021",
    titulo: "Assistente administrativo de compras",
    descricao: "Experiência administrativa que antecedeu a virada para TI.",
  },
  {
    periodo: "2018 — 2020",
    titulo: "Logística — UNINOVE",
    descricao: "Primeira formação, na área de logística.",
  },
];

function Secao({ id, titulo, children }: { id: string; titulo: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8">
      <h2 className="mb-8 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        <span className="mr-2 text-sky-400">#</span>
        {titulo}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <header className="sticky top-0 z-10 border-b border-white/10 bg-[#0a0f1e]/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-5xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#inicio" className="font-bold text-white">
            Felipe<span className="text-sky-400">.dev</span>
          </a>
          <div className="flex gap-4 text-sm text-slate-300 sm:gap-6">
            <a className="hover:text-sky-400" href="#sobre">Sobre</a>
            <a className="hover:text-sky-400" href="#projetos">Projetos</a>
            <a className="hover:text-sky-400" href="#competencias">Competências</a>
            <a className="hover:text-sky-400" href="#trajetoria">Trajetória</a>
            <a className="hover:text-sky-400" href="#contato">Contato</a>
          </div>
        </nav>
      </header>

      <section id="inicio" className="mx-auto w-full max-w-5xl px-5 pb-10 pt-20 sm:px-8 sm:pt-28">
        <p className="mb-3 font-mono text-sm text-sky-400">Olá, eu sou</p>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
          Felipe Domiciano
          <br />
          de Menezes
        </h1>
        <p className="mt-4 text-xl font-semibold text-slate-300 sm:text-2xl">
          Desenvolvedor Front-End <span className="text-slate-500">· São Paulo, Brasil</span>
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400">
          Construo interfaces e produtos web de verdade: uma loja virtual de hortifruti no ar,
          uma plataforma de palpites de futebol em parceria e este portfólio. Foco em front-end,
          com base sólida em JavaScript, TypeScript e React.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="rounded-lg bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-400"
          >
            Ver projetos
          </a>
          <a
            href="https://www.linkedin.com/in/domfelipe96/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-sky-400 hover:text-sky-400"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Domfelipe96"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-sky-400 hover:text-sky-400"
          >
            GitHub
          </a>
        </div>
      </section>

      <Secao id="sobre" titulo="Sobre">
        <div className="max-w-3xl space-y-4 leading-relaxed text-slate-300">
          <p>
            Meu contato com computadores vem desde a infância, mas a carreira começou em outra
            área: logística e administrativo. No fim de 2022, decidi fazer a virada para a
            tecnologia e, em 2023, comecei a graduação em Análise e Desenvolvimento de Sistemas
            na UNIP, com foco em desenvolvimento web e front-end.
          </p>
          <p>
            Desde então, transformei estudo em produto: atuei como Analista de Desenvolvimento de
            Sistemas, mantive sistemas internos e plataformas de e-commerce, e hoje desenvolvo
            projetos próprios que estão publicados e em uso, como a Leaf Tech e o Football Predict.
          </p>
        </div>
      </Secao>

      <Secao id="projetos" titulo="Projetos">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projetos.map((p) => (
            <article
              key={p.nome}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-sky-400/50"
            >
              <h3 className="text-lg font-bold text-white">{p.nome}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.descricao}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full bg-sky-500/10 px-2.5 py-1 text-xs font-medium text-sky-300">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noreferrer"
                className="mt-5 font-semibold text-sky-400 hover:text-sky-300"
              >
                {p.rotulo} →
              </a>
            </article>
          ))}
        </div>
      </Secao>

      <Secao id="competencias" titulo="Competências">
        <div className="grid gap-3 sm:grid-cols-2">
          {competencias.map((c) => (
            <div key={c.nome} className="rounded-xl border border-white/10 bg-white/5 px-5 py-4">
              <p className="font-semibold text-white">{c.nome}</p>
              <p className="mt-1 text-sm text-slate-400">{c.prova}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-slate-400">
          Certificados: 6 cursos concluídos no Curso em Vídeo, incluindo Java, Python e PHP.
        </p>
      </Secao>

      <Secao id="trajetoria" titulo="Trajetória">
        <ol className="space-y-6 border-l border-white/10 pl-6">
          {trajetoria.map((t) => (
            <li key={t.titulo} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-sky-400" />
              <p className="font-mono text-xs uppercase tracking-wide text-sky-400">{t.periodo}</p>
              <h3 className="mt-1 font-bold text-white">{t.titulo}</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-400">{t.descricao}</p>
            </li>
          ))}
        </ol>
      </Secao>

      <Secao id="contato" titulo="Contato">
        <p className="max-w-2xl leading-relaxed text-slate-300">
          Quer conversar sobre desenvolvimento front-end, projetos ou oportunidades? Me encontra
          no LinkedIn ou no GitHub.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://www.linkedin.com/in/domfelipe96/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg bg-sky-500 px-5 py-3 font-semibold text-white transition hover:bg-sky-400"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Domfelipe96"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-sky-400 hover:text-sky-400"
          >
            GitHub
          </a>
        </div>
      </Secao>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        Felipe Domiciano de Menezes · Desenvolvedor Front-End · São Paulo
      </footer>
    </main>
  );
}
