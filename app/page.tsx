import { LibraryAccessTrigger } from "./library-access";
import { LinkMark, SiteFooter, SiteHeader } from "./site-chrome";

const paths = [
  { number: "01", title: "Explorar projetos", body: "Vê automações e produtos de IA construídos para resolver problemas reais.", href: "/projetos" },
  { number: "02", title: "Biblioteca", body: "Guias, ferramentas, custos e decisões úteis em todos os projetos de IA.", href: "/biblioteca" },
  { number: "03", title: "Trabalhar comigo", body: "Leva uma ideia ou processo manual até uma solução que funciona.", href: "/trabalhar-comigo" },
];

export default function Home() {
  return (
    <main>
      <SiteHeader current="inicio" />
      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">FÁBIO ROLA / IA PRÁTICA</p>
          <h1 id="hero-title">Cria automações<br />e produtos <span>com IA.</span></h1>
          <p className="hero-description">Do zero. Para problemas reais. Aprende a transformar ideias em ferramentas úteis, sem precisares de ser programador.</p>
          <div className="hero-actions">
            <a className="button button-quiet" href="https://www.youtube.com/@mrfabiorola" target="_blank" rel="noreferrer">Ver YouTube <LinkMark /></a>
          </div>
        </div>
        <div className="hero-portrait" aria-label="Retrato de Fábio Rola">
          <div className="portrait-grid" aria-hidden="true" />
          <div className="portrait-tab">A CRIAR / 01</div>
          <img src="/images/fabio-rola-hero.webp" alt="Fábio Rola" width="900" height="900" />
          <div className="portrait-mark" aria-hidden="true">FR</div>
        </div>
      </section>
      <section className="intro-band section-shell">
        <p className="section-index">[ O QUE ENCONTRAS AQUI ]</p>
        <p className="statement">IA não tem de ser um espetáculo. Pode ser uma ferramenta que te devolve tempo e resolve trabalho que antes ficava por fazer.</p>
      </section>
      <section className="paths section-shell" aria-labelledby="paths-title">
        <div className="section-heading"><div><p className="eyebrow">COMEÇA POR AQUI</p><h2 id="paths-title">Escolhe o teu caminho.</h2></div></div>
        <div className="path-list">
          {paths.map((path) => path.href === "/biblioteca" ? <LibraryAccessTrigger className="path-card" key={path.number}><span className="path-number">{path.number}</span><div><h3>{path.title}</h3><p>{path.body}</p></div><LinkMark className="path-arrow" /></LibraryAccessTrigger> : <a className="path-card" href={path.href} key={path.number}><span className="path-number">{path.number}</span><div><h3>{path.title}</h3><p>{path.body}</p></div><LinkMark className="path-arrow" /></a>)}
        </div>
      </section>
      <section className="project-teaser section-shell" aria-labelledby="project-title">
        <div className="project-label">PRÓXIMO PROJETO</div>
        <div className="project-content"><p className="eyebrow">EM CONSTRUÇÃO / 001</p><h2 id="project-title">Chatbot de IA para WhatsApp e SMS.</h2><p>Um projeto prático, desde a versão gratuita de teste até ao que muda quando é usado num negócio real.</p><a className="text-link" href="/projetos">Ver todos os projetos <LinkMark /></a></div>
        <div className="project-orbit" aria-hidden="true"><span>SMS</span><span>IA</span><span>WHATSAPP</span></div>
      </section>
      <SiteFooter />
    </main>
  );
}
