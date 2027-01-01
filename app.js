const { useState, useEffect, useRef } = React;
const { AP, DS, KO, NAME, addDays, nice, eur } = FF;
const COLS = ["#6366f1", "#0369a1", "#047857", "#b45309", "#be123c", "#7c3aed", "#0e7490", "#4d7c0f"];
const REGIONS = Object.keys(DS), PAGE = 10, SAVE = "ff2:form";
const allAPs = () => Object.values(AP).flat();
const MOUNT = "M0 100V70L60 30 95 58 140 18 200 66 250 36 310 72 360 48 400 70V100Z", PALM = "M0 100V82Q100 70 200 82T400 80V100ZM70 82Q76 55 70 34Q50 28 40 40Q52 30 70 34Q60 18 44 20Q62 16 71 33Q78 16 96 20Q80 20 72 34Q92 30 100 42Q88 32 73 35Q82 58 76 82Z", DUNE = "M0 100V72Q70 40 140 70Q200 48 260 74Q330 46 400 68V100Z", CITY = "M0 100V66H24V48H44V66H66V34H82V20H86V34H102V66H130V52H152V72H182V40H206V72H240V56H262V28H280V56H306V70H336V46H358V70H400V100Z", TEMPLE = "M0 100V80H90V66H104V54H98L128 40 158 54H152V66H172V80H240V60H234L262 44 290 60H284V80H400V100Z", SAVANNA = "M0 100V78H400V100ZM92 78V52Q60 52 58 42Q100 26 142 42Q140 52 98 52V78ZM300 78V60Q280 60 280 52Q304 42 328 52Q328 60 306 60V78Z";
const SC = { "Sudeste Asiático": ["#0f766e", "#f59e0b", TEMPLE], "Asia Oriental": ["#9f1239", "#fb923c", TEMPLE], "Oriente Medio": ["#92400e", "#fbbf24", DUNE], "Sur de Asia": ["#0e7490", "#f59e0b", TEMPLE], "África Oriental y del Sur": ["#9a3412", "#facc15", SAVANNA], "África Occidental": ["#b45309", "#fcd34d", DUNE], "Caribe": ["#0369a1", "#67e8f9", PALM], "América Central": ["#047857", "#fde047", PALM], "América del Sur": ["#3730a3", "#38bdf8", MOUNT], "América del Norte": ["#1e3a8a", "#a5b4fc", CITY], "Oceanía": ["#075985", "#7dd3fc", PALM], "Europa del Este": ["#4c1d95", "#c4b5fd", CITY] };
function Hero({ region }) {
  const s = SC[region];
  return /* @__PURE__ */ React.createElement("div", { className: "hero" }, /* @__PURE__ */ React.createElement("svg", { viewBox: "0 0 400 100", preserveAspectRatio: "xMidYMax slice", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("defs", null, /* @__PURE__ */ React.createElement("linearGradient", { id: "sky", x1: "0", y1: "0", x2: "1", y2: "1" }, /* @__PURE__ */ React.createElement("stop", { offset: "0", stopColor: s[0] }), /* @__PURE__ */ React.createElement("stop", { offset: "1", stopColor: s[1] }))), /* @__PURE__ */ React.createElement("rect", { width: "400", height: "100", fill: "url(#sky)" }), /* @__PURE__ */ React.createElement("circle", { cx: "326", cy: "32", r: "15", fill: "#fff", opacity: ".75" }), /* @__PURE__ */ React.createElement("path", { d: s[2], fill: "#0f172a", opacity: ".3", transform: "translate(0 -14)" }), /* @__PURE__ */ React.createElement("path", { d: s[2], fill: "#0f172a", opacity: ".5", transform: "translate(-30 0) scale(1.15 1)" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("small", null, "Explorando"), /* @__PURE__ */ React.createElement("b", null, region)));
}
const Tag = ({ c = "#4f46e5", b = "#eff0fe", children }) => /* @__PURE__ */ React.createElement("span", { className: "tag", style: { color: c, background: b, borderColor: c + "33" } }, children);
const Sec = ({ title, children }) => /* @__PURE__ */ React.createElement("section", { className: "sec" }, /* @__PURE__ */ React.createElement("h2", null, title), children);
const Chip = ({ on, children, ...p }) => /* @__PURE__ */ React.createElement("button", { type: "button", className: "chip" + (on ? " on" : ""), "aria-pressed": !!on, ...p }, children);
const Check = ({ v, set, id, children }) => /* @__PURE__ */ React.createElement("label", { className: "chk" }, /* @__PURE__ */ React.createElement("input", { id, type: "checkbox", checked: v, onChange: (e) => set(e.target.checked) }), children);
function RF({ id, label, val, set, min, max, step = 1, suffix = "", show }) {
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "rf", htmlFor: id }, /* @__PURE__ */ React.createElement("span", null, label), /* @__PURE__ */ React.createElement("strong", null, show || val + suffix)), /* @__PURE__ */ React.createElement("input", { id, type: "range", min, max, step, value: val, onChange: (e) => set(Number(e.target.value)) }));
}
function Modal({ title, sub, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const was = document.activeElement, k = (e) => e.key === "Escape" && onClose();
    ref.current.focus();
    addEventListener("keydown", k);
    return () => {
      removeEventListener("keydown", k);
      was && was.focus && was.focus();
    };
  }, []);
  return /* @__PURE__ */ React.createElement("div", { className: "veil", onClick: onClose }, /* @__PURE__ */ React.createElement("div", { className: "modal", role: "dialog", "aria-modal": "true", "aria-label": title, tabIndex: -1, ref, onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "mh" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", null, title), /* @__PURE__ */ React.createElement("p", null, sub)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "x", "aria-label": "Cerrar", onClick: onClose }, "×")), children));
}
function Loading({ step, onStop }) {
  const ph = ["Combinando destinos y paradas", FF.WEB ? "Buscando las fechas más baratas en Kiwi.com" : "Buscando las fechas más baratas en Trabber, Kiwi.com y SlickTrip", "Ordenando tus rutas"];
  return /* @__PURE__ */ React.createElement("div", { className: "veil" }, /* @__PURE__ */ React.createElement("div", { className: "modal load", role: "status" }, /* @__PURE__ */ React.createElement("div", { className: "brand" }, "FlexFlights"), /* @__PURE__ */ React.createElement("h2", null, "Buscando tus rutas..."), /* @__PURE__ */ React.createElement("p", null, "Ten paciencia, nuestros buscadores están trabajando duro para encontrar tus mejores combinaciones ✨"), /* @__PURE__ */ React.createElement("div", { className: "fly" }, /* @__PURE__ */ React.createElement("i", { style: { left: step / 3 * 100 + "%" } }, "✈"), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", { style: { width: step / 3 * 100 + "%" } }))), /* @__PURE__ */ React.createElement("p", { className: "ph" }, ph[Math.min(step, 2)]), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn", onClick: onStop }, "Cancelar")));
}
function MapView({ route, idx, wide }) {
  const ref = useRef(null), inst = useRef(null), ly = useRef(null), [ok, setOk] = useState(false);
  useEffect(() => {
    if (!window.L || inst.current) return;
    const m = L.map(ref.current, { zoomControl: false, attributionControl: false, worldCopyJump: true, minZoom: 1 }).setView([22, 20], 2);
    inst.current = m;
    L.control.zoom({ position: "bottomright" }).addTo(m);
    ly.current = L.layerGroup().addTo(m);
    fetch("world.json").then((r) => r.json()).then((g) => {
      L.geoJSON(g, { interactive: false, style: { color: "#b6c4d3", weight: 0.7, fillColor: "#fbfcfd", fillOpacity: 1 } }).addTo(m).bringToBack();
    }).catch(() => {
    });
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(ref.current);
    setOk(true);
  }, []);
  useEffect(() => {
    const m = inst.current;
    if (!m) return;
    ly.current.clearLayers();
    if (!route) return;
    const col = COLS[idx % COLS.length], st = route.stops.map((s) => KO[s.iata] ? { ...s, p: [KO[s.iata].a, KO[s.iata].o] } : null).filter(Boolean);
    if (st.length < 2) return;
    for (let i = 1; i < st.length; i++) {
      while (st[i].p[1] - st[i - 1].p[1] > 180) st[i].p[1] -= 360;
      while (st[i].p[1] - st[i - 1].p[1] < -180) st[i].p[1] += 360;
    }
    const arc = (a, b, k) => {
      const o = [], n = 32, dx = b[1] - a[1], dy = b[0] - a[0];
      for (let i = 0; i <= n; i++) {
        const t = i / n, h = Math.sin(Math.PI * t) * Math.hypot(dx, dy) * 0.12 * k;
        o.push([a[0] + dy * t + h, a[1] + dx * t]);
      }
      return o;
    };
    let pts = [];
    for (let i = 1; i < st.length; i++) {
      const a = arc(st[i - 1].p, st[i].p, i === st.length - 1 ? -1 : 1);
      pts = pts.concat(a);
      L.polyline(a, { color: col, weight: 3, opacity: 0.85, dashArray: i === st.length - 1 ? "3,7" : "8,5" }).addTo(ly.current);
    }
    st.slice(0, -1).forEach((s, i) => {
      const d = document.createElement("div");
      d.textContent = s.city + (s.nights ? " · " + s.nights + "n" : "");
      d.className = "pin";
      d.style.background = i ? col : "#1e293b";
      L.circleMarker(s.p, { radius: i ? 7 : 9, fillColor: i ? "#fff" : col, color: col, weight: 2.5, fillOpacity: 1 }).addTo(ly.current);
      L.marker(s.p, { icon: L.divIcon({ className: "", html: d, iconAnchor: [-8, -8] }), keyboard: false, interactive: false }).addTo(ly.current);
    });
    m.invalidateSize();
    m.fitBounds(L.latLngBounds(pts), { paddingTopLeft: wide ? [60, 60] : [24, 24], paddingBottomRight: wide ? [150, 90] : [90, 50], maxZoom: 6, animate: false });
  }, [route && FF.rid(route), idx, ok, wide]);
  return /* @__PURE__ */ React.createElement("div", { ref, className: "map", "aria-label": "Mapa de la ruta" });
}
const Links = ({ l }) => /* @__PURE__ */ React.createElement("div", { className: "links" }, l.map((k) => /* @__PURE__ */ React.createElement("a", { key: k.n, href: k.u, target: "_blank", rel: "noopener", onClick: (e) => e.stopPropagation(), style: { background: k.c } }, k.n, " ↗")));
const Seg = ({ s }) => /* @__PURE__ */ React.createElement("div", { className: "seg" + (s.alt ? " alt" : "") }, /* @__PURE__ */ React.createElement("div", { className: "sh" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, s.label), /* @__PURE__ */ React.createElement("small", null, nice(s.d), s.rt ? " → " + nice(s.r) : "")), s.alt ? /* @__PURE__ */ React.createElement("em", null, "Alternativa") : s.rt ? /* @__PURE__ */ React.createElement("em", null, "Ida y vuelta") : s.back ? /* @__PURE__ */ React.createElement("em", null, "Vuelta") : null), /* @__PURE__ */ React.createElement(Links, { l: s.links }));
function Quote({ q, pax }) {
  const sub = [q.src !== q.seller && "Visto en " + q.src, q.sep > 1 ? q.sep + " billetes sueltos" : "un solo pago", pax > 1 && eur(q.total) + " los " + pax].filter(Boolean).join(" · ");
  const extra = [q.bagKnown && (q.bag ? "Maleta facturada incluida." : "Sin maleta facturada."), q.near && "Fechas algo distintas de las de la ruta.", q.cached && "Precio encontrado hace " + q.cached + " h, sin comprobar en vivo.", q.approx && "Precio convertido de dólares: puede variar unos euros.", q.one && "Trip.com da el precio de 1 viajero; para " + pax + " puede subir.", q.prime > 0 && q.prime < q.pp && "Con suscripción Prime: " + eur(q.prime) + "."].filter(Boolean).join(" ");
  return /* @__PURE__ */ React.createElement("div", { className: "quote" + (q.trick ? " trick" : "") }, /* @__PURE__ */ React.createElement("div", { className: "sh" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, q.seller), /* @__PURE__ */ React.createElement("small", null, sub)), /* @__PURE__ */ React.createElement("strong", null, q.approx ? "≈ " : "", eur(q.pp))), q.legs.map((l, i) => /* @__PURE__ */ React.createElement("p", { key: i }, /* @__PURE__ */ React.createElement("b", null, l.f, " → ", l.t), " ", nice(l.d), l.open ? " · horario en la web" : /* @__PURE__ */ React.createElement(React.Fragment, null, ", ", l.dep, " - ", l.arr, l.ad > l.d ? " (+" + FF.diff(l.d, l.ad) + ")" : "", " · ", l.stops ? l.stops + (l.stops > 1 ? " escalas" : " escala") + (l.via ? " (" + l.via + ")" : "") : "directo", " · ", l.air, FF.night(l.dep, l.min) ? " · nocturno" : ""))), extra && /* @__PURE__ */ React.createElement("p", null, extra), q.trick && /* @__PURE__ */ React.createElement("p", { className: "warn" }, /* @__PURE__ */ React.createElement("b", null, "WARNING: billete con truco."), " El billete sigue hasta otra ciudad y tú te bajas en la escala, sin volar el último tramo. ", q.trickBack ? "" : "Si te saltas un tramo, la aerolínea puede anular los siguientes de ese mismo billete, también la vuelta. ", "Sin maleta facturada: iría al destino final del billete. Si cambian la ruta, puede que no pases por tu ciudad. Puede incumplir las condiciones de la aerolínea."), /* @__PURE__ */ React.createElement("div", { className: "links" }, q.urls.map((u, i) => /* @__PURE__ */ React.createElement("a", { key: i, className: "buy", href: u, target: "_blank", rel: "noopener", onClick: (e) => e.stopPropagation() }, q.urls.length > 1 ? "Billete " + (i + 1) : "Ver oferta", " ↗"))));
}
function Quotes({ l, rep, pax, wait, srcs }) {
  const top = [], seen = {};
  FF.norm(l).forEach((x) => {
    if (!seen[x.src + x.sep]) {
      seen[x.src + x.sep] = 1;
      top.push(x);
    }
  });
  const rest = FF.norm(l).filter((x) => !top.includes(x)), more = top.slice(3).concat(rest).sort((a, b) => a.pp - b.pp).slice(0, 8), tr = l.filter((x) => x.trick).slice(0, 2);
  return /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "cmp" }, (srcs || FF.SRC).map((n) => {
    const b = top.find((x) => x.src === n), m = rep && rep[n];
    return /* @__PURE__ */ React.createElement("div", { key: n }, /* @__PURE__ */ React.createElement("b", null, n), b ? /* @__PURE__ */ React.createElement("strong", null, b.approx ? "≈ " : "", eur(b.pp)) : /* @__PURE__ */ React.createElement("span", null, m || (wait ? "buscando..." : "Sin consultar")));
  })), top.slice(0, 3).map((x, i) => /* @__PURE__ */ React.createElement(Quote, { key: i, q: x, pax })), more.length > 0 && /* @__PURE__ */ React.createElement("details", null, /* @__PURE__ */ React.createElement("summary", null, "Ver ", more.length, " ", more.length > 1 ? "ofertas" : "oferta", " más"), more.map((x, i) => /* @__PURE__ */ React.createElement(Quote, { key: i, q: x, pax }))), tr.length > 0 && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", null, "Billetes con truco (Skiplagged)"), tr.map((x, i) => /* @__PURE__ */ React.createElement(Quote, { key: i, q: x, pax }))));
}
function IaModal({ onClose, onDone }) {
  const [has, setHas] = useState(null), [a, setA] = useState(""), [b, setB] = useState(""), [m, setM] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => {
    FF.ia.has().then(setHas, (e) => setM(e.message || "No se ha podido leer la clave guardada."));
  }, []);
  const go = async (e) => {
    e.preventDefault();
    if (a.length < 4) return setM("Usa al menos 4 caracteres.");
    if (!has && a !== b) return setM("Las dos claves no coinciden.");
    setBusy(true);
    setM("");
    try {
      if (has ? await FF.ia.unlock(a) : (await FF.ia.create(a), true)) return onDone();
      setM("Esa clave no es correcta.");
    } catch (x) {
      setM("No se ha podido activar: " + (x.message || "inténtalo otra vez") + ".");
    }
    setBusy(false);
  };
  return /* @__PURE__ */ React.createElement(Modal, { title: "Activar la IA de Claude", sub: "Gasta de tu límite de uso", onClose }, /* @__PURE__ */ React.createElement("p", { className: "note" }, "Con la IA apagada la app funciona entera con los buscadores. Encendida, Claude propone rutas, hubs y paradas en cada búsqueda. Se apaga sola al cerrar o recargar la app."), has === null ? /* @__PURE__ */ React.createElement("p", { className: m ? "warn" : "note" }, m || "Cargando...") : /* @__PURE__ */ React.createElement("form", { onSubmit: go }, /* @__PURE__ */ React.createElement("label", { className: "lb", htmlFor: "iaA" }, has ? "Tu clave" : "Crea una clave"), /* @__PURE__ */ React.createElement("input", { id: "iaA", type: "password", autoComplete: "off", value: a, onChange: (e) => setA(e.target.value) }), !has && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("label", { className: "lb", htmlFor: "iaB" }, "Repite la clave"), /* @__PURE__ */ React.createElement("input", { id: "iaB", type: "password", autoComplete: "off", value: b, onChange: (e) => setB(e.target.value) }), /* @__PURE__ */ React.createElement("p", { className: "note" }, "Usa una sencilla que no tengas en otro sitio: solo evita gastos por descuido.")), m && /* @__PURE__ */ React.createElement("p", { className: "warn" }, m), /* @__PURE__ */ React.createElement("button", { type: "submit", className: "go", disabled: busy }, busy ? "Comprobando..." : has ? "Encender la IA" : "Guardar y encender la IA")));
}
function ExploreModal({ route, f, onClose, onUse }) {
  const mid = FF.mids(route), z = FF.back(route);
  const [out, setOut] = useState(route.out), [n, setN] = useState(mid.map((s) => s.nights)), [res, setRes] = useState({});
  const t = FF.today(), vars = [[-7, "Salida -7 días"], [-3, "Antes, -3 días"], [0, "Fechas originales"], [3, "Después, +3 días"]].map(([d, l]) => ({ l, d: addDays(route.out, d) })).filter((v) => v.d >= t);
  const mk = (o) => {
    let k = 0;
    return { ...route, out: o, quotes: [], stops: route.stops.map((s, i) => i && i < route.stops.length - 1 ? { ...s, nights: n[k++] } : s) };
  };
  const r = mk(out), key = FF.rid(r), got = res[key], tot = n.reduce((a, b) => a + b, 0) + 1, wf = { ...f, d1: "0000", d2: "9999", minD: 1, maxD: 120, flexRet: false, exact: true };
  const check = async (o) => {
    const x = mk(o), k = FF.rid(x);
    setRes((p) => ({ ...p, [k]: { wait: true } }));
    const q = await priceRoute(x, wf);
    setRes((p) => ({ ...p, [k]: q }));
  };
  const label = (k) => {
    const x = res[k];
    return !x ? "Sin consultar" : x.wait ? "Consultando..." : FF.norm(x.quotes).length ? eur(Math.min(...FF.norm(x.quotes).map((q) => q.pp))) + " por persona" : "Sin precio";
  };
  return /* @__PURE__ */ React.createElement(Modal, { title: "Explorar variaciones", sub: FF.path(route), onClose }, /* @__PURE__ */ React.createElement("div", { className: "box" }, /* @__PURE__ */ React.createElement("h3", null, "Variaciones de fecha: elige la más económica"), /* @__PURE__ */ React.createElement("div", { className: "g2" }, vars.map((v) => {
    const on = out === v.d;
    return /* @__PURE__ */ React.createElement("button", { type: "button", key: v.l, className: "var" + (on ? " on" : ""), onClick: () => setOut(v.d) }, /* @__PURE__ */ React.createElement("b", null, v.l), /* @__PURE__ */ React.createElement("span", null, nice(v.d), " → ", nice(FF.back(mk(v.d)))), /* @__PURE__ */ React.createElement("small", null, label(FF.rid(mk(v.d)))));
  })), /* @__PURE__ */ React.createElement("label", { className: "lb", htmlFor: "xOut" }, "O ajusta la salida"), /* @__PURE__ */ React.createElement("input", { id: "xOut", type: "date", min: t, value: out, onChange: (e) => e.target.value && setOut(e.target.value) }), /* @__PURE__ */ React.createElement("div", { className: "links" }, [-3, -1, 1, 3].map((k) => /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn sm", key: k, onClick: () => {
    const d = addDays(out, k);
    d >= t && setOut(d);
  } }, k > 0 ? "+" + k : k, " d")))), /* @__PURE__ */ React.createElement("div", { className: "box" }, /* @__PURE__ */ React.createElement("h3", null, "Tiempo en cada ciudad: ", tot, " días en total"), mid.map((s, i) => /* @__PURE__ */ React.createElement(RF, { key: s.iata + i, id: "xn" + i, label: s.city + " (" + s.iata + ")", val: n[i], set: (v) => setN((p) => p.map((a, j) => j === i ? v : a)), min: 1, max: 30, suffix: n[i] === 1 ? " noche" : " noches" })), (tot < f.minD || tot > f.maxD) && /* @__PURE__ */ React.createElement("p", { className: "warn" }, "Queda fuera de tus ", f.minD, "-", f.maxD, " días.")), /* @__PURE__ */ React.createElement("button", { type: "button", className: "go", disabled: got && got.wait, onClick: () => check(out) }, got && got.wait ? "Consultando, puede tardar un minuto..." : "Ver el precio real de estas fechas"), got && !got.wait && (got.quotes.length ? /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Quotes, { l: got.quotes, rep: got.rep, pax: f.pax, srcs: f.srcs }), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn wide", onClick: () => onUse({ ...r, quotes: got.quotes, rep: got.rep, state: "done" }) }, "Usar estas fechas en la ruta")) : /* @__PURE__ */ React.createElement("p", { className: "warn" }, got.fail || "No hay vuelos a la venta con esas fechas y un máximo de 2 escalas.")), /* @__PURE__ */ React.createElement("h3", { style: { marginTop: 16 } }, "Compara tú mismo"), FF.segments(r, f.pax).map((s, i) => /* @__PURE__ */ React.createElement(Seg, { key: i, s })));
}
function AlertModal({ route, f, onClose, onSaved }) {
  const b = FF.best(route), [max, setMax] = useState(Math.max(100, Math.round((b ? b.pp : f.bud) / 10) * 10)), [st, setSt] = useState("");
  const save = async () => {
    setSt("save");
    try {
      await FF.alerts.add({ path: FF.path(route), stops: route.stops.map((s) => ({ city: s.city, iata: s.iata, nights: s.nights })), out: route.out, pax: f.pax, direct: !!f.direct, max, last: b ? Math.round(b.pp) : null, seen: b ? FF.today() : "", at: (/* @__PURE__ */ new Date()).toISOString() });
      setSt("ok");
      setTimeout(onSaved, 900);
    } catch (e) {
      setSt("err");
    }
  };
  return /* @__PURE__ */ React.createElement(Modal, { title: "Crear alerta de precio", sub: FF.path(route) + (b ? " · " + eur(b.pp) : ""), onClose }, /* @__PURE__ */ React.createElement(RF, { id: "aMax", label: "Avisar si baja de", val: max, set: setMax, min: 100, max: 3e3, step: 10, suffix: " €" }), /* @__PURE__ */ React.createElement("p", { className: "note" }, 'Guarda la ruta con sus fechas. La app no puede enviar correos ni buscar con la página cerrada: entra en "Alertas" y pulsa "Comprobar ahora" para ver si ha bajado.'), st === "err" && /* @__PURE__ */ React.createElement("p", { className: "warn" }, "No se ha podido guardar. Inténtalo otra vez."), /* @__PURE__ */ React.createElement("div", { className: "g2" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn", onClick: onClose }, "Cancelar"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "go", disabled: st === "save" || st === "ok", onClick: save }, st === "ok" ? "Guardada ✓" : st === "save" ? "Guardando..." : "Guardar alerta")));
}
function AlertsPanel({ onClose, onCount }) {
  const [l, setL] = useState(null), [busy, setBusy] = useState({});
  useEffect(() => {
    FF.alerts.load().then((a) => {
      setL(a);
      onCount(a.length);
    }, () => setL([]));
  }, []);
  const del = async (a) => {
    await FF.alerts.del(a.id);
    setL((p) => {
      const x = p.filter((y) => y.id !== a.id);
      onCount(x.length);
      return x;
    });
  };
  const check = async (a) => {
    setBusy((p) => ({ ...p, [a.id]: "wait" }));
    const q = await priceRoute({ stops: a.stops, out: a.out, quotes: [] }, { pax: a.pax || 1, direct: a.direct, d1: "0000", d2: "9999", minD: 1, maxD: 120, exact: true });
    q.quotes = FF.norm(q.quotes);
    if (!q.quotes.length) return setBusy((p) => ({ ...p, [a.id]: q.fail || "Sin vuelos ahora mismo" }));
    const b = q.quotes.slice().sort((x2, y) => x2.pp - y.pp)[0], x = { prev: a.last || null, last: Math.round(b.pp), seen: FF.today(), url: b.urls[0] || "", seller: b.seller };
    try {
      await FF.alerts.set(a.id, x);
    } catch (e) {
    }
    setL((p) => p.map((y) => y.id === a.id ? { ...y, ...x } : y));
    setBusy((p) => ({ ...p, [a.id]: "" }));
  };
  return /* @__PURE__ */ React.createElement(Modal, { title: "Mis alertas", sub: "Rutas guardadas con sus fechas", onClose }, !l ? /* @__PURE__ */ React.createElement("p", { className: "note" }, "Cargando...") : !l.length ? /* @__PURE__ */ React.createElement("div", { className: "empty" }, /* @__PURE__ */ React.createElement("b", null, "Sin alertas todavía"), /* @__PURE__ */ React.createElement("p", null, 'Abre una ruta y pulsa "Crear alerta".')) : l.map((a) => {
    const past = a.out < FF.today(), w = busy[a.id];
    return /* @__PURE__ */ React.createElement("div", { className: "quote", key: a.id }, /* @__PURE__ */ React.createElement("div", { className: "sh" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("b", null, a.path), /* @__PURE__ */ React.createElement("small", null, "Sale ", nice(a.out), " · ", a.pax || 1, " pers. · avisar por debajo de ", eur(a.max))), /* @__PURE__ */ React.createElement("button", { type: "button", className: "x", "aria-label": "Quitar alerta", onClick: () => del(a) }, "×")), a.last != null && /* @__PURE__ */ React.createElement("p", null, /* @__PURE__ */ React.createElement(Tag, { c: a.last < a.max ? "#047857" : "#475569", b: a.last < a.max ? "#ecfdf5" : "#f8fafc" }, eur(a.last), a.last < a.max ? ": ha bajado de tu límite" : ""), " ", a.seller || "", " visto el ", nice(a.seen), a.prev && a.prev !== a.last ? " (antes " + eur(a.prev) + ")" : ""), w && w !== "wait" && /* @__PURE__ */ React.createElement("p", { className: "warn" }, w), /* @__PURE__ */ React.createElement("div", { className: "links" }, past ? /* @__PURE__ */ React.createElement("span", { className: "note" }, "La fecha ya ha pasado") : /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn sm", disabled: w === "wait", onClick: () => check(a) }, w === "wait" ? "Comprobando..." : "Comprobar ahora"), /^https:\/\//.test(a.url || "") && /* @__PURE__ */ React.createElement("a", { className: "buy", href: a.url, target: "_blank", rel: "noopener" }, "Ver oferta ↗")));
  }));
}
const priceRoute = FF.price;
const DEF = { om: 1, oC: "España", sa: ["MAD"], incNear: false, region: "Asia Oriental", sd: ["China", "Hong Kong"], d1: "2027-06-24", d2: "2027-07-15", flexRet: false, r1: "", r2: "", minD: 19, maxD: 24, minS: 0, maxS: 2, direct: false, bud: 550, pax: 1, ckL: false, ckJ: false, stopMode: "manual", wantStop: false, selHubs: [], custom: [], srcs: FF.SRC };
function App({ boot }) {
  const [v, setV] = useState(() => {
    let s = boot && boot.v;
    if (!s) try {
      s = JSON.parse(localStorage.getItem(SAVE) || "null");
    } catch (e) {
    }
    s = { ...DEF, ...s || {} };
    if (!DS[s.region]) s.region = DEF.region;
    if (!AP[s.oC]) s.oC = DEF.oC;
    s.srcs = (s.srcs || []).filter((n) => FF.SRC.includes(n));
    if (!s.srcs.length || s.sv !== 2) {
      s.srcs = FF.SRC;
      s.sv = 2;
    }
    s.sd = s.sd.filter((d) => DS[s.region][d]);
    const t = FF.today();
    if (s.d1 < t) s.d1 = addDays(t, 30);
    if (s.d2 < s.d1) s.d2 = addDays(s.d1, 21);
    return s;
  });
  const set = (k) => (x) => setV((p) => ({ ...p, [k]: typeof x === "function" ? x(p[k]) : x })), up = (o) => setV((p) => ({ ...p, ...o }));
  const [openC, setOpenC] = useState("España"), [hubs, setHubs] = useState(boot && boot.hubs || null), [sugg, setSugg] = useState(boot && boot.sugg || null), [ai, setAi] = useState(""), [cin, setCin] = useState("");
  const [step, setStep] = useState(-1), [msg, setMsg] = useState(""), [routes, setRoutes] = useState(boot && boot.routes || null), [sel, setSel] = useState(boot && boot.sel || null), [info, setInfo] = useState(boot && boot.info || null), [q, setQ] = useState(boot && boot.q || null);
  const [sort, setSort] = useState("price"), [fs, setFs] = useState(null), [page, setPage] = useState(0), [aR, setAR] = useState(null), [xR, setXR] = useState(null), [showA, setShowA] = useState(false), [nA, setNA] = useState(0), [find, setFind] = useState(""), [pricing, setPricing] = useState(0), [wide, setWide] = useState(innerWidth > 900);
  const [iaOn, setIaOn] = useState(false), [showIa, setShowIa] = useState(false), [test, setTest] = useState(null);
  const run = useRef(0), side = useRef(null);
  useEffect(() => {
    const f = () => setWide(innerWidth > 900);
    addEventListener("resize", f);
    FF.alerts.load().then((a) => setNA(a.length), () => {
    });
    return () => removeEventListener("resize", f);
  }, []);
  useEffect(() => {
    try {
      localStorage.setItem(SAVE, JSON.stringify(v));
    } catch (e) {
    }
  }, [v]);
  useEffect(() => {
    const h = window.claude && window.claude.hot;
    if (h && h.snapshot) h.snapshot(() => JSON.parse(JSON.stringify({ v, hubs, sugg, routes: routes && routes.map((r) => ({ ...r, state: r.state === "wait" ? "off" : r.state })), sel, info, q })));
  });
  const near = v.incNear ? allAPs().filter((a) => !v.sa.includes(a.i) && v.sa.some((i) => {
    const b = allAPs().find((x) => x.i === i);
    return b && FF.dist(b, a) <= 500;
  })) : [];
  const origins = v.om === 0 ? AP[v.oC].map((a) => a.i) : v.sa.concat(near.map((a) => a.i)), oNames = v.om === 0 ? "cualquier aeropuerto de " + v.oC : origins.map((i) => NAME[i]).join(", ");
  const tog = (k) => (x) => set(k)((p) => p.includes(x) ? p.filter((y) => y !== x) : [...p, x]);
  const togHub = (h) => set("selHubs")((p) => p.some((x) => x.iata === h.iata) ? p.filter((x) => x.iata !== h.iata) : [...p, h]);
  const addC = () => {
    const t = cin.trim();
    if (t && !v.custom.includes(t)) set("custom")((p) => [...p, t]);
    setCin("");
  };
  const clean = (l, k) => (Array.isArray(l) ? l : []).filter((h) => h && /^[A-Z]{3}$/.test(h.iata)).slice(0, 8).map((h) => ({ iata: h.iata, city: String(h.city || h.iata).slice(0, 30), country: String(h.country || "").slice(0, 30), txt: String(h[k] || "").slice(0, 90) }));
  const cityGroups = () => v.sd.map((d) => DS[v.region][d].map((x) => x[0]));
  const tryAll = async () => {
    const cs = cityGroups().flat();
    if (!origins.length || !cs.length || !v.d1) return setMsg("Elige origen, destino y fechas para probar los buscadores.");
    setMsg("");
    const o = origins[0], r = FF.simple(o, cs[0], v.d1, FF.midNights(v) + 1, "test"), w = { ...v, origins: [o], d1: "0000", d2: "9999", minD: 1, maxD: 120, flexRet: false }, name = NAME[o] + " - " + NAME[cs[0]] + ", " + nice(v.d1);
    setTest({ name, l: [], wait: true });
    const q2 = await FF.price(r, w, null, (x) => setTest((p) => p && { ...p, l: p.l.concat(x).sort((a, b) => a.pp - b.pp) }));
    setTest({ name, l: q2.quotes, rep: q2.rep, wait: false });
  };
  const ideas = async (kind) => {
    if (!FF.ia.on()) {
      const c = cityGroups().map((g) => g[0]), h = origins.length && c.length ? FF.hubs(origins, c, kind === "hubs" ? 6 : 8) : [];
      if (!h.length) return setMsg("Elige origen y destino para ver ciudades de paso.");
      setMsg("");
      return kind === "hubs" ? setHubs(h) : setSugg(h);
    }
    setAi(kind);
    setMsg("");
    const base = "Viajero desde " + oNames + " hacia " + v.region + ", destinos: " + (v.sd.join(", ") || "varios") + ". ";
    try {
      if (kind === "hubs") setHubs(clean((await FF.ask(base + 'Dame los 6 mejores aeropuertos de conexión intermedios, fuera de la región, que suelan abaratar el viaje. Textos en español, máximo 10 palabras. SOLO JSON: {"hubs":[{"city":"Doha","iata":"DOH","country":"Qatar","reason":"Base de Qatar Airways"}]}')).hubs, "reason"));
      else setSugg(clean((await FF.ask(base + 'Sugiere 8 ciudades que pillen de camino y merezcan una parada de 1 a 3 días. Textos en español, máximo 10 palabras. SOLO JSON: {"suggestions":[{"city":"Estambul","iata":"IST","country":"Turquía","why":"A medio camino"}]}')).suggestions, "why"));
    } catch (e) {
      setMsg("No se pudieron cargar las sugerencias: " + FF.why(e, "La IA"));
    }
    setAi("");
  };
  const search = async () => {
    const t = FF.today(), bad = !origins.length ? "Elige al menos un aeropuerto de salida." : !v.srcs.length ? "Activa al menos un buscador." : !v.sd.length ? "Selecciona al menos un destino." : !v.d1 || !v.d2 ? "Indica las fechas de salida." : v.d1 < t ? "La fecha de salida ya ha pasado." : v.d2 < v.d1 ? "La segunda fecha de salida es anterior a la primera." : v.maxD < v.minD ? "Los días máximos son menos que los mínimos." : v.maxS < v.minS ? "Las paradas máximas son menos que las mínimas." : v.flexRet && (!v.r1 || !v.r2) ? "Indica las fechas de vuelta o quita el rango." : v.flexRet && v.r2 < v.r1 ? "El rango de vuelta está al revés." : "";
    if (bad) return setMsg(bad);
    const id = ++run.current, live = () => run.current === id, f = { ...v, origins }, cities = [...new Set(v.sd.flatMap((d) => DS[v.region][d].map((x) => x[0])))];
    setMsg("");
    setStep(0);
    const stopTxt = v.stopMode === "always" ? "Propón noche o estancia en todas las conexiones largas. " : v.stopMode === "long" ? "Propón una parada de 1 a 3 días cuando el vuelo pase de 8 horas. " : v.wantStop ? "Al menos 2 rutas con una parada de 1 a 3 días. " : "";
    const prompt = "Eres experto en rutas aéreas baratas. Propón 6 rutas variadas de ida y vuelta. SOLO JSON, sin explicaciones. Textos en español, máximo 12 palabras.\nOrígenes posibles (usa solo estos códigos): " + origins.join(", ") + ".\nDestinos: " + v.sd.join(", ") + " (" + v.region + "). Aeropuertos: " + cities.join(", ") + ".\noutDate entre " + v.d1 + " y " + v.d2 + ". " + (v.flexRet ? "Vuelta entre " + v.r1 + " y " + v.r2 + ". " : "") + "La suma de noches debe estar entre " + Math.max(1, v.minD - 1) + " y " + Math.max(1, v.maxD - 1) + ".\nParadas además del destino principal: entre " + v.minS + " y " + v.maxS + ". Cada parada es una ciudad donde se duerme, con sus noches. " + stopTxt + (v.selHubs.length ? "Ciudades de paso preferidas: " + v.selHubs.map((h) => h.city + " (" + h.iata + ")").join(", ") + ". " : "") + (v.custom.length ? "Paradas obligatorias en todas las rutas: " + v.custom.join(", ") + ". " : "") + (v.ckJ ? "Ordena las paradas para reducir el jet lag. " : "") + "Presupuesto: " + v.bud + ' EUR por persona.\njetlagScore: bajo, medio o alto. priceNum es tu estimación en euros.\n{"summary":"frase","routes":[{"outDate":"' + v.d1 + '","priceNum":700,"jetlagScore":"medio","stopoverValue":true,"stopoverNote":"por qué parar","tags":["Económica"],"rationale":"frase","stops":[{"city":"Madrid","iata":"MAD","nights":0},{"city":"Estambul","iata":"IST","nights":2},{"city":"Pekín","iata":"PEK","nights":18},{"city":"Madrid","iata":"MAD","nights":0}]}]}';
    const notes = [], stop = () => !live();
    const pa = !FF.ia.on() ? Promise.resolve({}).then((x) => {
      setStep((s) => s + 1);
      return x;
    }) : FF.ask(prompt).then((x) => {
      live() && setStep((s) => s + 1);
      return x;
    }, (e) => {
      notes.push("La IA no ha propuesto rutas (" + FF.why(e, "Claude") + ").");
      live() && setStep((s) => s + 1);
      return {};
    });
    const pk = v.minS > 0 || v.custom.length ? Promise.resolve([]).then((x) => {
      setStep((s) => s + 1);
      return x;
    }) : FF.discover(cities, f, stop).then((x) => {
      live() && setStep((s) => s + 1);
      return x;
    });
    const [a, k] = await Promise.all([pa, pk]);
    if (!live()) return;
    const ke = {};
    k.forEach((x) => x.e.forEach((y) => {
      ke[y.src] = FF.why(y.e, y.src);
    }));
    Object.values(ke).forEach((x) => notes.push(x));
    const list = [], seen = {}, add = (r) => {
      if (!r) return;
      const n = FF.extra(r);
      if (n < v.minS || n > v.maxS) return;
      const i = FF.rid(r);
      if (seen[i]) return;
      seen[i] = 1;
      list.push(r);
    };
    k.flatMap((x) => {
      const d = {};
      return x.q.filter((y) => {
        const o = y.legs[0].d;
        if (d[o] || Object.keys(d).length > 1) return false;
        d[o] = 1;
        return true;
      }).map((y) => ({ c: x.c, y }));
    }).sort((p, s) => p.y.pp - s.y.pp).slice(0, 8).forEach(({ c, y }) => {
      const l = y.legs, o = FF.same(l[0].f), r = FF.simple(NAME[o] ? o : origins[0], c, l[0].d, FF.diff(l[0].d, l[1].d) + 1, "fechas");
      r.quotes = [y];
      r.why = "De las fechas más baratas de tu ventana para esta ciudad, vistas en " + y.src + ".";
      add(r);
    });
    (Array.isArray(a.routes) ? a.routes : []).forEach((r) => {
      let x = null;
      try {
        x = FF.fix(r, f);
      } catch (e) {
      }
      add(x);
    });
    if (!FF.ia.on() && v.maxS > 0) {
      const price1 = {};
      k.forEach((x) => {
        if (x.q[0]) price1[x.c] = x.q[0].pp;
      });
      const g = cityGroups().map((l) => l.slice().sort((a2, b) => (price1[a2] || 9e9) - (price1[b] || 9e9))), lost = v.custom.filter((c) => !FF.code(c));
      if (lost.length) notes.push("No reconozco " + lost.join(", ") + ". Escribe el código del aeropuerto (por ejemplo, IST) o usa la IA en la versión de Claude.");
      FF.combos(f, g, list[0] ? list[0].out : addDays(v.d1, Math.floor(FF.diff(v.d1, v.d2) / 2))).forEach(add);
    }
    setStep(-1);
    if (!list.length) return setMsg((notes.join(" ") || "No hay rutas con esas condiciones.") + " Prueba a ampliar las fechas, los días o las paradas.");
    setInfo({ sum: String(a.summary || "").slice(0, 200), notes, at: Date.now() });
    setQ(f);
    setRoutes(list);
    setSort("price");
    setFs(null);
    setPage(0);
    const first = list.reduce((m, r) => {
      const b = FF.best(r), c = m && FF.best(m);
      return b && (!c || b.pp < c.pp) ? r : m;
    }, null) || list[0];
    setSel(FF.rid(first));
    side.current && side.current.scrollTo(0, 0);
    priceAll(list, f, id);
  };
  const priceAll = async (list, f, id) => {
    const live = () => run.current === id, all = list.slice().sort((a, b) => (FF.best(a) || { pp: 9e9 }).pp - (FF.best(b) || { pp: 9e9 }).pp);
    let n = 0;
    const o = list.length === 1 ? all : all.filter((r) => r.src !== "fechas" || n++ < 5), later = all.filter((r) => !o.includes(r)).map(FF.rid);
    if (later.length) setRoutes((p) => p && p.map((r) => later.includes(FF.rid(r)) ? { ...r, state: "part" } : r));
    let left = o.length;
    setPricing(left);
    await Promise.all(o.map((r) => {
      const k = FF.rid(r), merge = (x, s) => live() && setRoutes((p) => p && p.map((y) => FF.rid(y) === k ? { ...y, quotes: uniq(y.quotes.concat(x)), ...s } : y));
      return priceRoute(r, f, () => !live(), (x) => merge(x, {})).then((x) => {
        merge(x.quotes, { state: "done", fail: x.fail || "", rep: x.rep });
        live() && setPricing(--left);
      });
    }));
  };
  const uniq = (l) => {
    const s = {}, hot2 = l.some((x) => x.src === "Trabber" && !x.cached);
    return l.filter((x) => !(hot2 && x.cached)).sort((a, b) => a.pp - b.pp).filter((x) => {
      const k = x.src + x.seller + Math.round(x.total) + x.legs.map((y) => y.d + y.dep).join();
      return s[k] ? false : s[k] = 1;
    });
  };
  const stopPricing = () => {
    run.current++;
    setPricing(0);
    setRoutes((p) => p.map((r) => r.state === "wait" ? { ...r, state: "off" } : r));
  };
  const retry = (r) => {
    const id = run.current;
    setRoutes((p) => p.map((y) => FF.rid(y) === FF.rid(r) ? { ...y, state: "wait", fail: "" } : y));
    priceAll([r], q, id);
  };
  const reset = () => {
    run.current++;
    setPricing(0);
    setRoutes(null);
    setSel(null);
  };
  const nrm = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(), hits = nrm(find.trim()).length < 2 ? [] : [].concat(REGIONS.filter((r) => nrm(r).includes(nrm(find.trim()))).map((r) => ({ t: r, s: "Región", go: () => up({ region: r, sd: [], selHubs: [] }) })), REGIONS.flatMap((r) => Object.keys(DS[r]).filter((c) => nrm(c + " " + DS[r][c].map((x) => x[0] + " " + x[1]).join(" ")).includes(nrm(find.trim()))).map((c) => ({ t: c, s: "Destino, " + r, go: () => setV((p) => ({ ...p, region: r, sd: p.region === r ? [.../* @__PURE__ */ new Set([...p.sd, c])] : [c], selHubs: p.region === r ? p.selHubs : [] })) }))), allAPs().filter((a) => nrm(a.l + " " + a.i).includes(nrm(find.trim()))).map((a) => ({ t: a.l + " (" + a.i + ")", s: "Salir desde aquí", go: () => setV((p) => ({ ...p, om: 1, sa: [.../* @__PURE__ */ new Set([...p.sa, a.i])] })) }))).slice(0, 7);
  const pickHit = (h) => {
    h.go();
    setFind("");
    reset();
  };
  const view = (routes || []).filter((r) => fs === null || FF.extra(r) === fs).sort((a, b) => {
    const A = FF.best(a), B = FF.best(b), p = (A ? A.pp : 9e8 + (a.est || 1e6)) - (B ? B.pp : 9e8 + (b.est || 1e6)), J = { bajo: 0, medio: 1, alto: 2 };
    return sort === "price" ? p : sort === "direct" ? (A ? Math.max(...A.legs.map((l) => l.stops)) : 9) - (B ? Math.max(...B.legs.map((l) => l.stops)) : 9) || p : sort === "duration" ? FF.days(a) - FF.days(b) || p : sort === "stops" ? FF.extra(a) - FF.extra(b) || p : (J[a.jetlag] ?? 3) - (J[b.jetlag] ?? 3) || p;
  });
  const pages = Math.ceil(view.length / PAGE), cur = (routes || []).find((r) => FF.rid(r) === sel), ci = cur ? routes.indexOf(cur) : 0, cb = cur && FF.best(cur);
  const form = /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement(Hero, { region: v.region }), /* @__PURE__ */ React.createElement(Sec, { title: "Origen" }, /* @__PURE__ */ React.createElement("div", { className: "tabs" }, ["Por país", "Por aeropuerto"].map((t, i) => /* @__PURE__ */ React.createElement(Chip, { key: t, on: v.om === i, onClick: () => set("om")(i) }, t))), v.om === 0 ? /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "lb", htmlFor: "oC" }, "País de origen"), /* @__PURE__ */ React.createElement("select", { id: "oC", value: v.oC, onChange: (e) => set("oC")(e.target.value) }, Object.keys(AP).map((k) => /* @__PURE__ */ React.createElement("option", { key: k }, k)))) : /* @__PURE__ */ React.createElement("div", null, Object.entries(AP).map(([c, l]) => {
    const n = l.filter((a) => v.sa.includes(a.i)).length, o = openC === c;
    return /* @__PURE__ */ React.createElement("div", { className: "acc", key: c }, /* @__PURE__ */ React.createElement("button", { type: "button", "aria-expanded": o, onClick: () => setOpenC(o ? null : c) }, /* @__PURE__ */ React.createElement("span", null, c, n > 0 && /* @__PURE__ */ React.createElement("i", null, n, " sel.")), /* @__PURE__ */ React.createElement("span", { "aria-hidden": "true" }, o ? "▲" : "▼")), o && /* @__PURE__ */ React.createElement("div", { className: "chips" }, l.map((a) => /* @__PURE__ */ React.createElement(Chip, { key: a.i, on: v.sa.includes(a.i), onClick: () => tog("sa")(a.i) }, a.l, " ", /* @__PURE__ */ React.createElement("small", null, a.i)))));
  }), v.sa.length > 0 && /* @__PURE__ */ React.createElement(Check, { id: "near", v: v.incNear, set: set("incNear") }, "Incluir cercanos a 500 km", near.length > 0 && ": " + near.map((a) => a.l).join(", "))), /* @__PURE__ */ React.createElement(RF, { id: "pax", label: "Viajeros", val: v.pax, set: set("pax"), min: 1, max: 9 })), /* @__PURE__ */ React.createElement(Sec, { title: "Fechas" }, /* @__PURE__ */ React.createElement("span", { className: "lb" }, "Salida entre"), /* @__PURE__ */ React.createElement("div", { className: "g2" }, /* @__PURE__ */ React.createElement("input", { id: "d1", "aria-label": "Salida desde", type: "date", min: FF.today(), value: v.d1, onChange: (e) => up({ d1: e.target.value, d2: v.d2 && e.target.value > v.d2 ? e.target.value : v.d2 }) }), /* @__PURE__ */ React.createElement("input", { id: "d2", "aria-label": "Salida hasta", type: "date", min: v.d1, value: v.d2, onChange: (e) => set("d2")(e.target.value) })), /* @__PURE__ */ React.createElement(Check, { id: "flexRet", v: v.flexRet, set: set("flexRet") }, "Añadir rango de vuelta"), v.flexRet && /* @__PURE__ */ React.createElement("div", { className: "g2" }, /* @__PURE__ */ React.createElement("input", { id: "r1", "aria-label": "Vuelta desde", type: "date", min: v.d1, value: v.r1, onChange: (e) => set("r1")(e.target.value) }), /* @__PURE__ */ React.createElement("input", { id: "r2", "aria-label": "Vuelta hasta", type: "date", min: v.r1 || v.d1, value: v.r2, onChange: (e) => set("r2")(e.target.value) })), /* @__PURE__ */ React.createElement("div", { className: "g2" }, /* @__PURE__ */ React.createElement(RF, { id: "minD", label: "Mín. días", val: v.minD, set: (x) => up({ minD: x, maxD: Math.max(x, v.maxD) }), min: 3, max: 60 }), /* @__PURE__ */ React.createElement(RF, { id: "maxD", label: "Máx. días", val: v.maxD, set: (x) => up({ maxD: x, minD: Math.min(x, v.minD) }), min: 3, max: 90 }))), /* @__PURE__ */ React.createElement(Sec, { title: "Destino" }, /* @__PURE__ */ React.createElement("label", { className: "lb", htmlFor: "region" }, "Región"), /* @__PURE__ */ React.createElement("select", { id: "region", value: v.region, onChange: (e) => {
    up({ region: e.target.value, sd: [], selHubs: [] });
    setHubs(null);
    setSugg(null);
  } }, REGIONS.map((r) => /* @__PURE__ */ React.createElement("option", { key: r }, r))), /* @__PURE__ */ React.createElement("span", { className: "lb" }, "Destinos preferentes"), /* @__PURE__ */ React.createElement("div", { className: "chips" }, Object.keys(DS[v.region]).map((d) => /* @__PURE__ */ React.createElement(Chip, { key: d, on: v.sd.includes(d), onClick: () => tog("sd")(d) }, d)))), /* @__PURE__ */ React.createElement(Sec, { title: "Hubs intermedios" }, /* @__PURE__ */ React.createElement("p", { className: "note" }, iaOn ? "La IA sugiere los mejores aeropuertos de conexión" : "Ciudades de paso que menos desvían, sin usar la IA"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn ia", disabled: !!ai, onClick: () => ideas("hubs") }, ai === "hubs" ? "Analizando..." : iaOn ? "Analizar hubs con IA" : "Ver hubs de paso"), hubs && /* @__PURE__ */ React.createElement("div", { className: "g2 hubs" }, hubs.map((h) => {
    const on = v.selHubs.some((x) => x.iata === h.iata);
    return /* @__PURE__ */ React.createElement("button", { type: "button", key: h.iata, className: "var" + (on ? " on" : ""), "aria-pressed": on, onClick: () => togHub(h) }, /* @__PURE__ */ React.createElement("b", null, h.city, " (", h.iata, ")"), /* @__PURE__ */ React.createElement("span", null, h.txt));
  })), v.selHubs.length > 0 && !hubs && /* @__PURE__ */ React.createElement("div", { className: "chips" }, v.selHubs.map((h) => /* @__PURE__ */ React.createElement(Chip, { key: h.iata, on: true, onClick: () => togHub(h) }, h.city, " ×")))), /* @__PURE__ */ React.createElement(Sec, { title: "Paradas especiales (opcional)" }, /* @__PURE__ */ React.createElement("div", { className: "sh" }, /* @__PURE__ */ React.createElement("span", { className: "note" }, iaOn ? "Sugerencias de la IA" : "Ciudades que pillan de camino"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn sm", disabled: !!ai, onClick: () => ideas("sugg") }, ai === "sugg" ? "Cargando..." : "Ver sugerencias")), sugg && /* @__PURE__ */ React.createElement("div", { className: "chips" }, sugg.map((s) => {
    const t = s.city + " (" + s.iata + ")";
    return /* @__PURE__ */ React.createElement(Chip, { key: s.iata, on: v.custom.includes(t), title: s.txt, onClick: () => tog("custom")(t) }, s.city, " ", /* @__PURE__ */ React.createElement("small", null, s.country || s.iata));
  })), /* @__PURE__ */ React.createElement("div", { className: "row" }, /* @__PURE__ */ React.createElement("input", { id: "cin", "aria-label": "Añadir una parada", value: cin, placeholder: "Ciudad, país o aeropuerto...", onChange: (e) => setCin(e.target.value), onKeyDown: (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addC();
    }
  } }), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn", "aria-label": "Añadir parada", onClick: addC }, "+")), v.custom.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "chips" }, v.custom.map((s) => /* @__PURE__ */ React.createElement(Chip, { key: s, on: true, onClick: () => tog("custom")(s) }, s, " ×")))), /* @__PURE__ */ React.createElement(Sec, { title: "Buscadores" }, /* @__PURE__ */ React.createElement("div", { className: "chips" }, FF.SRC.map((n) => /* @__PURE__ */ React.createElement(Chip, { key: n, on: v.srcs.includes(n), onClick: () => tog("srcs")(n) }, n))), /* @__PURE__ */ React.createElement("p", { className: "note", style: { margin: "8px 0" } }, FF.WEB ? "En esta web se consultan los buscadores abiertos. Trabber, SlickTrip, eDreams y Trip.com solo funcionan en la versión de Claude." : "Google Vuelos, Skyscanner, Kayak y Momondo no se conectan a Claude: los tienes como enlaces en cada ruta."), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn wide", disabled: test && test.wait, onClick: tryAll }, test && test.wait ? "Probando..." : "Probar los buscadores"), test && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 8 } }, /* @__PURE__ */ React.createElement("p", { className: "note" }, test.name), /* @__PURE__ */ React.createElement("div", { className: "cmp" }, v.srcs.map((n) => {
    const b = test.l.find((x) => x.src === n && !x.trick);
    return /* @__PURE__ */ React.createElement("div", { key: n }, /* @__PURE__ */ React.createElement("b", null, n), b ? /* @__PURE__ */ React.createElement("strong", null, b.approx ? "≈ " : "", eur(b.pp)) : /* @__PURE__ */ React.createElement("span", null, test.rep && test.rep[n] || (test.wait ? "buscando..." : "Sin vuelos")));
  })))), /* @__PURE__ */ React.createElement(Sec, { title: "Opciones de vuelo" }, /* @__PURE__ */ React.createElement(Check, { id: "direct", v: v.direct, set: set("direct") }, "Solo vuelos directos (si no, hasta 2 escalas por vuelo)"), /* @__PURE__ */ React.createElement("div", { className: "g2" }, /* @__PURE__ */ React.createElement(RF, { id: "minS", label: "Paradas mín.", val: v.minS, set: (x) => up({ minS: x, maxS: Math.max(x, v.maxS) }), min: 0, max: 4, show: v.minS || "Ninguna" }), /* @__PURE__ */ React.createElement(RF, { id: "maxS", label: "Paradas máx.", val: v.maxS, set: (x) => up({ maxS: x, minS: Math.min(x, v.minS) }), min: 0, max: 4, show: v.maxS || "Ninguna" })), /* @__PURE__ */ React.createElement("p", { className: "note" }, "Paradas son ciudades donde te quedas, además del destino."), /* @__PURE__ */ React.createElement(RF, { id: "bud", label: "Presupuesto por persona", val: v.bud, set: set("bud"), min: 200, max: 6e3, step: 50, suffix: " €" }), /* @__PURE__ */ React.createElement(Check, { id: "ckL", v: v.ckL, set: set("ckL") }, "Indicar si incluye maleta de bodega"), /* @__PURE__ */ React.createElement(Check, { id: "ckJ", v: v.ckJ, set: set("ckJ") }, "Optimizar horarios anti jet lag"), /* @__PURE__ */ React.createElement("div", { className: "box" }, /* @__PURE__ */ React.createElement("h3", null, "Valorar stopover como destino"), /* @__PURE__ */ React.createElement("div", { className: "chips" }, [["always", "Siempre"], ["long", "Solo +8 h"], ["manual", "Manual"]].map(([k, l]) => /* @__PURE__ */ React.createElement(Chip, { key: k, on: v.stopMode === k, onClick: () => set("stopMode")(k) }, l))), v.stopMode === "manual" && /* @__PURE__ */ React.createElement(Check, { id: "wantStop", v: v.wantStop, set: set("wantStop") }, "Sí, evaluar stopover"))), msg && /* @__PURE__ */ React.createElement("p", { className: "warn", role: "alert" }, msg), /* @__PURE__ */ React.createElement("button", { type: "button", className: "go", onClick: search, disabled: step >= 0 }, "Explorar rutas ✈"));
  const card = (r) => {
    const k = FF.rid(r), i = routes.indexOf(r), col = COLS[i % COLS.length], on = sel === k, b = FF.best(r), n = FF.extra(r), one = FF.norm(r.quotes).filter((x) => x.sep === 1)[0], many = FF.norm(r.quotes).filter((x) => x.sep > 1)[0], ok = b && b.pp <= q.bud;
    return /* @__PURE__ */ React.createElement("article", { key: k, className: "card" + (on ? " on" : ""), style: on ? { borderColor: col } : null }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "ch", "aria-expanded": on, onClick: () => setSel(k) }, /* @__PURE__ */ React.createElement("span", { className: "l" }, /* @__PURE__ */ React.createElement("span", { className: "no", style: { color: col } }, /* @__PURE__ */ React.createElement("i", { style: { background: col } }), "Ruta ", i + 1, " ", /* @__PURE__ */ React.createElement("em", null, n ? n + (n > 1 ? " paradas" : " parada") : "Ida y vuelta")), /* @__PURE__ */ React.createElement("b", null, FF.path(r)), /* @__PURE__ */ React.createElement("small", null, nice(b && b.legs[0] ? b.legs[0].d : r.out), " → ", nice(b && b.legs.length ? b.legs[b.legs.length - 1].d : FF.back(r)), " · ", FF.days(r), " días")), /* @__PURE__ */ React.createElement("span", { className: "pr" }, b ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", { style: { color: ok ? "#047857" : "#1e293b" } }, eur(b.pp)), /* @__PURE__ */ React.createElement("small", null, "por persona"), /* @__PURE__ */ React.createElement("small", null, b.seller)) : r.state === "wait" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", { className: "dim" }, "..."), /* @__PURE__ */ React.createElement("small", null, "buscando precio")) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("strong", { className: "dim" }, r.est ? "~" + eur(r.est) : "-"), /* @__PURE__ */ React.createElement("small", null, r.est ? "estimado por IA" : "sin precio")))), /* @__PURE__ */ React.createElement("div", { className: "tags" }, ok && /* @__PURE__ */ React.createElement(Tag, { c: "#047857", b: "#ecfdf5" }, "Dentro de presupuesto"), r.src === "ia" && r.tags.map((t) => /* @__PURE__ */ React.createElement(Tag, { key: t }, t)), b && b.legs.some((l) => FF.night(l.dep, l.min)) && /* @__PURE__ */ React.createElement(Tag, { c: "#4338ca" }, "Vuelo nocturno"), r.stopover && /* @__PURE__ */ React.createElement(Tag, { c: "#7c3aed", b: "#f5f3ff" }, "Stopover recomendado"), r.jetlag && /* @__PURE__ */ React.createElement(Tag, { c: r.jetlag === "bajo" ? "#047857" : "#b45309", b: r.jetlag === "bajo" ? "#ecfdf5" : "#fffbeb" }, "Jet lag ", r.jetlag), q.ckL && b && /* @__PURE__ */ React.createElement(Tag, { c: b.bag ? "#047857" : "#b45309", b: b.bag ? "#ecfdf5" : "#fffbeb" }, !b.bagKnown ? "Maleta: míralo en la oferta" : b.bag ? "Maleta incluida" : "Sin maleta"), b && b.sep > 1 && /* @__PURE__ */ React.createElement(Tag, { c: "#b45309", b: "#fffbeb" }, b.sep, " billetes sueltos"), b && r.state === "wait" && /* @__PURE__ */ React.createElement(Tag, { c: "#475569", b: "#f8fafc" }, "Comparando más webs...")), /* @__PURE__ */ React.createElement("div", { className: "line" }, r.stops.map((s, j) => /* @__PURE__ */ React.createElement("span", { key: j }, j > 0 && /* @__PURE__ */ React.createElement("u", { style: { background: col } }), /* @__PURE__ */ React.createElement("span", null, /* @__PURE__ */ React.createElement("i", { className: j && j < r.stops.length - 1 ? "" : "end", style: { borderColor: col, background: j && j < r.stops.length - 1 ? "#fff" : col } }), s.iata, s.nights > 0 && /* @__PURE__ */ React.createElement("small", null, s.nights, "n"))))), on && /* @__PURE__ */ React.createElement("div", { className: "det" }, r.why && /* @__PURE__ */ React.createElement("p", { className: "why" }, r.why), r.stopover && r.stopNote && /* @__PURE__ */ React.createElement("p", { className: "why" }, "Stopover: ", r.stopNote), one && many && many.pp < one.pp - 1 && /* @__PURE__ */ React.createElement("p", { className: "why" }, "Comprar los tramos por separado ahorra ", eur(one.pp - many.pp), " por persona, pero si pierdes un vuelo nadie responde del siguiente."), /* @__PURE__ */ React.createElement("h3", null, "Precios reales"), /* @__PURE__ */ React.createElement(Quotes, { l: r.quotes, rep: r.rep, pax: q.pax, wait: r.state === "wait", srcs: q.srcs }), r.state === "wait" && /* @__PURE__ */ React.createElement("p", { className: "note" }, "Consultando todos los buscadores. Puede tardar uno o dos minutos."), r.state !== "wait" && !r.quotes.length && /* @__PURE__ */ React.createElement("p", { className: "warn" }, r.fail || (r.state === "off" ? "No se llegó a consultar el precio." : 'No hay vuelos a la venta con estas fechas. Prueba otras en "Explorar variaciones".')), r.state !== "wait" && r.quotes.length > 0 && r.fail && /* @__PURE__ */ React.createElement("p", { className: "note" }, r.fail), r.state !== "wait" && (r.fail || r.state === "off" || r.state === "part") && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn sm", onClick: () => retry(r) }, r.state === "part" ? "Comparar en todos los buscadores" : "Volver a consultar"), /* @__PURE__ */ React.createElement("h3", null, "Buscar vuelos por tramo"), FF.segments(r, q.pax).map((s, j) => /* @__PURE__ */ React.createElement(Seg, { key: j, s })), /* @__PURE__ */ React.createElement("h3", null, "Comparar ruta completa"), /* @__PURE__ */ React.createElement(Links, { l: FF.whole(r, q.pax) }), /* @__PURE__ */ React.createElement("div", { className: "g2", style: { marginTop: 12 } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn", onClick: () => setXR(r) }, "Explorar variaciones"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn ia", onClick: () => setAR(r) }, "Crear alerta"))));
  };
  const results = routes && /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("button", { type: "button", className: "back", onClick: reset }, "← Nueva búsqueda"), info && info.sum && /* @__PURE__ */ React.createElement("p", { className: "note" }, info.sum), info && info.notes.map((n) => /* @__PURE__ */ React.createElement("p", { className: "warn", key: n }, n)), pricing > 0 && /* @__PURE__ */ React.createElement("div", { className: "bar", role: "status" }, /* @__PURE__ */ React.createElement("span", null, "Comprobando precios reales: faltan ", pricing, " ", pricing === 1 ? "ruta" : "rutas"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn sm", onClick: stopPricing }, "Parar")), /* @__PURE__ */ React.createElement("h3", null, "Ordenar"), /* @__PURE__ */ React.createElement("div", { className: "chips" }, [["price", "Precio"], ["direct", "Menos escalas"], ["duration", "Duración"], ["stops", "Paradas"], ["jetlag", "Jet lag"]].map(([k, l]) => /* @__PURE__ */ React.createElement(Chip, { key: k, on: sort === k, onClick: () => {
    setSort(k);
    setPage(0);
  } }, l))), /* @__PURE__ */ React.createElement("h3", null, "Filtrar paradas"), /* @__PURE__ */ React.createElement("div", { className: "chips" }, [null, 0, 1, 2, 3].map((n) => /* @__PURE__ */ React.createElement(Chip, { key: String(n), on: fs === n, onClick: () => {
    setFs(n);
    setPage(0);
  } }, n === null ? "Todas" : n === 0 ? "Sin paradas" : n === 1 ? "1 parada" : n + " paradas"))), !view.length ? /* @__PURE__ */ React.createElement("p", { className: "empty" }, "Sin rutas con ese filtro.") : view.slice(page * PAGE, (page + 1) * PAGE).map(card), pages > 1 && /* @__PURE__ */ React.createElement("div", { className: "pag" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn sm", disabled: !page, onClick: () => setPage(page - 1) }, "Anterior"), /* @__PURE__ */ React.createElement("span", null, "Pág. ", page + 1, "/", pages, " · ", view.length, " rutas"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn sm", disabled: page >= pages - 1, onClick: () => setPage(page + 1) }, "Siguiente")), /* @__PURE__ */ React.createElement("p", { className: "note" }, "Precios vistos hoy; pueden cambiar al pagar. Mira el equipaje antes de comprar."));
  const map = /* @__PURE__ */ React.createElement("div", { className: "mapbox" }, /* @__PURE__ */ React.createElement(MapView, { route: cur, idx: ci, wide }), !routes && /* @__PURE__ */ React.createElement("div", { className: "hint" }, /* @__PURE__ */ React.createElement("b", null, "El mapa aparecerá aquí"), /* @__PURE__ */ React.createElement("span", null, "Busca rutas para verlas en el mapa")), cur && /* @__PURE__ */ React.createElement("div", { className: "cap" }, /* @__PURE__ */ React.createElement("b", null, "Ruta ", ci + 1), cb && /* @__PURE__ */ React.createElement("strong", { style: { color: COLS[ci % COLS.length] } }, eur(cb.pp)), /* @__PURE__ */ React.createElement("span", null, cur.stops.map((s) => s.iata).join(" › "))));
  return /* @__PURE__ */ React.createElement("div", { className: "app" }, /* @__PURE__ */ React.createElement("header", null, /* @__PURE__ */ React.createElement("div", { className: "logo" }, /* @__PURE__ */ React.createElement("i", null, "✈"), "Flex", /* @__PURE__ */ React.createElement("span", null, "Flights")), /* @__PURE__ */ React.createElement("div", { className: "find" }, /* @__PURE__ */ React.createElement("input", { id: "find", type: "search", autoComplete: "off", "aria-label": "Busca destinos, países o aeropuertos", placeholder: "Busca destinos, países, aeropuertos...", value: find, onChange: (e) => setFind(e.target.value), onKeyDown: (e) => e.key === "Enter" && hits[0] && pickHit(hits[0]) }), hits.length > 0 && /* @__PURE__ */ React.createElement("div", { className: "hits" }, hits.map((h) => /* @__PURE__ */ React.createElement("button", { type: "button", key: h.t + h.s, onClick: () => pickHit(h) }, /* @__PURE__ */ React.createElement("b", null, h.t), /* @__PURE__ */ React.createElement("small", null, h.s))))), !FF.WEB && /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn" + (iaOn ? " ia" : ""), "aria-pressed": iaOn, onClick: () => {
    if (iaOn) {
      FF.ia.off();
      setIaOn(false);
    } else setShowIa(true);
  } }, iaOn ? "IA encendida" : "IA apagada"), /* @__PURE__ */ React.createElement("button", { type: "button", className: "btn", onClick: () => setShowA(true) }, "Alertas", nA > 0 && /* @__PURE__ */ React.createElement("i", { className: "num" }, nA))), /* @__PURE__ */ React.createElement("main", null, /* @__PURE__ */ React.createElement("aside", { ref: side }, /* @__PURE__ */ React.createElement("div", { className: "intro" }, /* @__PURE__ */ React.createElement("h1", null, "Explorador de rutas flexibles"), /* @__PURE__ */ React.createElement("p", null, "Combina destinos, fechas y presupuesto")), !wide && routes && map, /* @__PURE__ */ React.createElement("div", { className: "pad" }, routes ? results : form)), wide && map), step >= 0 && /* @__PURE__ */ React.createElement(Loading, { step, onStop: () => {
    run.current++;
    setStep(-1);
  } }), aR && /* @__PURE__ */ React.createElement(AlertModal, { route: aR, f: q, onClose: () => setAR(null), onSaved: () => {
    setAR(null);
    FF.alerts.load().then((a) => setNA(a.length), () => {
    });
  } }), xR && /* @__PURE__ */ React.createElement(ExploreModal, { route: xR, f: q, onClose: () => setXR(null), onUse: (r) => {
    const k = FF.rid(xR);
    setRoutes((p) => p.filter((y) => FF.rid(y) !== FF.rid(r) || FF.rid(y) === k).map((y) => FF.rid(y) === k ? r : y));
    setSel(FF.rid(r));
    setXR(null);
  } }), showIa && /* @__PURE__ */ React.createElement(IaModal, { onClose: () => setShowIa(false), onDone: () => {
    setIaOn(true);
    setShowIa(false);
  } }), showA && /* @__PURE__ */ React.createElement(AlertsPanel, { onClose: () => setShowA(false), onCount: setNA }));
}
const start = (d) => ReactDOM.createRoot(document.getElementById("root")).render(/* @__PURE__ */ React.createElement(App, { boot: d && d.v ? d : null })), hot = window.claude && window.claude.hot;
hot && hot.ready ? hot.ready(start) : start(hot && hot.data);
