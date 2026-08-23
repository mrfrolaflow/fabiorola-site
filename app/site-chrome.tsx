type PageName = "inicio" | "projetos" | "aprender" | "trabalhar" | "contacto";
const nav = [
  { label: "Início", href: "/", key: "inicio" },
  { label: "Projetos", href: "/projetos", key: "projetos" },
  { label: "Aprender", href: "/aprender", key: "aprender" },
  { label: "Trabalhar comigo", href: "/trabalhar-comigo", key: "trabalhar" },
];
export function SiteHeader({ current }: { current: PageName }) {
  return <header className="site-header section-shell"><a className="wordmark" href="/" aria-label="Fábio Rola, início"><span>FÁBIO</span><span>ROLA</span><i aria-hidden="true">●</i></a><nav aria-label="Navegação principal">{nav.map((item) => <a className={item.key === current ? "is-active" : undefined} href={item.href} key={item.key}>{item.label}</a>)}</nav><a className="header-contact" href="/contacto">Contacto <LinkMark /></a></header>;
}

export function LinkMark({ className = "" }: { className?: string }) {
  return <svg className={`link-mark ${className}`} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M7 17 17 7M10 7h7v7" /></svg>;
}
export function SiteFooter() {
  return <footer className="site-footer section-shell"><div><p className="eyebrow">FÁBIO ROLA</p><p className="footer-line">Cria. Aprende. Resolve.</p></div><div className="footer-links"><a href="/projetos">Projetos</a><a href="/aprender">Aprender</a><a href="/trabalhar-comigo">Trabalhar comigo</a><a href="/contacto">Contacto</a></div><p className="footer-meta">© {new Date().getFullYear()} Fábio Rola</p></footer>;
}
