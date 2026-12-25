const projetos = [
  {
    nome: "Leaf Tech",
    descricao:
      "Loja virtual de hortifruti completa e no ar: catálogo de 20 produtos com fotos, busca, categorias e estoque, carrinho sem duplicados, cadastro e login, Meu Perfil com pedidos e status, e painel do gestor editável com acesso restrito. Front-end em HTML, CSS e JavaScript no GitHub Pages, com API Node/Express e MongoDB no Render.",
    imagem: "images/leaf-tech.webp",
    alt: "Captura de tela do catálogo da Leaf Tech, com busca, filtros por categoria e produto com foto, descrição, preço e estoque",
    tags: ["JavaScript", "Node.js", "Express", "MongoDB"],
    links: [
      { rotulo: "Abrir a loja", href: "https://domfelipe96.github.io/leaftech-frontend/" },
      { rotulo: "Ver código", href: "https://github.com/Domfelipe96/leaftech-frontend" },
    ],
  },
  {
    nome: "Football Predict",
    descricao:
      "Plataforma gratuita de palpites de futebol, criada em parceria: placar exato vale 5 pontos e resultado certo, 2. Tem notificações de início, gol e fim de jogo, grupos fechados de amigos com ranking do grupo, compartilhar resultado, histórico e estatísticas do usuário. Monorepo TypeScript com app Expo, API Fastify, worker e PostgreSQL.",
    imagem: "images/football-predict.webp",
    alt: "Captura de tela da tela de partidas do Football Predict, com jogos do dia, filtros por país e competição e botão para palpitar",
    tags: ["TypeScript", "React", "Fastify", "PostgreSQL"],
    links: [
      { rotulo: "Abrir a plataforma", href: "https://football-predict-web.pages.dev/matches" },
    ],
  },
  {
    nome: "FreeAviator",
    descricao:
      "Jogo 100% gratuito, só com pontos e ranking, sem dinheiro nem prêmios: o avião decola, o multiplicador sobe (1,00x = 100 pontos) e você pula de paraquedas antes da queda para garantir os pontos da rodada. Conta própria, ranking geral e entre amigos, histórico e recorde salvo automaticamente. Front-end em HTML, CSS e JavaScript no GitHub Pages, com API Node/Express e MongoDB no Render.",
    imagem: "images/freeaviator.webp",
    alt: "Arte do FreeAviator: avião vermelho subindo em curva sobre fundo preto, com o aviso de jogo 100% gratuito, só pontos e ranking",
    tags: ["JavaScript", "Node.js", "Express", "MongoDB"],
    links: [
      { rotulo: "Abrir o jogo", href: "https://domfelipe96.github.io/FreeAviator/" },
      { rotulo: "Ver código", href: "https://github.com/Domfelipe96/FreeAviator" },
    ],
  },
  {
    nome: "Museu do Futuro",
    descricao:
      "Bilheteria de museu que nasceu como projeto integrador do 2º semestre de ADS (2023), um sistema em C no terminal, e foi remodernizada para a web: hoje são 4 temas atualizados de esportes e artes (Copa do Mundo Feminina 2027, Olimpíadas Los Angeles 2028, Arte Urbana e Grafite e Cinema Brasileiro), cada um com enquete própria e voto salvo no banco, ingressos integral, meia e isenta, perguntas de opinião e fluxo cliente/staff com aviso LGPD. Conta própria com tela de perfil e estatísticas, compra salva no banco e área Staff do gestor. Front-end em HTML, CSS e JavaScript no GitHub Pages, com API Node/Express e MongoDB no Render.",
    imagem: "images/museu-do-futuro.webp",
    alt: "Captura de tela da página inicial do Museu do Futuro, com o título Um museu, quatro mundos, os temas de esportes e artes (Copa Feminina 2027, Olimpíadas 2028, arte urbana e cinema brasileiro) e botão Comprar ingresso",
    tags: ["C", "JavaScript", "Node.js", "MongoDB"],
    links: [
      { rotulo: "Abrir o site", href: "https://domfelipe96.github.io/museu-do-futuro/" },
      { rotulo: "Ver código", href: "https://github.com/Domfelipe96/museu-do-futuro" },
    ],
  },
  {
    nome: "DevFelipe — este portfólio",
    descricao:
      "Meu portfólio profissional, construído do zero e publicado com CI/CD: cada atualização na main passa por build e vai ao ar sozinha no GitHub Pages via GitHub Actions, com Dependabot e proteção da branch. Página única responsiva, tema neon, currículo em PDF e imagem de compartilhamento.",
    imagem: "images/devfelipe.webp",
    alt: "Captura de tela da página inicial deste portfólio, com foto, selo de disponibilidade, nome e título de desenvolvedor front-end",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub Actions"],
    links: [
      { rotulo: "Abrir o site", href: "https://domfelipe96.github.io/portfolio-felipe/" },
      { rotulo: "Ver código", href: "https://github.com/Domfelipe96/portfolio-felipe" },
    ],
  },
];

