"use client";

import { createContext, FormEvent, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { LinkMark } from "./site-chrome";

const accessKey = "fabio-rola-library-access";
const leadEndpoint = "https://fabiorola-library.mrfrola.workers.dev/library-access";

function readAccess() {
  if (typeof window === "undefined") return false;
  const local = window.localStorage.getItem(accessKey) === "granted";
  const session = window.sessionStorage.getItem(accessKey) === "granted";
  const cookie = document.cookie.split("; ").some((item) => item === `${accessKey}=granted`);
  return local || session || cookie;
}

function saveAccess() {
  window.localStorage.setItem(accessKey, "granted");
  window.sessionStorage.setItem(accessKey, "granted");
  document.cookie = `${accessKey}=granted; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
}

type LibraryContextValue = {
  hasAccess: boolean;
  isReady: boolean;
  open: () => void;
};

const LibraryContext = createContext<LibraryContextValue | null>(null);

export function LibraryAccessProvider({ children }: { children: ReactNode }) {
  const [hasAccess, setHasAccess] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const storedAccess = readAccess();
    setHasAccess(storedAccess);
    setIsReady(true);
    if (storedAccess) setIsOpen(false);
  }, []);

  function grantAccess() {
    saveAccess();
    setHasAccess(true);
    setIsOpen(false);
    window.location.assign("/biblioteca");
  }

  const open = useCallback(() => {
    if (readAccess()) {
      window.location.assign("/biblioteca");
      return;
    }
    setIsOpen(true);
  }, []);
  const value = useMemo(() => ({ hasAccess, isReady, open }), [hasAccess, isReady, open]);

  return <LibraryContext.Provider value={value}>{children}<LibraryAccessModal isOpen={isOpen} onClose={() => setIsOpen(false)} onSuccess={grantAccess} /></LibraryContext.Provider>;
}

export function LibraryAccessTrigger({ children, className }: { children: ReactNode; className?: string }) {
  const library = useLibrary();
  return <button className={`library-trigger ${className ?? ""}`} type="button" onClick={library.open}>{children}</button>;
}

export function LibraryProtected({ children }: { children: ReactNode }) {
  const library = useLibrary();

  useEffect(() => {
    if (library.isReady && !library.hasAccess) library.open();
  }, [library.hasAccess, library.isReady, library.open]);

  if (!library.isReady) return null;

  if (!library.hasAccess) {
    return <main className="library-locked section-shell"><p className="eyebrow">BIBLIOTECA DE IA</p><h1>O acesso é gratuito.</h1><p>Deixa o teu nome e email para entrar.</p><LibraryAccessTrigger className="button button-primary">Entrar na Biblioteca <LinkMark /></LibraryAccessTrigger></main>;
  }

  return <>{children}</>;
}

function LibraryAccessModal({ isOpen, onClose, onSuccess }: { isOpen: boolean; onClose: () => void; onSuccess: () => void }) {
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [message, setMessage] = useState("");

  if (!isOpen) return null;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const website = String(form.get("website") ?? "").trim();

    if (!leadEndpoint) {
      setStatus("error");
      setMessage("A Biblioteca está quase pronta. Tenta novamente dentro de momentos.");
      return;
    }

    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch(leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, website }),
      });
      if (!response.ok) throw new Error("lead request failed");
      onSuccess();
    } catch {
      setStatus("error");
      setMessage("Não foi possível enviar o contacto. Tenta novamente.");
    }
  }

  return <div className="library-modal-backdrop" role="presentation"><section className="library-modal" role="dialog" aria-modal="true" aria-labelledby="library-modal-title"><button className="modal-close" type="button" onClick={onClose} aria-label="Fechar">×</button><p className="eyebrow">ACESSO GRATUITO</p><h2 id="library-modal-title">Entra na Biblioteca.</h2><p>Guias práticos, ferramentas e decisões para criares com IA.</p><form onSubmit={submit}><label>Nome<input name="name" autoComplete="name" required maxLength={80} /></label><label>Email<input name="email" type="email" autoComplete="email" required maxLength={160} /></label><input className="honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" /><button className="button button-primary" type="submit" disabled={status === "sending"}>{status === "sending" ? "A entrar…" : <>Aceder gratuitamente <LinkMark /></>}</button>{message && <p className="form-message" role="status">{message}</p>}<p className="form-note">Usamos estes dados apenas para te dar acesso e responder a pedidos ligados à Biblioteca.</p></form></section></div>;
}

function useLibrary() {
  const library = useContext(LibraryContext);
  if (!library) throw new Error("Library access must be used inside LibraryAccessProvider");
  return library;
}
