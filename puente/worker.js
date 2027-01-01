/* Puente de FlexFlights para Cloudflare Workers.
   Reenvía las consultas de la web a tres buscadores abiertos y añade el permiso que exige el navegador.
   No guarda nada ni usa claves. Solo acepta la web indicada en WEB y las herramientas de búsqueda. */
const WEB = "https://rachy089.github.io";
const DESTINOS = {
  "/kiwi": ["https://mcp.kiwi.com", "search-flight"],
  "/lastminute": ["https://mcp.lastminute.com/mcp", "search_flights"],
  "/skiplagged": ["https://mcp.skiplagged.com/mcp", "sk_flights_search"]
};
const CORS = {
  "Access-Control-Allow-Origin": WEB,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, MCP-Protocol-Version",
  "Access-Control-Expose-Headers": "Mcp-Session-Id",
  "Access-Control-Max-Age": "86400",
  "Vary": "Origin"
};
const no = (estado, texto) => new Response(texto, { status: estado, headers: CORS });

export default {
  async fetch(req) {
    if (req.headers.get("Origin") !== WEB) return no(403, "Origen no permitido");
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
    const destino = DESTINOS[new URL(req.url).pathname];
    if (!destino || req.method !== "POST") return no(404, "No existe");
    const cuerpo = await req.text();
    if (cuerpo.length > 10000) return no(413, "Demasiado grande");
    let m; try { m = JSON.parse(cuerpo); } catch { return no(400, "JSON no válido"); }
    const vale = m && (m.method === "initialize" || m.method === "notifications/initialized" || (m.method === "tools/call" && m.params && m.params.name === destino[1]));
    if (!vale) return no(403, "Operación no permitida");
    const h = { "Content-Type": "application/json", "Accept": "application/json, text/event-stream" };
    for (const k of ["Mcp-Session-Id", "MCP-Protocol-Version"]) if (req.headers.get(k)) h[k] = req.headers.get(k);
    let r; try { r = await fetch(destino[0], { method: "POST", headers: h, body: cuerpo }); } catch { return no(502, "El buscador no responde"); }
    const out = new Headers(CORS);
    for (const k of ["Content-Type", "Mcp-Session-Id"]) if (r.headers.get(k)) out.set(k, r.headers.get(k));
    return new Response(r.body, { status: r.status, headers: out });
  }
};
