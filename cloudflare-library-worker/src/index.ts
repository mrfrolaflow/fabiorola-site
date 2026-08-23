const allowedOrigins = new Set([
  "https://fabio-rola.mrfrola.chatgpt.site",
  "https://fabiorola.com",
  "https://www.fabiorola.com",
]);

type Lead = {
  name: string;
  email: string;
  website: string;
};

function corsHeaders(origin: string | null) {
  const headers = new Headers({
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  });

  if (origin && allowedOrigins.has(origin)) headers.set("Access-Control-Allow-Origin", origin);
  return headers;
}

function json(body: Record<string, string | boolean>, status: number, origin: string | null) {
  const headers = corsHeaders(origin);
  headers.set("Content-Type", "application/json; charset=utf-8");
  return new Response(JSON.stringify(body), { status, headers });
}

function validLead(value: unknown): value is Lead {
  if (!value || typeof value !== "object") return false;
  const lead = value as Record<string, unknown>;
  return typeof lead.name === "string" && lead.name.trim().length >= 2 && lead.name.trim().length <= 80
    && typeof lead.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) && lead.email.length <= 160
    && typeof lead.website === "string" && lead.website.length <= 200;
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    const origin = request.headers.get("Origin");

    if (url.pathname !== "/library-access") return new Response("Not found", { status: 404 });
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
    if (request.method !== "POST" || !origin || !allowedOrigins.has(origin)) return json({ error: "Not allowed" }, 403, origin);
    if (!request.headers.get("Content-Type")?.startsWith("application/json")) return json({ error: "Invalid request" }, 415, origin);
    if (Number(request.headers.get("Content-Length") ?? 0) > 10_000) return json({ error: "Invalid request" }, 413, origin);

    try {
      const lead = await request.json<Lead>();
      if (!validLead(lead)) return json({ error: "Dados inválidos" }, 400, origin);
      if (lead.website.trim()) return json({ ok: true }, 200, origin);

      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: env.NOTIFICATION_FROM,
          to: [env.NOTIFICATION_TO],
          subject: `Novo acesso à Biblioteca — ${lead.name.trim()}`,
          text: `Nome: ${lead.name.trim()}\nEmail: ${lead.email.trim()}\nOrigem: Biblioteca fabiorola.com`,
          reply_to: lead.email.trim(),
        }),
      });

      if (!resendResponse.ok) {
        console.error(JSON.stringify({ message: "resend rejected lead notification", status: resendResponse.status }));
        return json({ error: "Não foi possível enviar o contacto" }, 502, origin);
      }

      return json({ ok: true }, 200, origin);
    } catch (error) {
      console.error(JSON.stringify({ message: "library lead failed", error: error instanceof Error ? error.message : String(error) }));
      return json({ error: "Não foi possível enviar o contacto" }, 500, origin);
    }
  },
} satisfies ExportedHandler<Env>;