const competencias = [
  { nome: "JavaScript", prova: "Leaf Tech em produção" },
  { nome: "HTML5", prova: "Leaf Tech e este portfólio" },
  { nome: "CSS", prova: "Interfaces responsivas dos projetos" },
  { nome: "Node.js", prova: "API da Leaf Tech no Render" },
  { nome: "Express.js", prova: "API da Leaf Tech" },
  { nome: "MongoDB", prova: "Banco de dados da Leaf Tech" },
  { nome: "API REST", prova: "API da Leaf Tech consumida pelo front-end" },
  { nome: "Git", prova: "Versionamento dos projetos" },
  { nome: "GitHub", prova: "Repositórios e publicação no GitHub Pages" },
  { nome: "TypeScript", prova: "Football Predict" },
  { nome: "React.js", prova: "Football Predict (Expo / React Native Web)" },
  { nome: "SQL", prova: "Banco de dados no Football Predict" },
  { nome: "Testes automatizados", prova: "Suíte do Football Predict" },
  { nome: "Java", prova: "Certificado Curso em Vídeo" },
  { nome: "Python", prova: "Certificados Curso em Vídeo (Mundo 1 e 2)" },
  { nome: "PHP", prova: "Certificado Curso em Vídeo" },
];

const certificados = [
  "Java Básico [40h]",
  "Python 3 — Mundo 1 [40h]",
  "Python 3 — Mundo 2 [40h]",
  "JavaScript [40h]",
  "Git e GitHub [20h]",
  "PHP Básico [40h]",
];

const trajetoria = [
  {
    periodo: "2023 — 2024",
    titulo: "Análise e Desenvolvimento de Sistemas — UNIP",
    descricao:
      "Graduação em ADS concluída (jan/2023–dez/2024), base da transição para a área de tecnologia.",
  },
  {
    periodo: "mar/2024 — ago/2024",
    titulo: "Analista de Desenvolvimento de Sistemas — Unistore",
    descricao:
      "Controle do sistema interno, administração do banco de dados e suporte às plataformas de e-commerce.",
  },
  {
    periodo: "abr/2019 — dez/2021",
    titulo:
      "Assistente administrativo de compras — Portal Bartender Store Importadora e Exportadora",
    descricao:
      "Cargo CLT em tempo integral; experiência administrativa que antecedeu a virada para TI.",
  },
  {
    periodo: "2018 — 2020",
    titulo: "Tecnologia em Logística — UNINOVE",
    descricao: "Primeira graduação, na área de logística.",
  },
];

