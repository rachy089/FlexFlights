/* Datos, fechas, enlaces y consultas de precio de FlexFlights. Sin interfaz: la pantalla está en app.jsx. */
var FF = (function () {
  "use strict";
  var AP = {
    "España": [["Badajoz","BJZ",38.89,-6.82],["Madrid","MAD",40.47,-3.56],["Barcelona","BCN",41.29,2.07],["Málaga","AGP",36.67,-4.49],["Sevilla","SVQ",37.42,-5.89],["Valencia","VLC",39.49,-0.47],["Bilbao","BIO",43.30,-2.91],["Palma","PMI",39.55,2.74],["Gran Canaria","LPA",27.93,-15.39]],
    "Portugal": [["Lisboa","LIS",38.77,-9.13],["Oporto","OPO",41.24,-8.68]],
    "Francia": [["París CDG","CDG",49.01,2.55],["Marsella","MRS",43.44,5.22]],
    "Reino Unido": [["Londres LHR","LHR",51.47,-0.46],["Mánchester","MAN",53.35,-2.27]],
    "Alemania": [["Fráncfort","FRA",50.03,8.57],["Múnich","MUC",48.36,11.79]],
    "Italia": [["Roma","FCO",41.80,12.24],["Milán","MXP",45.63,8.72]],
    "Marruecos": [["Casablanca","CMN",33.37,-7.59]]
  };
  Object.keys(AP).forEach(function (k) { AP[k] = AP[k].map(function (a) { return { l: a[0], i: a[1], a: a[2], o: a[3] }; }); });

  /* región -> país -> aeropuertos principales [código, ciudad, lat, lon] */
  var DS = {
    "Sudeste Asiático": { "Tailandia":[["BKK","Bangkok",13.69,100.75],["HKT","Phuket",8.11,98.31]], "Bali":[["DPS","Bali",-8.75,115.17]], "Vietnam":[["HAN","Hanói",21.22,105.81],["SGN","Ho Chi Minh",10.82,106.66]], "Camboya":[["KTI","Nom Pen",11.36,104.92],["SAI","Siem Reap",13.37,104.22]], "Laos":[["VTE","Vientián",17.99,102.56]], "Malasia":[["KUL","Kuala Lumpur",2.74,101.71]], "Singapur":[["SIN","Singapur",1.36,103.99]], "Filipinas":[["MNL","Manila",14.51,121.02],["CEB","Cebú",10.31,123.98]] },
    "Asia Oriental": { "China":[["PEK","Pekín",40.08,116.60],["PVG","Shanghái",31.14,121.81],["CAN","Cantón",23.39,113.30],["SZX","Shenzhen",22.64,113.81],["XMN","Xiamen",24.54,118.13]], "Hong Kong":[["HKG","Hong Kong",22.31,113.91]], "Japón":[["NRT","Tokio",35.77,140.39],["KIX","Osaka",34.43,135.24]], "Corea del Sur":[["ICN","Seúl",37.46,126.44]], "Taiwán":[["TPE","Taipéi",25.08,121.23]] },
    "Oriente Medio": { "Emiratos Árabes":[["DXB","Dubái",25.25,55.36],["AUH","Abu Dabi",24.43,54.65]], "Qatar":[["DOH","Doha",25.27,51.61]], "Jordania":[["AMM","Amán",31.72,35.99]], "Turquía":[["IST","Estambul",41.27,28.74]], "Israel":[["TLV","Tel Aviv",32.01,34.89]] },
    "Sur de Asia": { "India":[["DEL","Nueva Delhi",28.56,77.10],["BOM","Bombay",19.09,72.87]], "Sri Lanka":[["CMB","Colombo",7.18,79.88]], "Nepal":[["KTM","Katmandú",27.70,85.36]], "Maldivas":[["MLE","Malé",4.19,73.53]] },
    "África Oriental y del Sur": { "Kenia":[["NBO","Nairobi",-1.32,36.93],["MBA","Mombasa",-4.03,39.59]], "Tanzania":[["ZNZ","Zanzíbar",-6.22,39.22],["JRO","Kilimanjaro",-3.43,37.07],["DAR","Dar es Salaam",-6.88,39.20]], "Sudáfrica":[["JNB","Johannesburgo",-26.14,28.25],["CPT","Ciudad del Cabo",-33.97,18.60]], "Etiopía":[["ADD","Adís Abeba",8.98,38.80]], "Ruanda":[["KGL","Kigali",-1.97,30.14]] },
    "África Occidental": { "Marruecos":[["RAK","Marrakech",31.61,-8.04],["CMN","Casablanca",33.37,-7.59]], "Senegal":[["DSS","Dakar",14.67,-17.07]], "Ghana":[["ACC","Acra",5.61,-0.17]] },
    "Caribe": { "Cuba":[["HAV","La Habana",22.99,-82.41]], "Rep. Dominicana":[["PUJ","Punta Cana",18.57,-68.36],["SDQ","Santo Domingo",18.43,-69.67]], "Jamaica":[["MBJ","Montego Bay",18.50,-77.91]], "Puerto Rico":[["SJU","San Juan",18.44,-66.00]] },
    "América Central": { "México":[["MEX","Ciudad de México",19.44,-99.07],["CUN","Cancún",21.04,-86.87]], "Costa Rica":[["SJO","San José",9.99,-84.21]], "Panamá":[["PTY","Ciudad de Panamá",9.07,-79.38]], "Colombia":[["BOG","Bogotá",4.70,-74.14]] },
    "América del Sur": { "Perú":[["LIM","Lima",-12.02,-77.11],["CUZ","Cusco",-13.54,-71.94]], "Bolivia":[["LPB","La Paz",-16.51,-68.19],["VVI","Santa Cruz",-17.64,-63.14]], "Brasil":[["GRU","São Paulo",-23.43,-46.47],["GIG","Río de Janeiro",-22.81,-43.25]], "Argentina":[["EZE","Buenos Aires",-34.82,-58.54]], "Chile":[["SCL","Santiago",-33.39,-70.79]], "Ecuador":[["UIO","Quito",-0.13,-78.36]] },
    "América del Norte": { "Estados Unidos":[["JFK","Nueva York",40.64,-73.78],["MIA","Miami",25.79,-80.29],["LAX","Los Ángeles",33.94,-118.41]], "Canadá":[["YYZ","Toronto",43.68,-79.63],["YUL","Montreal",45.47,-73.74]] },
    "Oceanía": { "Australia":[["SYD","Sídney",-33.94,151.18],["MEL","Melbourne",-37.67,144.84]], "Nueva Zelanda":[["AKL","Auckland",-37.01,174.79]], "Fiyi":[["NAN","Nadi",-17.76,177.44]] },
    "Europa del Este": { "Polonia":[["WAW","Varsovia",52.17,20.97],["KRK","Cracovia",50.08,19.78]], "Rep. Checa":[["PRG","Praga",50.10,14.26]], "Hungría":[["BUD","Budapest",47.44,19.26]], "Rumanía":[["OTP","Bucarest",44.57,26.10]] }
  };
  var KO = {}, NAME = {};
  function put(i, n, a, o) { KO[i] = { a: a, o: o }; NAME[i] = n; }
  Object.keys(AP).forEach(function (k) { AP[k].forEach(function (a) { put(a.i, a.l.replace(/ (CDG|LHR)$/, ""), a.a, a.o); }); });
  Object.keys(DS).forEach(function (r) { Object.keys(DS[r]).forEach(function (c) { DS[r][c].forEach(function (x) { put(x[0], x[1], x[2], x[3]); }); }); });
  /* ciudades con varios aeropuertos: cómo las pide cada buscador */
  var KIWI_CODE = { PEK: "PEK,PKX", NRT: "NRT,HND", KTI: "KTI,PNH" };
  var TRAB_CODE = { PEK: "BJS", PKX: "BJS", PVG: "SHA", NRT: "TYO", HND: "TYO", KIX: "OSA", LHR: "LON", CDG: "PAR", FCO: "ROM", MXP: "MIL", JFK: "NYC", ICN: "SEL" };
  var SAME = { PKX: "PEK", SHA: "PVG", HND: "NRT", ITM: "KIX", PNH: "KTI", SAW: "IST", DMK: "BKK", EWR: "JFK", LGA: "JFK", LGW: "LHR", STN: "LHR", LTN: "LHR", ORY: "CDG", LIN: "MXP", BGY: "MXP", GMP: "ICN" };
  function same(c) { return SAME[c] || c; }

  /* ---------- fechas ---------- */
  function utc(s) { return Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)); }
  function addDays(s, n) { return s ? new Date(utc(s) + n * 864e5).toISOString().slice(0, 10) : ""; }
  function diff(a, b) { return Math.round((utc(b) - utc(a)) / 864e5); }
  function today() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function dmy(s) { return s.slice(8, 10) + "/" + s.slice(5, 7) + "/" + s.slice(0, 4); }
  var DW = ["dom","lun","mar","mié","jue","vie","sáb"], MO = ["ene","feb","mar","abr","may","jun","jul","ago","sept","oct","nov","dic"];
  function nice(s) { return s ? DW[new Date(utc(s)).getUTCDay()] + " " + (+s.slice(8, 10)) + " " + MO[+s.slice(5, 7) - 1] : ""; }
  function eur(n) { return Math.round(n).toLocaleString("es-ES") + " €"; }
  function isDate(s) { return typeof s === "string" && /^\d{4}-\d\d-\d\d$/.test(s) && !isNaN(utc(s)); }
  function clamp(x, a, b) { return Math.max(a, Math.min(b, x)); }
  function dist(a, b) { var r = Math.PI / 180, x = Math.pow(Math.sin((b.a - a.a) * r / 2), 2) + Math.cos(a.a * r) * Math.cos(b.a * r) * Math.pow(Math.sin((b.o - a.o) * r / 2), 2); return 12742 * Math.asin(Math.sqrt(x)); }

  /* ---------- rutas ---------- */
  function mids(r) { return r.stops.slice(1, -1); }
  function extra(r) { return Math.max(0, r.stops.length - 3); }              /* paradas además del destino */
  function legs(stops, out) { var d = out, o = []; for (var i = 1; i < stops.length; i++) { o.push({ f: stops[i - 1].iata, t: stops[i].iata, d: d }); d = addDays(d, stops[i].nights || 0); } return o; }
  function path(r) { return r.stops.slice(0, -1).map(function (s) { return s.city; }).join(" › "); }
  function back(r) { var l = legs(r.stops, r.out); return l[l.length - 1].d; }
  /* corrige lo que proponga la IA: origen válido, vuelta al origen, duración dentro de lo pedido */
  function fix(r, f) {
    if (!r || !Array.isArray(r.stops)) return null;
    var st = r.stops.map(function (s) { var c = String(s && s.iata || "").toUpperCase(); return { city: String(s && s.city || NAME[c] || c).slice(0, 40), iata: same(c), nights: clamp(Math.round(Number(s && s.nights) || 0), 0, 60), note: String(s && s.note || "").slice(0, 80), lat: Number(s && s.lat), lng: Number(s && s.lng) }; }).filter(function (s) { return /^[A-Z]{3}$/.test(s.iata); });
    if (st.length < 2) return null;
    if (f.origins.indexOf(st[0].iata) < 0) st[0] = { city: NAME[f.origins[0]], iata: f.origins[0], nights: 0 };
    var o = { city: NAME[st[0].iata] || st[0].city, iata: st[0].iata, nights: 0 };
    var m = st.slice(1).filter(function (s, i, a) { return !(i === a.length - 1 && (s.iata === o.iata || !s.nights)) && s.iata !== o.iata && s.nights > 0; }).filter(function (s, i, a) { return !i || a[i - 1].iata !== s.iata; }).slice(0, 5);
    if (!m.length) return null;
    m.forEach(function (s) { if (KO[s.iata]) { s.lat = KO[s.iata].a; s.lng = KO[s.iata].o; s.city = NAME[s.iata]; } else if (isFinite(s.lat) && isFinite(s.lng)) put(s.iata, s.city, s.lat, s.lng); });
    var out = isDate(r.outDate) ? r.outDate : f.d1; out = out < f.d1 ? f.d1 : out > f.d2 ? f.d2 : out;
    var n = m.reduce(function (a, s) { return a + s.nights; }, 0), lo = Math.max(m.length, f.minD - 1), hi = Math.max(lo, f.maxD - 1);
    if (f.flexRet && f.r1 && f.r2) { lo = Math.max(lo, diff(out, f.r1)); hi = Math.min(hi, diff(out, f.r2)); if (hi < lo) return null; }
    var want = clamp(n, lo, hi), big = m.slice().sort(function (a, b) { return b.nights - a.nights; })[0];
    big.nights += want - n; if (big.nights < 1) return null;
    return { stops: [o].concat(m, [Object.assign({}, o)]), out: out, est: isFinite(Number(r.priceNum)) && Number(r.priceNum) > 0 ? Number(r.priceNum) : null, jetlag: ["bajo","medio","alto"].indexOf(r.jetlagScore) >= 0 ? r.jetlagScore : "", stopover: !!r.stopoverValue, stopNote: String(r.stopoverNote || "").slice(0, 160), tags: (Array.isArray(r.tags) ? r.tags : []).slice(0, 3).map(function (t) { return String(t).slice(0, 26); }), why: String(r.rationale || "").slice(0, 240), src: "ia", quotes: [], state: "wait" };
  }
  function simple(o, d, out, days, src) {
    var n = Math.max(1, days - 1);
    return { stops: [{ city: NAME[o], iata: o, nights: 0 }, { city: NAME[d] || d, iata: d, nights: n, lat: (KO[d] || {}).a, lng: (KO[d] || {}).o }, { city: NAME[o], iata: o, nights: 0 }], out: out, est: null, jetlag: "", stopover: false, stopNote: "", tags: [], why: "", src: src, quotes: [], state: "wait" };
  }
  function rid(r) { return r.stops.map(function (s) { return s.iata + (s.nights || ""); }).join("-") + "@" + r.out; }
  function norm(l) { return l.filter(function (q) { return !q.trick; }); }               /* sin billetes con truco */
  function best(r) { var l = norm(r.quotes); return l.length ? l.sort(function (a, b) { return a.pp - b.pp; })[0] : null; }
  function days(r) { var b = best(r); return b && b.days ? b.days : diff(r.out, back(r)) + 1; }

  /* ---------- enlaces para comparar ---------- */
  function links(f, t, o, r, pax) {
    var y = function (d) { return d.slice(2).replace(/-/g, ""); };
    return [
      { n: "Skyscanner", c: "#0560c2", u: "https://www.skyscanner.es/transporte/vuelos/" + f.toLowerCase() + "/" + t.toLowerCase() + "/" + y(o) + "/" + (r ? y(r) + "/" : "") + "?adultsv2=" + pax + "&cabinclass=economy&currency=EUR" },
      { n: "Trip.com", c: "#1261d6", u: "https://es.trip.com/flights/showfarefirst?dcity=" + (TRAB_CODE[f] || f) + "&acity=" + (TRAB_CODE[t] || t) + "&ddate=" + o + (r ? "&rdate=" + r + "&triptype=RT" : "&triptype=OW") + "&class=Y&quantity=" + pax + "&curr=EUR" },
      { n: "Kayak", c: "#b84300", u: "https://www.kayak.es/flights/" + f + "-" + t + "/" + o + (r ? "/" + r : "") + "/" + pax + "adults?sort=price_a" }
    ];
  }
  function segments(r, pax) {
    var l = legs(r.stops, r.out), a = r.stops[0], z = back(r), seg = [];
    if (l.length === 2) return [{ label: a.iata + " ⇄ " + l[0].t, rt: true, d: r.out, r: z, links: links(a.iata, l[0].t, r.out, z, pax) }];
    l.forEach(function (x, i) { var last = i === l.length - 1; seg.push({ label: x.f + " → " + x.t, back: last, d: x.d, links: links(x.f, x.t, x.d, "", pax) }); });
    if (l.length === 3) { /* alternativa: dos idas y vueltas encajadas; hay que volver a pasar por la primera ciudad */
      seg.push({ label: a.iata + " ⇄ " + l[0].t, alt: true, rt: true, d: l[0].d, r: z, links: links(a.iata, l[0].t, l[0].d, z, pax) });
      seg.push({ label: l[1].f + " ⇄ " + l[1].t, alt: true, rt: true, d: l[1].d, r: addDays(z, -1), links: links(l[1].f, l[1].t, l[1].d, addDays(z, -1), pax) });
    }
    return seg;
  }
  function whole(r, pax) {
    var l = legs(r.stops, r.out), rt = l.length === 2, k = rt ? l[0].f + "-" + l[0].t + "/" + r.out + "/" + back(r) : l.map(function (x) { return x.f + "-" + x.t + "/" + x.d; }).join("/");
    var q = rt ? "vuelos de " + l[0].f + " a " + l[0].t + " ida " + r.out + " vuelta " + back(r) : "vuelos " + l.map(function (x) { return x.f + " " + x.t + " " + x.d; }).join(", ");
    return [{ n: "Google Vuelos", c: "#1a5fd0", u: "https://www.google.com/travel/flights?hl=es&curr=EUR&q=" + encodeURIComponent(q) }, { n: "Kayak", c: "#b84300", u: "https://www.kayak.es/flights/" + k + "/" + pax + "adults?sort=price_a" }, { n: "Momondo", c: "#5b3fc4", u: "https://www.momondo.es/flight-search/" + k + "/" + pax + "adults?sort=price_a" }];
  }

  /* ---------- conectores ---------- */
  var mcpP = null, memo = {};
  function use(n) { return window.claude && window.claude.use ? Promise.resolve(window.claude.use(n)).catch(function () { return null; }) : Promise.resolve(null); }
  /* cliente mínimo de esos servidores: primero directo y, si el navegador lo bloquea, por el puente de config.js */
  var via = {}, sess = {}, seq = 0;
  async function post(n, msg) {
    var puente = String(window.FF_PUENTE || "").replace(/\/+$/, ""), h = { "Content-Type": "application/json", "Accept": "application/json, text/event-stream" };
    if (sess[n]) { h["Mcp-Session-Id"] = sess[n]; h["MCP-Protocol-Version"] = "2025-06-18"; }
    var go = function (u) { return fetch(u, { method: "POST", headers: h, body: JSON.stringify(msg) }); }, r;
    if (via[n] === "puente") r = await go(puente + "/" + OPEN[n][0]);
    else try { r = await go(OPEN[n][1]); } catch (e) { if (!puente) throw err("cors", "no admite consultas desde esta web. Hace falta el puente (mira el README)"); via[n] = "puente"; r = await go(puente + "/" + OPEN[n][0]); }
    if (r.headers.get("mcp-session-id")) sess[n] = r.headers.get("mcp-session-id");
    if (!r.ok) throw err(r.status === 429 ? "rate_limited" : "http", "respuesta " + r.status);
    if (msg.id == null) return null;
    var t = await r.text(), l = /^\s*\{/.test(t) ? [t] : t.split(/\r?\n\r?\n/).map(function (b) { return b.split(/\r?\n/).filter(function (x) { return x.indexOf("data:") === 0; }).map(function (x) { return x.slice(5); }).join("\n"); });
    for (var i = 0; i < l.length; i++) { var j = null; try { j = JSON.parse(l[i]); } catch (e) { } if (j && j.id === msg.id) { if (j.error) throw err("tool_error", j.error.message); return j.result; } }
    throw err("format", "ha respondido con un formato que no esperaba");
  }
  var ready = {};
  function hello(n) { if (!ready[n]) ready[n] = post(n, { jsonrpc: "2.0", id: ++seq, method: "initialize", params: { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "FlexFlights", version: "1.0" } } }).then(function () { return post(n, { jsonrpc: "2.0", method: "notifications/initialized" }); }).catch(function (e) { delete ready[n]; throw e; }); return ready[n]; }
  var webMcp = { callTool: async function (n, tool, args) { await hello(n); var r = await post(n, { jsonrpc: "2.0", id: ++seq, method: "tools/call", params: { name: tool, arguments: args } }); if (r && r.isError) throw err("tool_error", ((r.content || [])[0] || {}).text || "error"); return { structuredContent: r.structuredContent, content: r.content }; } };
  function mcp() { if (WEB) return Promise.resolve(webMcp); if (!mcpP) mcpP = use("mcp").then(function (m) { if (!m) mcpP = null; return m; }); return mcpP; }
  function err(c, m) { var e = new Error(m || c); e.code = c; return e; }
  function limiter(n) { var on = 0, q = []; function next() { if (on >= n || !q.length) return; on++; var j = q.shift(); Promise.resolve().then(j.f).then(j.y, j.n).then(function () { on--; next(); }); } return function (f) { return new Promise(function (y, x) { q.push({ f: f, y: y, n: x }); next(); }); }; }
  /* fuera de Claude (GitHub Pages) solo sirven los servidores abiertos, sin cuenta ni clave */
  var OPEN = { "Kiwi.com": ["kiwi", "https://mcp.kiwi.com"], "lastminute.com": ["lastminute", "https://mcp.lastminute.com/mcp"], "Skiplagged": ["skiplagged", "https://mcp.skiplagged.com/mcp"] };
  var WEB = !!window.FF_WEB && !window.claude, SRC = WEB ? Object.keys(OPEN) : ["Trabber", "Kiwi.com", "SlickTrip", "lastminute.com", "eDreams", "Skiplagged", "Trip.com"];
  var SERVER = { "Skiplagged": "@skiplagged/mcp", "Trip.com": "Trip MCP" };   /* nombre del conector en Claude cuando no coincide */
  var lane = { "Kiwi.com": limiter(3), "Trabber": limiter(3), "SlickTrip": limiter(2), "lastminute.com": limiter(2), "eDreams": limiter(2), "Skiplagged": limiter(1), "Trip.com": limiter(2) };
  var usd = 0.95;                                                              /* se corrige con el cambio que dan SlickTrip y Skiplagged */
  function body(r) {
    var l = [r && r.payload, r && r.structuredContent, r && r.result && r.result.structuredContent], c = (r && (r.content || r.result && r.result.content)) || [];
    if (Array.isArray(c)) c.forEach(function (b) { l.push(b && b.text); });
    for (var i = 0; i < l.length; i++) { var p = l[i]; if (typeof p === "string") try { p = JSON.parse(p); } catch (e) { p = null; } if (p && typeof p === "object" && !Array.isArray(p)) return p; }
    return null;
  }
  function call(server, tool, args, stop) {
    var key = tool + JSON.stringify(args), hit = memo[key];
    if (hit && Date.now() - hit.t < 9e5) return Promise.resolve(hit.v);
    return lane[server](async function () {
      if (stop && stop()) throw err("stopped");
      var m = await mcp(); if (!m) throw err("nomcp");
      for (var i = 0; ; i++) {
        try {
          var timer, r = await Promise.race([m.callTool(WEB ? server : SERVER[server] || server, tool, args), new Promise(function (_, x) { timer = setTimeout(function () { x(err("timeout", server + " ha tardado demasiado")); }, 15e4); })]).finally(function () { clearTimeout(timer); });
          var p = body(r); if (!p) throw err("format", server + " ha respondido con un formato que no esperaba");
          memo[key] = { t: Date.now(), v: p }; return p;
        } catch (e) {
          var busy = /try again in (\d+) second/i.exec(String(e && e.message || ""));
          if (busy && i < 3 && !(stop && stop())) { await new Promise(function (y) { setTimeout(y, Math.min(30, +busy[1] + 1) * 1000); }); continue; }
          if (i < 1 && e && e.retryable && !(stop && stop())) { await new Promise(function (y) { setTimeout(y, 2000); }); continue; } throw e; }
      }
    });
  }
  function why(e, server) {
    var c = e && (e.code || e.message);
    return { nomcp: "Esta vista no puede usar tus conectores. Abre la app desde claude.ai con tu sesión iniciada.", server_not_connected: "Falta conectar " + server + " en los conectores de Claude.", server_not_found: "Falta conectar " + server + " en los conectores de Claude.", needs_reauth: "Hay que volver a conectar " + server + " en los conectores de Claude.", consent_required: "Falta tu permiso para usar " + server + ".", not_granted: "Falta tu permiso para usar " + server + ".", approval_required: "Falta tu permiso para usar " + server + ".", rate_limited: "Demasiadas consultas seguidas a " + server + ". Espera un minuto.", server_unavailable: server + " no responde ahora.", upstream_error: server + " no responde ahora." }[c] || server + ": " + String(/^Error|busy/i.test(String(e && e.message)) ? "ocupado ahora, prueba en un minuto" : e && e.message || "error desconocido").slice(0, 140);
  }
  var httpsOnly = function (u) { return /^https:\/\//.test(u || "") ? u : ""; };
  function night(dep, min) { var h = +String(dep).slice(0, 2); return min >= 360 && (h >= 19 || h < 4); }

  /* Kiwi: devuelve viajes normalizados */
  function kiwiLeg(l) { return { f: l.from, t: l.to, d: l.departureTime.slice(0, 10), dep: l.departureTime.slice(11, 16), ad: l.arrivalTime.slice(0, 10), arr: l.arrivalTime.slice(11, 16), min: Math.round(l.durationSeconds / 60), stops: Math.max(0, (l.route || [1, 1]).length - 2), via: (l.route || []).slice(1, -1).join(", "), air: (l.segments || []).map(function (s) { return s.carrierName || s.carrier; }).filter(function (x, i, a) { return x && a.indexOf(x) === i; }).join(" + ") }; }
  async function kiwi(from, to, x, f, stop) {
    var a = Object.assign({ flyFrom: from, flyTo: to, adults: f.pax, currency: "EUR", locale: "es", sort: "price", max_sector_stopovers: f.direct ? 0 : 2 }, x);
    var p = await call("Kiwi.com", "search-flight", a, stop);
    if (p.error) throw err("kiwi", "Kiwi.com no pudo hacer la búsqueda");
    return (p.itineraries || []).filter(function (i) { return i && i.outbound && isFinite(Number(i.price)); }).map(function (i) {
      var l = [kiwiLeg(i.outbound)].concat(i.inbound ? [kiwiLeg(i.inbound)] : []), g = i.baggage || {};
      return { src: "Kiwi.com", seller: "Kiwi.com", total: Number(i.price), pp: Number(i.price) / f.pax, urls: [httpsOnly(i.bookingUrl)].filter(Boolean), legs: l, sep: 1, bag: Number(g.checkedBag) >= f.pax, cabin: Number(g.cabinBag) >= f.pax, bagKnown: true, days: diff(l[0].d, l[l.length - 1].ad) + 1 };
    });
  }
  function rtWindow(f) { return { departureDate: dmy(f.d1), departureDateTo: dmy(f.d2), nights_in_dst_from: Math.max(1, f.minD - 2), nights_in_dst_to: Math.max(1, f.maxD - 1) }; }
  function okTrip(q, f) { return q.days >= f.minD && q.days <= f.maxD && (!(f.flexRet && f.r1 && f.r2) || (q.legs[q.legs.length - 1].d >= f.r1 && q.legs[q.legs.length - 1].d <= f.r2)); }
  function useSrc(f, n) { return !f.srcs || f.srcs.indexOf(n) >= 0; }
  function midNights(f) { return Math.max(1, Math.floor((f.minD + f.maxD) / 2) - 1); }
  /* fechas más baratas de la ventana para cada ciudad, en tres fuentes a la vez */
  async function discover(cities, f, stop) {
    var find = { "Kiwi.com": function (c) { return kiwi(f.origins.join(","), KIWI_CODE[c] || c, rtWindow(f), f, stop); }, "SlickTrip": function (c) { return slickCalendar(c, f, stop); }, "Trabber": function (c) { return trabberDeals(c, f, stop); } };
    return Promise.all(cities.map(async function (c) {
      var q = [], e = [];
      await Promise.all(Object.keys(find).filter(function (n) { return useSrc(f, n); }).map(function (n) { return find[n](c).then(function (x) { q = q.concat(x); }, function (x) { e.push({ src: n, e: x }); }); }));
      return { c: c, e: e, q: q.filter(function (x) { return x.legs.length === 2 && okTrip(x, f); }).sort(function (x, y) { return x.pp - y.pp; }) };
    }));
  }
  function open(x) { return { f: x.f, t: x.t, d: x.d, ad: x.d, dep: "", arr: "", min: 0, stops: 0, via: "", air: "", open: true }; }   /* tramo sin horario en la respuesta */
  function hm(t) { var m = /(?:(\d+)\s*h)?\s*(?:(\d+)\s*m?)?/.exec(t || ""); return m ? (+m[1] || 0) * 60 + (+m[2] || 0) : 0; }
  /* SlickTrip: calendario de dos meses con una duración fija */
  async function slickCalendar(c, f, stop) {
    var end = new Date(Date.UTC(+f.d1.slice(0, 4), +f.d1.slice(5, 7) + 1, 0)).toISOString().slice(0, 10), to = f.d2 < end ? f.d2 : end;
    var p = await call("SlickTrip", "price_calendar", { origin: f.origins.slice(0, 3).join("_"), destination: (KIWI_CODE[c] || c).replace(/,/g, "_"), month: f.d1.slice(0, 7), depart_from: f.d1, depart_to: to, trip_length_days: midNights(f), travelers: f.pax, max_stops: f.direct ? 0 : 2, currency: "EUR" }, stop);
    slickOk(p); var d = p.cheapest_day_flights || {}, i = (d.itineraries || [])[0]; if (!i) return [];
    var m = /\| ([A-Z]{3}) (\d{4}-\d\d-\d\d) (\d\d:\d\d) -> ([A-Z]{3}) (\d{4}-\d\d-\d\d) (\d\d:\d\d)[^|]*\|([^|]*)\|([^|]*)/.exec(i.outbound || ""); if (!m) return [];
    var t = slickEur(i.total_usd, i.currency || p.currency), g = { f: m[1], t: m[4], d: m[2], dep: m[3], ad: m[5], arr: m[6], min: hm(m[8].trim()), stops: +(/(\d+) stop/.exec(m[7]) || [0, 0])[1], via: (/via ([A-Z]{3})/.exec(m[7]) || ["", ""])[1], air: i.outbound.split("|")[0].replace(/ [A-Z0-9]{2}\d+(\+[A-Z0-9]{2}\d+)*\s*$/, "").trim() };
    return [{ src: "SlickTrip", seller: "SlickTrip", total: t, pp: t / f.pax, urls: [httpsOnly(d.search_url || p.search_url)].filter(Boolean), legs: [g, open({ f: m[4], t: m[1], d: d.return_date })], sep: 1, bagKnown: false, days: diff(g.d, d.return_date) + 1 }];
  }
  function slickOk(p) { if (p.currency_rate > .5 && p.currency_rate < 1.5) usd = p.currency_rate; if (p.status && p.status !== "ok") throw err("slick", p.status === "sign_in_required" ? "hay que iniciar sesión en SlickTrip desde los conectores de Claude" : String(p.message || p.status)); }
  function slickEur(n, cur) { return cur === "EUR" ? Number(n) : Number(n) * usd; }   /* los campos se llaman "usd" aunque vengan en euros */
  /* Trabber: ofertas que otros han encontrado hace poco; son pistas, luego se comprueban en vivo */
  async function trabberDeals(c, f, stop) {
    var es = AP["España"].map(function (a) { return a.i; }), sp = f.origins.filter(function (o) { return es.indexOf(o) >= 0; }), from = (sp.length > 1 ? ["ES"] : sp).concat(f.origins.filter(function (o) { return es.indexOf(o) < 0; })).slice(0, 4);
    var r = await Promise.all(from.map(function (o) { return call("Trabber", "explore_flight_deals", { origin: TRAB_CODE[o] || o, destination: TRAB_CODE[c] || c, from_date: f.d1, to_date: addDays(f.d2, f.maxD + 1), min_stay: f.minD, max_stay: f.maxD, max_stops: f.direct ? 0 : 2, sort_by: "price", limit: 20, adults: f.pax, language: "es" }, stop); }));
    return r.reduce(function (a, p) { return a.concat(p.deals || []); }, []).filter(function (x) { return x && x.outbound && x["return"] && isFinite(Number(x.price)) && f.origins.indexOf(same(x.origin)) >= 0 && x.outbound.date >= f.d1 && x.outbound.date <= f.d2; }).map(function (x) {
      var g = [trabLeg(x.outbound), trabLeg(x["return"])]; g[0].t = g[1].f = c; g[0].f = g[1].t = same(x.origin);
      return { src: "Trabber", seller: String(x.website || "Trabber"), total: Number(x.price) * f.pax, pp: Number(x.price), urls: [httpsOnly(x.booking_url)].filter(Boolean), legs: g, sep: 1, bagKnown: false, cached: Math.max(1, Math.round(Number(x.found_hours_ago) || 1)), days: Number(x.stay_days) || diff(g[0].d, g[1].d) + 1 };
    });
  }
  function trabLeg(s) { var air = (s.airlines || []).map(function (a) { return String(a).replace(/ \(..\)$/, ""); }).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(" + "); return { f: s.departure_airport, t: s.arrival_airport, d: s.date, dep: s.departure_time || "", ad: s.arrival_date || s.date, arr: s.arrival_time || "", min: s.duration_minutes || 0, stops: s.stops || 0, via: s.via || "", air: air }; }
  /* precio con fechas exactas: Trabber compara agencias; Kiwi completa (sumando billetes si hay varias paradas) */
  async function trabber(r, f, stop) {
    var l = legs(r.stops, r.out), rt = l.length === 2, p, max = f.direct ? 0 : 2;
    if (rt) p = await call("Trabber", "search_flights", { origin: TRAB_CODE[l[0].f] || l[0].f, destination: TRAB_CODE[l[0].t] || l[0].t, departure_date: l[0].d, return_date: l[1].d, adults: f.pax, language: "es" }, stop);
    else p = await call("Trabber", "search_multi_city_flights", { segments: l.map(function (x) { return { origin: TRAB_CODE[x.f] || x.f, destination: TRAB_CODE[x.t] || x.t, date: x.d }; }), adults: f.pax, language: "es" }, stop);
    return Object.keys(p.best_by_stops || {}).map(function (k) { return p.best_by_stops[k]; }).filter(function (x) { return x && isFinite(Number(x.price)); }).map(function (x) {
      var g = (x.segments || [x.outbound, x["return"]]).filter(Boolean).map(trabLeg), o = (x.offers || [])[0] || {};
      return { src: "Trabber", seller: String(o.website || "Trabber"), total: Number(x.price), pp: Number(x.price) / f.pax, urls: [httpsOnly(o.booking_url)].filter(Boolean), legs: g, sep: 1, bagKnown: false, days: g.length ? diff(g[0].d, g[g.length - 1].ad) + 1 : 0 };
    }).filter(function (q) { return q.legs.length === l.length && q.legs.every(function (x) { return x.stops <= max; }) && q.legs[0].d >= f.d1 && q.legs[0].d <= f.d2 && okTrip(q, f); });
  }
  async function kiwiExact(r, f, stop) {
    var l = legs(r.stops, r.out);
    if (l.length === 2) return (await kiwi(l[0].f, KIWI_CODE[l[0].t] || l[0].t, { departureDate: dmy(l[0].d), returnDate: dmy(l[1].d) }, f, stop)).filter(function (q) { return q.legs.length === 2 && okTrip(q, f); }).slice(0, 2);
    var parts = await Promise.all(l.map(function (x) { return kiwi(KIWI_CODE[x.f] || x.f, KIWI_CODE[x.t] || x.t, { departureDate: dmy(x.d) }, f, stop); })), pick = [];
    for (var i = 0; i < parts.length; i++) {
      var prev = pick[i - 1], c = parts[i].filter(function (q) { return !prev || q.legs[0].d + q.legs[0].dep > prev.legs[0].ad + prev.legs[0].arr; })[0];
      if (!c) return []; pick.push(c);
    }
    var tot = pick.reduce(function (a, q) { return a + q.total; }, 0), L = pick.map(function (q) { return q.legs[0]; });
    return [{ src: "Kiwi.com", seller: "Kiwi.com", total: tot, pp: tot / f.pax, urls: pick.map(function (q) { return q.urls[0]; }).filter(Boolean), legs: L, sep: pick.length, bagKnown: true, bag: pick.every(function (q) { return q.bag; }), cabin: pick.every(function (q) { return q.cabin; }), days: diff(L[0].d, L[L.length - 1].ad) + 1 }].filter(function (q) { return okTrip(q, f); });
  }

  async function slick(r, f, stop) {
    var l = legs(r.stops, r.out), rt = l.length === 2, a = { travelers: f.pax, currency: "EUR", max_results: 3, max_stops: f.direct ? 0 : 2, display: "full" };
    if (l.length > 5) return null;
    if (rt) { a.origin = l[0].f; a.destination = (KIWI_CODE[l[0].t] || l[0].t).replace(/,/g, "_"); a.depart_date = l[0].d; a.return_date = l[1].d; } else a.legs = l.map(function (x) { return { origin: x.f, destination: x.t, depart_date: x.d }; });
    var p = await call("SlickTrip", "search_flights", a, stop); slickOk(p);
    return (p.itineraries || []).filter(function (i) { return i.outbound && i.price && (i.outbound.segments || []).length; }).map(function (i) {
      var o = i.outbound, g = o.segments, z = g[g.length - 1], t = slickEur(i.price.total_usd, i.price.currency || p.currency);
      var L = [{ f: g[0].origin, t: z.destination, d: g[0].departs_at.slice(0, 10), dep: g[0].departs_at.slice(11, 16), ad: z.arrives_at.slice(0, 10), arr: z.arrives_at.slice(11, 16), min: o.duration_minutes, stops: o.stops, via: (o.layovers || []).map(function (x) { return x.airport; }).join(", "), air: (o.airlines || []).join(" + ") }].concat(l.slice(1).map(open));
      return { src: "SlickTrip", seller: "SlickTrip", total: t, pp: t / f.pax, urls: [httpsOnly(i.track_url || p.search_url)].filter(Boolean), legs: L, sep: 1, bagKnown: false, days: diff(L[0].d, L[L.length - 1].d) + 1 };
    }).filter(function (q) { return okTrip(q, f); });
  }
  async function edreams(r, f, stop) {
    var l = legs(r.stops, r.out); if (l.length !== 2) return null;
    var p = await call("eDreams", "search_flights", { origin: TRAB_CODE[l[0].f] || l[0].f, destination: TRAB_CODE[l[0].t] || l[0].t, departure_date: l[0].d, return_date: l[1].d, adults: f.pax, market: "es-ES" }, stop);
    var g = function (x) { return { f: x.departure_airport, t: x.arrival_airport, d: x.departure.slice(0, 10), dep: x.departure.slice(11, 16), ad: x.arrival.slice(0, 10), arr: x.arrival.slice(11, 16), min: Number(x.duration) || 0, stops: Number(x.stops) || 0, via: "", air: x.carrier_name || x.carrier_code || "" }; };
    if (p.currency && p.currency !== "EUR") throw err("cur", "ha respondido en " + p.currency + " en vez de euros");
    return (p.itineraries || []).filter(function (i) { return i.departure_leg && i.return_leg && isFinite(Number(i.price_per_person)); }).map(function (i) {
      var L = [g(i.departure_leg), g(i.return_leg)];
      return { src: "eDreams", seller: "eDreams", total: Number(i.total_booking_price), pp: Number(i.price_per_person), prime: Number(i.prime_price_per_person) || 0, urls: [httpsOnly(i.clickout_url)].filter(Boolean), legs: L, sep: 1, bagKnown: false, days: diff(L[0].d, L[1].ad) + 1 };
    }).filter(function (q) { return okTrip(q, f) && q.legs.every(function (x) { return x.stops <= (f.direct ? 0 : 2); }); }).slice(0, 3);
  }
  var AIR = { RJ: "Royal Jordanian", CX: "Cathay Pacific", TK: "Turkish Airlines", QR: "Qatar Airways", EY: "Etihad", EK: "Emirates", SV: "Saudia", CA: "Air China", MU: "China Eastern", CZ: "China Southern", HU: "Hainan Airlines", "3U": "Sichuan Airlines", IB: "Iberia", UX: "Air Europa", LH: "Lufthansa", LX: "Swiss", OS: "Austrian", AF: "Air France", KL: "KLM", BA: "British Airways", AY: "Finnair", TP: "TAP", AZ: "ITA Airways", ET: "Ethiopian", MS: "EgyptAir", AI: "Air India", AT: "Royal Air Maroc", LA: "LATAM", AV: "Avianca" };
  async function lastminute(r, f, stop) {
    var l = legs(r.stops, r.out); if (l.length !== 2) return null; var max = f.direct ? "0" : "2";
    var p = await call("lastminute.com", "search_flights", { departure: TRAB_CODE[l[0].f] || l[0].f, arrival: TRAB_CODE[l[0].t] || l[0].t, start_date: l[0].d, end_date: l[1].d, adults: f.pax, language: "es", sort: "price", max_results: 5, max_stops: max, return_max_stops: max }, stop);
    if (p.success === false) throw err("lm", String(p.message || p.error || "no ha podido buscar"));
    return (p.flights || []).filter(function (x) { return x.currency === "EUR" && isFinite(Number(x.total_price)) && (x.legs || []).length === 2; }).map(function (x) {
      var L = x.legs.map(function (g) { return { f: g.from, t: g.to, d: g.departure.slice(0, 10), dep: g.departure.slice(11, 16), ad: g.arrival.slice(0, 10), arr: g.arrival.slice(11, 16), min: g.duration_minutes, stops: g.stops, via: "", air: (g.flights || []).map(function (y) { return AIR[y.slice(0, 2)] || y.slice(0, 2); }).filter(function (y, i, a) { return a.indexOf(y) === i; }).join(" + ") }; });
      return { src: "lastminute.com", seller: "lastminute.com", total: Number(x.total_price), pp: Number(x.total_price) / f.pax, urls: [httpsOnly(x.website_link)].filter(Boolean), legs: L, sep: 1, bagKnown: true, bag: x.legs.every(function (g) { return g.checked_bag_included; }), cabin: x.legs.every(function (g) { return g.cabin_bag_included; }), days: diff(L[0].d, L[1].ad) + 1 };
    }).filter(function (q) { return okTrip(q, f); }).slice(0, 3);
  }
  async function skiplagged(r, f, stop) {
    var l = legs(r.stops, r.out); if (l.length !== 2) return null;
    var p = await call("Skiplagged", "sk_flights_search", { origin: l[0].f, destination: l[0].t, departureDate: l[0].d, returnDate: l[1].d, adults: f.pax, currency: "EUR", sort: "price", limit: 12, maxStops: f.direct ? "none" : "many" }, stop);
    var rate = p.pricing && Number(p.pricing.rate); if (rate > .5 && rate < 1.5) usd = rate;
    var g = function (x) { return { f: x.departure.airport, t: x.arrival.airport, d: x.departure.dateTime.slice(0, 10), dep: x.departure.dateTime.slice(11, 16), ad: x.arrival.dateTime.slice(0, 10), arr: x.arrival.dateTime.slice(11, 16), min: hm(x.duration), stops: Number(x.layovers) || 0, via: "", air: x.airlines || "" }; };
    var hid = function (x) { return !!x && (x.attributes || []).indexOf("hidden-city") >= 0; };
    var q = (p.flights || []).filter(function (x) { return x.departure && x.arrival && x.price && isFinite(Number(x.price.amount)) && x.price.currency === "EUR"; }).map(function (x) {
      var L = [g(x), x.returnFlight ? g(x.returnFlight) : open(l[1])], t = Number(x.price.amount);
      return { src: "Skiplagged", seller: "Skiplagged", total: t, pp: t / f.pax, urls: [httpsOnly(x.deepLink)].filter(Boolean), legs: L, sep: x.priceBasis === "separate_tickets" ? 2 : 1, trick: hid(x) || hid(x.returnFlight), trickBack: !hid(x) && hid(x.returnFlight), approx: true, bagKnown: false, days: diff(L[0].d, L[1].ad) + 1 };
    }).filter(function (y) { return okTrip(y, f) && y.legs.every(function (x) { return x.stops <= (f.direct ? 0 : 2); }); });
    return norm(q).slice(0, 2).concat(q.filter(function (x) { return x.trick; }).slice(0, 1));
  }
  /* Trip.com: con fecha exacta su conector falla, así que se piden unos días de margen; da dólares y para 1 viajero */
  async function trip(r, f, stop) {
    var l = legs(r.stops, r.out), n = l.length === 2 ? Math.min(2, Math.floor((30 - diff(l[0].d, l[1].d)) / 2)) : -1; if (n < 0) return null;
    var seg = function (x) { var a = addDays(x.d, -n); return { origin: { name: x.f }, destination: { name: x.t }, departureTimeRange: { startTime: a < today() ? today() : a, endTime: addDays(x.d, n) } }; };
    var p = await call("Trip.com", "search_low_price_flights_v2", { tripType: "roundTrip", locale: "es-ES", rawQuery: "vuelos baratos de " + l[0].f + " a " + l[0].t + ", ida " + l[0].d + ", vuelta " + l[1].d, segments: [seg(l[0]), seg(l[1])], sortStrategy: { sortType: "PRICE", ascending: true } }, stop);
    var x = p.flight || p; if (x.success === false) throw err("trip", "no ha podido hacer la búsqueda");
    return (x.flights || []).filter(function (i) { return (i.journalList || []).length === 2 && isFinite(Number(i.price)) && (i.currency === "USD" || i.currency === "EUR"); }).map(function (i) {
      var L = i.journalList.map(function (j) { var g = j.segments || [], a = g[0] || {}, z = g[g.length - 1] || {}, J = j.journal; return { f: a.departAirport || J.departCity, t: z.arriveAirport || J.arriveCity, d: J.departTime.slice(0, 10), dep: J.departTime.slice(11, 16), ad: J.arriveTime.slice(0, 10), arr: J.arriveTime.slice(11, 16), min: Number(J.duration) || 0, stops: Math.max(0, g.length - 1), via: (J.transferCities || []).join(", "), air: g.map(function (y) { return y.airlineName; }).filter(function (y, k, b) { return y && b.indexOf(y) === k; }).join(" + ") }; });
      var pp = Number(i.price) * (i.currency === "USD" ? usd : 1);
      return { src: "Trip.com", seller: "Trip.com", total: pp * f.pax, pp: pp, urls: [httpsOnly(i.deeplinkUrls && i.deeplinkUrls.onlineUrl)].filter(Boolean), legs: L, sep: 1, approx: i.currency === "USD", one: f.pax > 1, bagKnown: false, days: diff(L[0].d, L[1].ad) + 1 };
    }).filter(function (q) { return okTrip(q, f) && q.legs[0].d >= f.d1 && q.legs[0].d <= f.d2 && q.legs.every(function (y) { return y.stops <= (f.direct ? 0 : 2); }); }).slice(0, 2);
  }
  /* todos los buscadores activos a la vez; cada uno informa por separado y si uno falla valen los demás */
  async function price(r, f, stop, onPart, skip) {
    var ask = { "Trabber": trabber, "Kiwi.com": kiwiExact, "SlickTrip": slick, "lastminute.com": lastminute, "eDreams": edreams, "Skiplagged": skiplagged, "Trip.com": trip }, q = [], rep = {}, z = back(r), bad = 0;
    await Promise.all(SRC.filter(function (n) { return useSrc(f, n) && n !== skip; }).map(function (n) {
      return ask[n](r, f, stop).then(function (x) {
        if (!x) { rep[n] = "No busca rutas con paradas"; return; }
        x.forEach(function (y) { y.near = y.legs[0].d !== r.out || y.legs[y.legs.length - 1].d !== z; });
        if (f.exact) x = x.filter(function (y) { return !y.near; });
        if (!x.length) rep[n] = "Sin vuelos"; q = q.concat(x); if (onPart && x.length) onPart(x);
      }, function (e) { if (e && e.code === "stopped") return; rep[n] = why(e, n).replace(n + ": ", ""); bad++; });
    }));
    return { quotes: q.sort(function (a, b) { return a.pp - b.pp; }), rep: rep, fail: bad && !q.length ? "Ningún buscador ha dado precio. Mira el motivo de cada uno más abajo." : "" };
  }
  /* ---------- rutas con paradas sin IA ---------- */
  var HUBS = ["IST","DOH","AUH","DXB","AMM","CMN","ADD","DEL","BKK","SIN","HKG","LHR","CDG","FRA","FCO","LIS","JFK","MIA","BOG","PTY","PUJ","GRU"];
  /* las que menos desvían del camino */
  function hubs(origins, cities, n) {
    var o = KO[origins[0]], d = KO[cities[0]]; if (!o || !d) return []; var base = dist(o, d);
    return HUBS.filter(function (h) { return cities.indexOf(h) < 0 && origins.indexOf(h) < 0 && dist(o, KO[h]) > 2200 && dist(KO[h], d) > 800; }).map(function (h) { return { iata: h, city: NAME[h], x: Math.max(0, dist(o, KO[h]) + dist(KO[h], d) - base) }; }).sort(function (a, b) { return a.x - b.x; }).filter(function (h) { return h.x < base * .6; }).slice(0, n).map(function (h) { return { iata: h.iata, city: h.city, country: "", txt: "Alarga el viaje unos " + (Math.round(h.x / 100) * 100).toLocaleString("es-ES") + " km" }; });
  }
  function code(t) { var m = /\(([A-Z]{3})\)/.exec(t) || /^\s*([A-Za-z]{3})\s*$/.exec(t), c = m && m[1].toUpperCase(); if (c && KO[c]) return c; var k = function (x) { return x.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }; return Object.keys(NAME).filter(function (i) { return k(NAME[i]) === k(t); })[0] || ""; }
  function combos(f, groups, start) {
    var n = midNights(f), out = [], cust = f.custom.map(code).filter(Boolean), mk = function (l, tag) { var r = fix({ outDate: start, stops: [{ iata: f.origins[0] }].concat(l.map(function (x) { return { iata: x[0], nights: x[1] }; }), [{ iata: f.origins[0] }]), stopoverValue: tag }, f); if (r) { r.src = "combi"; out.push(r); } };
    var main = groups.map(function (g) { return g[0]; }), two = function (a, b) { var k = Math.max(1, Math.round(n * .6)); mk(cust.map(function (c) { return [c, 2]; }).concat([[a, k], [b, Math.max(1, n - k)]])); };
    for (var i = 0; i < main.length && out.length < 3; i++) for (var j = i + 1; j < main.length && out.length < 3; j++) two(main[i], main[j]);
    if (main.length < 2 && groups[0][1]) two(groups[0][0], groups[0][1]);
    if (cust.length) main.slice(0, 2).forEach(function (m) { mk(cust.map(function (c) { return [c, 2]; }).concat([[m, Math.max(1, n - 2 * cust.length)]])); });
    else { var h = f.selHubs.length ? f.selHubs.map(function (x) { return x.iata; }) : hubs(f.origins, main, 2).map(function (x) { return x.iata; }); h.slice(0, 4).forEach(function (x, i) { var m = main[i % main.length]; if (m !== x) mk([[x, 2], [m, Math.max(1, n - 2)]], true); }); }
    return out;
  }

  /* ---------- alertas: base de datos de la app; si no está, este navegador ---------- */
  var dbP = null; function db() { if (!dbP) dbP = use("db"); return dbP; }
  function ls(v) { try { if (v) { localStorage.setItem("ff2:alerts", JSON.stringify(v)); return v; } return JSON.parse(localStorage.getItem("ff2:alerts") || "[]"); } catch (e) { return v || []; } }
  var alerts = {
    load: async function () { var d = await db(); if (!d) return ls(); var s = await d.collection("alertas").get(); return s.docs.map(function (x) { return Object.assign({}, x.data(), { id: x.id }); }).sort(function (a, b) { return String(b.at).localeCompare(String(a.at)); }); },
    add: async function (a) { var d = await db(); if (!d) { var l = ls(); l.push(Object.assign({ id: String(Date.now()) }, a)); ls(l); return; } await d.collection("alertas").add(a); },
    set: async function (id, x) { var d = await db(); if (!d) { ls(ls().map(function (a) { return a.id === id ? Object.assign(a, x) : a; })); return; } await d.doc("alertas/" + id).update(x); },
    del: async function (id) { var d = await db(); if (!d) { ls(ls().filter(function (a) { return a.id !== id; })); return; } await d.doc("alertas/" + id).delete(); }
  };

  /* ---------- clave de la IA: freno contra el gasto por descuido, no seguridad de verdad ---------- */
  var iaOn = false;
  async function derive(pw, salt) { var k = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]), b = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: new TextEncoder().encode(salt), iterations: 200000 }, k, 256); return Array.from(new Uint8Array(b)).map(function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }
  function slow(p) { return Promise.race([p, new Promise(function (_, x) { setTimeout(function () { x(err("timeout", "No se ha podido leer la clave guardada")); }, 15000); })]); }
  async function keyGet() { var d = await slow(db()); if (!d) { try { return JSON.parse(localStorage.getItem("ff2:ia") || "null"); } catch (e) { return null; } } var s = await slow(d.doc("ajustes/ia").get()); if (!s.exists && s.metadata && s.metadata.fromCache) throw err("cache", "Sin conexión con la clave guardada"); return s.exists ? s.data() : null; }
  var ia = {
    on: function () { return iaOn; }, off: function () { iaOn = false; }, has: function () { return keyGet().then(Boolean); },
    create: async function (pw) { if (await keyGet()) throw err("key", "Ya hay una clave guardada"); var salt = Array.from(crypto.getRandomValues(new Uint8Array(12))).join("."), v = { salt: salt, hash: await derive(pw, salt) }, d = await db(); if (d) await d.doc("ajustes/ia").set(v); else localStorage.setItem("ff2:ia", JSON.stringify(v)); iaOn = true; },
    unlock: async function (pw) { var k = await keyGet(); iaOn = !!k && await derive(pw, k.salt) === k.hash; return iaOn; }
  };

  /* ---------- IA: propone rutas e ideas, nunca el precio final ---------- */
  async function ask(prompt) {
    if (!iaOn) throw err("iaoff", "La IA está apagada");
    var s = await use("sample"); if (!s) throw err("noai", "La IA no está disponible en esta vista");
    var r = await s(prompt, { modelTier: "default" }), t = String(r.text || "").replace(/```(json)?/g, ""); t = t.slice(t.indexOf("{"));
    try { return JSON.parse(t.slice(0, t.lastIndexOf("}") + 1)); } catch (e) { var k = t.lastIndexOf("]}"); for (var end = k; end > 0; end = t.lastIndexOf("]}", end - 1)) { try { return JSON.parse(t.slice(0, end + 2) + "]}"); } catch (x) { } } throw err("json", "La IA ha devuelto una respuesta incompleta"); }
  }
  return { AP: AP, DS: DS, KO: KO, NAME: NAME, same: same, addDays: addDays, diff: diff, today: today, nice: nice, eur: eur, dist: dist, mids: mids, extra: extra, legs: legs, path: path, back: back, fix: fix, simple: simple, rid: rid, best: best, days: days, segments: segments, whole: whole, discover: discover, price: price, norm: norm, SRC: SRC, WEB: WEB, midNights: midNights, hubs: hubs, code: code, combos: combos, ia: ia, why: why, night: night, alerts: alerts, ask: ask, okTrip: okTrip };
})();