function Secao({ id, titulo, children }: { id: string; titulo: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto w-full max-w-5xl scroll-mt-24 px-5 py-14 sm:px-8">
      <h2 className="mb-8 text-2xl font-bold tracking-tight text-white sm:text-3xl">
        <span className="mr-2 text-cyan-300 [text-shadow:0_0_12px_rgba(0,229,255,0.9)]">#</span>
        {titulo}
      </h2>
      {children}
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <header className="sticky top-0 z-10 border-b border-cyan-400/30 shadow-[0_0_24px_rgba(0,229,255,0.15)] bg-[#020b18]/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-5xl items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a href="#inicio" className="flex items-center gap-2 font-bold text-white">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-400 text-sm font-extrabold text-[#02131f] shadow-[0_0_18px_rgba(0,229,255,0.65)]"
            >
              FD
            </span>
            <span className="hidden min-[480px]:inline">Felipe Domiciano</span>
          </a>
          <div className="flex gap-3 text-[13px] text-slate-300 sm:gap-6 sm:text-sm">
            <a className="hover:text-cyan-400" href="#sobre">Sobre</a>
            <a className="hover:text-cyan-400" href="#projetos">Projetos</a>
            <a className="hidden hover:text-cyan-400 min-[560px]:inline" href="#competencias">Competências</a>
            <a className="hidden hover:text-cyan-400 min-[560px]:inline" href="#trajetoria">Trajetória</a>
            <a className="hover:text-cyan-400" href="#contato">Contato</a>
          </div>
        </nav>
      </header>

      <section id="inicio" className="mx-auto w-full max-w-5xl scroll-mt-24 px-5 pb-10 pt-20 sm:px-8 sm:pt-28">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="images/felipe.jpg"
          alt="Foto de Felipe Domiciano de Menezes"
          width={128}
          height={128}
          className="mb-6 h-32 w-32 rounded-full border-2 border-cyan-300 object-cover shadow-[0_0_28px_rgba(0,229,255,0.55)]"
        />
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-3 py-1 text-sm font-medium text-cyan-300">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-cyan-400" />
          Disponível para novas oportunidades
        </p>
        <p className="mb-3 font-mono text-sm text-cyan-400">Olá, eu sou</p>
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-6xl">
          Felipe Domiciano
          <br />
          de Menezes
        </h1>
        <p className="mt-4 text-xl font-semibold text-slate-300 sm:text-2xl">
          <span className="text-cyan-300 [text-shadow:0_0_14px_rgba(0,229,255,0.45)]">Desenvolvedor Front-End</span> <span className="text-slate-500">· São Paulo, Brasil</span>
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-400">
          Construo interfaces e produtos web de verdade: uma loja virtual de hortifruti no ar,
          uma plataforma de palpites de futebol em parceria e este portfólio. Foco em front-end,
          com base sólida em JavaScript, TypeScript e React.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#projetos"
            className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-[#02131f] shadow-[0_0_20px_rgba(0,229,255,0.5)] transition hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(0,229,255,0.75)]"
          >
            Ver projetos
          </a>
          <a
            href="https://www.linkedin.com/in/domfelipe96/"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Domfelipe96"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            GitHub
          </a>
          <a
            href="curriculo-felipe-domiciano.pdf"
            download="curriculo-felipe-domiciano.pdf"
            className="rounded-lg border border-cyan-400/60 bg-cyan-500/10 px-5 py-3 font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-200"
          >
            Baixar currículo (PDF)
          </a>
        </div>
      </section>

      <Secao id="sobre" titulo="Sobre">
        <div className="max-w-3xl space-y-4 leading-relaxed text-slate-300">
          <p>
            Meu contato com computadores vem desde a infância, mas a carreira começou em outra
            área: logística e administrativo. No fim de 2022, decidi fazer a virada para a
            tecnologia: em 2023, comecei a graduação em Análise e Desenvolvimento de Sistemas
            na UNIP, com foco em desenvolvimento web e front-end, e concluí em dezembro de 2024.
          </p>
          <p>
            Desde então, transformei estudo em produto: atuei como Analista de Desenvolvimento de
            Sistemas, mantive sistemas internos e plataformas de e-commerce, e hoje desenvolvo
            projetos publicados e em uso, como a Leaf Tech e o Football Predict, que construo
            em parceria.
          </p>
        </div>
      </Secao>

      <Secao id="projetos" titulo="Projetos">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projetos.map((p) => (
            <article
              key={p.nome}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-cyan-300/70 hover:shadow-[0_0_24px_rgba(0,229,255,0.25)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.imagem}
                alt={p.alt}
                width={1024}
                height={640}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover object-top"
              />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-bold text-white">{p.nome}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.descricao}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-300">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-cyan-400 hover:text-cyan-300"
                    >
                      {l.rotulo} →
                    </a>
                  ))}
                </div>
              </div>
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
        <h3 className="mb-4 mt-10 text-lg font-bold text-white">Certificados — Curso em Vídeo</h3>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {certificados.map((cert) => (
            <li
              key={cert}
              className="rounded-xl border border-white/10 bg-white/5 px-5 py-4 text-sm font-medium text-slate-200"
            >
              {cert}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate-400">
          Verifique os certificados na minha página no{" "}
          <a
            href="https://www.cursoemvideo.com/hall-da-fama/felipe-domiciano/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-cyan-400 hover:text-cyan-300"
          >
            Hall da Fama do Curso em Vídeo →
          </a>
        </p>
      </Secao>

      <Secao id="trajetoria" titulo="Trajetória">
        <ol className="space-y-6 border-l border-white/10 pl-6">
          {trajetoria.map((t) => (
            <li key={t.titulo} className="relative">
              <span className="absolute -left-[31px] top-1.5 h-2.5 w-2.5 rounded-full bg-cyan-400" />
              <p className="font-mono text-xs uppercase tracking-wide text-cyan-400">{t.periodo}</p>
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
            className="rounded-lg bg-cyan-400 px-5 py-3 font-semibold text-[#02131f] shadow-[0_0_20px_rgba(0,229,255,0.5)] transition hover:bg-cyan-300 hover:shadow-[0_0_28px_rgba(0,229,255,0.75)]"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/Domfelipe96"
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/20 px-5 py-3 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400"
          >
            GitHub
          </a>
          <a
            href="curriculo-felipe-domiciano.pdf"
            download="curriculo-felipe-domiciano.pdf"
            className="rounded-lg border border-cyan-400/60 bg-cyan-500/10 px-5 py-3 font-semibold text-cyan-300 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-200"
          >
            Baixar currículo (PDF)
          </a>
        </div>
      </Secao>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-slate-500">
        Felipe Domiciano de Menezes · Desenvolvedor Front-End · São Paulo
      </footer>
    </main>
  );
}
