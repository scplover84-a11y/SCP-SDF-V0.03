const STORAGE_KEY = "explorador2d_leaderboard_v1";
const PLAYER_ID_KEY = "explorador2d_player_id_v1";
const MIS_PUNTOS_KEY = "explorador2d_mis_puntos_v1";
const AMB_VOL_KEY = "explorador2d_amb_vol_v1";
const CREDITS_KEY = "explorador2d_credits_v1";
const COSMETICS_KEY = "explorador2d_cosmetics_v1";

const API_URL = "";

const PRECIO_COLOR = 25;
const PRECIO_FORMA = 50;
const PRECIO_SOMBRERO_DEFAULT = 100;

const PUNTOS_POR_RECOMPENSA = 10;
const CREDITOS_POR_RECOMPENSA = 2;
let puntosAcumuladosCreditos = 0;

let pausado = false, puntajeGuardado = false, origenLeaderboard = "pause", enPartida = true;

let volumenAmbiente = 0.5;
const volGuardadoRaw = localStorage.getItem(AMB_VOL_KEY);
if (volGuardadoRaw !== null) {
  const volParsed = Number(volGuardadoRaw);
  if (Number.isFinite(volParsed) && volParsed >= 0 && volParsed <= 1) {
    volumenAmbiente = volParsed;
  }
}

let creditos = (() => {
  try {
    const v = Number(localStorage.getItem(CREDITS_KEY));
    return Number.isFinite(v) && v >= 0 ? Math.floor(v) : 100;
  } catch {
    return 100;
  }
})();

function obtenerColoresBaseActuales() {
  return Array.isArray(window.COLORES_BASE) && window.COLORES_BASE.length > 0
    ? window.COLORES_BASE
    : ["#e2e8f0", "#38bdf8", "#0f172a"];
}

function obtenerListaColoresMercado() {
  const base = obtenerColoresBaseActuales();
  if (Array.isArray(window.TODOS_LOS_COLORES) && window.TODOS_LOS_COLORES.length > 0) {
    return Array.from(new Set(window.TODOS_LOS_COLORES));
  }
  return [...base];
}

const listaColoresBase = obtenerColoresBaseActuales();
const listaTodosColores = obtenerListaColoresMercado();
const listaFormas = Array.isArray(window.FORMAS_MERCADO) && window.FORMAS_MERCADO.length > 0
  ? window.FORMAS_MERCADO
  : ["circulo", "cuadrado", "hexagono", "donut", "corazon"];

let estadoMercado = {
  tab: "colores",
  modoColor: "relleno",
  aviso: ""
};

let cosmetica = (() => {
  const defecto = {
    coloresComprados: [...listaColoresBase],
    formasCompradas: ["circulo"],
    sombrerosComprados: ["ninguno"],
    relleno: "#2563eb",
    contorno: "#000000",
    forma: "circulo",
    sombrero: "ninguno"
  };
  try {
    const raw = localStorage.getItem(COSMETICS_KEY);
    if (!raw) return defecto;
    const parsed = JSON.parse(raw);
    return {
      coloresComprados: Array.from(new Set([...defecto.coloresComprados, ...(Array.isArray(parsed.coloresComprados) ? parsed.coloresComprados : [])])),
      formasCompradas: Array.from(new Set([...defecto.formasCompradas, ...(Array.isArray(parsed.formasCompradas) ? parsed.formasCompradas : [])])),
      sombrerosComprados: Array.from(new Set([...defecto.sombrerosComprados, ...(Array.isArray(parsed.sombrerosComprados) ? parsed.sombrerosComprados : [])])),
      relleno: parsed.relleno || defecto.relleno,
      contorno: parsed.contorno || defecto.contorno,
      forma: listaFormas.includes(parsed.forma) ? parsed.forma : defecto.forma,
      sombrero: parsed.sombrero || defecto.sombrero
    };
  } catch {
    return defecto;
  }
})();

function guardarCosmetica() {
  try {
    localStorage.setItem(COSMETICS_KEY, JSON.stringify(cosmetica));
  } catch {}
}

function guardarCreditos() {
  try {
    localStorage.setItem(CREDITS_KEY, String(Math.max(0, Math.floor(creditos))));
  } catch {}
}

function refrescarCreditosHUD() {
  const sc = document.getElementById("sc");
  if (!sc) return;
  let el = document.getElementById("hud-credits-row");
  if (!el) {
    el = document.createElement("div");
    el.id = "hud-credits-row";
    el.style.cssText = "font-size:12px;color:#4ade80;margin-top:2px";
    sc.appendChild(el);
  }
  const label = typeof t === "function" ? t("hudCreditos") : "Créditos:";
  el.innerHTML = `${label} <span id="credits-val" style="color:#4ade80;font-weight:bold">${creditos}</span>`;

  const mCred = document.getElementById("market-credits");
  if (mCred) mCred.textContent = `${label} ${creditos}`;
}

function ganarCreditos(cantidad) {
  const suma = Number(cantidad) || 0;
  if (suma <= 0) return;
  creditos += Math.floor(suma);
  guardarCreditos();
  refrescarCreditosHUD();
}

function resetProgresoCreditos() {
  puntosAcumuladosCreditos = 0;
}

function procesarPuntosParaCreditos(puntosGanados) {
  const pts = Number(puntosGanados) || 0;
  if (pts <= 0) return;

  puntosAcumuladosCreditos += pts;
  const lotes = Math.floor(puntosAcumuladosCreditos / PUNTOS_POR_RECOMPENSA);
  if (lotes > 0) {
    puntosAcumuladosCreditos -= lotes * PUNTOS_POR_RECOMPENSA;
    ganarCreditos(lotes * CREDITOS_POR_RECOMPENSA);
  }
}

function aplicarCosmeticaJugador() {
  if (typeof jug !== "undefined" && jug) {
    jug.colorRelleno = cosmetica.relleno;
    jug.colorContorno = cosmetica.contorno;
    jug.forma = cosmetica.forma;
    jug.sombrero = cosmetica.sombrero;
  }
}

function obtenerColorRellenoJugador() {
  return cosmetica.relleno;
}

function obtenerColorContornoJugador() {
  return cosmetica.contorno;
}

function obtenerFormaJugador() {
  return cosmetica.forma;
}

function obtenerSombreroJugador() {
  return cosmetica.sombrero;
}

function trazarFormaJugador(ctxTarget, cx, cy, r, forma) {
  ctxTarget.beginPath();
  if (forma === "cuadrado") {
    const lado = r * 1.75;
    ctxTarget.roundRect(cx - lado / 2, cy - lado / 2, lado, lado, 4);
  } else if (forma === "hexagono") {
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i - Math.PI / 2;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctxTarget.moveTo(px, py);
      else ctxTarget.lineTo(px, py);
    }
    ctxTarget.closePath();
  } else if (forma === "donut") {
    ctxTarget.arc(cx, cy, r, 0, Math.PI * 2, false);
    ctxTarget.moveTo(cx + r * 0.45, cy);
    ctxTarget.arc(cx, cy, r * 0.45, 0, Math.PI * 2, true);
  } else if (forma === "corazon") {
    const topY = cy - r * 0.35;
    ctxTarget.moveTo(cx, cy + r * 0.92);
    ctxTarget.bezierCurveTo(cx - r * 1.35, cy + r * 0.1, cx - r * 0.95, topY - r * 0.65, cx, topY);
    ctxTarget.bezierCurveTo(cx + r * 0.95, topY - r * 0.65, cx + r * 1.35, cy + r * 0.1, cx, cy + r * 0.92);
    ctxTarget.closePath();
  } else {
    ctxTarget.arc(cx, cy, r, 0, Math.PI * 2);
  }
}

function dibujarJugadorEnContexto(ctxTarget, cx, cy, r, relleno, contorno, forma) {
  ctxTarget.save();
  ctxTarget.lineWidth = 3.5;
  ctxTarget.strokeStyle = contorno;
  ctxTarget.fillStyle = relleno;

  if (forma === "donut") {
    ctxTarget.beginPath();
    ctxTarget.arc(cx, cy, r, 0, Math.PI * 2, false);
    ctxTarget.moveTo(cx + r * 0.45, cy);
    ctxTarget.arc(cx, cy, r * 0.45, 0, Math.PI * 2, true);
    ctxTarget.fill("evenodd");

    ctxTarget.beginPath();
    ctxTarget.arc(cx, cy, r, 0, Math.PI * 2);
    ctxTarget.stroke();

    ctxTarget.beginPath();
    ctxTarget.arc(cx, cy, r * 0.45, 0, Math.PI * 2);
    ctxTarget.stroke();
  } else {
    trazarFormaJugador(ctxTarget, cx, cy, r, forma);
    ctxTarget.fill("evenodd");
    ctxTarget.stroke();
  }

  ctxTarget.restore();
}

function nombreFormaTraducido(idForma) {
  const mapa = {
    circulo: "formaCirculo",
    cuadrado: "formaCuadrado",
    hexagono: "formaHexagono",
    donut: "formaDonut",
    corazon: "formaCorazon"
  };
  return typeof t === "function" ? t(mapa[idForma] || idForma) : idForma;
}

function nombreSombreroTraducido(idSombrero) {
  if (idSombrero === "ninguno") {
    return typeof t === "function" ? t("sombreroNinguno") : "Sin sombrero";
  }
  if (typeof window.nombreSombrero === "function") {
    const lang = typeof idiomaActual !== "undefined" ? idiomaActual : "es";
    return window.nombreSombrero(idSombrero, lang);
  }
  return idSombrero;
}

function obtenerCatalogoSombreros() {
  const base = ["ninguno"];
  if (window.SOMBREROS_CATALOGO && typeof window.SOMBREROS_CATALOGO === "object") {
    for (const key of Object.keys(window.SOMBREROS_CATALOGO)) {
      if (!base.includes(key)) base.push(key);
    }
  }
  return base.map(id => {
    const def = window.SOMBREROS_CATALOGO && window.SOMBREROS_CATALOGO[id];
    const precioDef = def && Number.isFinite(Number(def.precio)) ? Number(def.precio) : PRECIO_SOMBRERO_DEFAULT;
    return {
      id,
      precio: id === "ninguno" ? 0 : (precioDef > 0 ? precioDef : PRECIO_SOMBRERO_DEFAULT)
    };
  });
}

function montarModalMercado() {
  if (document.getElementById("market-modal")) return;

  const modal = document.createElement("div");
  modal.id = "market-modal";
  modal.className = "overlay";
  modal.innerHTML = `
    <div class="panel" style="max-width:480px;width:92%;max-height:86vh;overflow-y:auto">
      <div style="width:100%;display:flex;justify-content:space-between;align-items:center;gap:10px">
        <h2 id="market-title" style="font-size:24px;color:#fde047;margin:0">MERCADO</h2>
        <span id="market-credits" style="font-size:14px;font-weight:bold;color:#4ade80;background:rgba(15,23,42,.9);padding:5px 10px;border-radius:8px;border:1px solid rgba(74,222,128,.35)"></span>
      </div>
      <div id="market-preview-wrap" style="width:100%;display:flex;align-items:center;justify-content:center;background:rgba(30,41,59,.65);border:1px solid rgba(255,255,255,.12);border-radius:10px;padding:8px">
        <canvas id="market-preview-canvas" width="96" height="96"></canvas>
      </div>
      <div id="market-tabs" style="width:100%;display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
        <button type="button" class="btn sec" id="tab-colores" style="padding:7px 8px;font-size:13px"></button>
        <button type="button" class="btn sec" id="tab-formas" style="padding:7px 8px;font-size:13px"></button>
        <button type="button" class="btn sec" id="tab-sombreros" style="padding:7px 8px;font-size:13px"></button>
      </div>
      <div id="market-subbar" style="width:100%;display:flex;gap:8px;justify-content:center"></div>
      <div id="market-msg" style="min-height:18px;font-size:13px;font-weight:bold;color:#f87171;text-align:center"></div>
      <div id="market-grid" style="width:100%;display:grid;grid-template-columns:repeat(auto-fill,minmax(125px,1fr));gap:8px"></div>
      <button type="button" class="btn sec" id="btn-cerrar-mercado"></button>
    </div>
  `;

  document.body.appendChild(modal);

  document.getElementById("tab-colores").onclick = () => {
    estadoMercado.tab = "colores";
    estadoMercado.aviso = "";
    renderizarMercado();
  };
  document.getElementById("tab-formas").onclick = () => {
    estadoMercado.tab = "formas";
    estadoMercado.aviso = "";
    renderizarMercado();
  };
  document.getElementById("tab-sombreros").onclick = () => {
    estadoMercado.tab = "sombreros";
    estadoMercado.aviso = "";
    renderizarMercado();
  };
  document.getElementById("btn-cerrar-mercado").onclick = cerrarMercado;
}

function dibujarVistaPreviaMercado() {
  const pv = document.getElementById("market-preview-canvas");
  if (!pv) return;
  const pctx = pv.getContext("2d");
  pctx.clearRect(0, 0, pv.width, pv.height);
  pctx.fillStyle = "#1e293b";
  pctx.fillRect(0, 0, pv.width, pv.height);

  const cx = pv.width / 2;
  const cy = pv.height / 2 + 6;
  const r = 20;

  dibujarJugadorEnContexto(pctx, cx, cy, r, cosmetica.relleno, cosmetica.contorno, cosmetica.forma);
  if (cosmetica.sombrero !== "ninguno" && typeof window.dibujarSombreroJugador === "function") {
    window.dibujarSombreroJugador(pctx, cx, cy, r, 0, cosmetica.sombrero);
  }
}

function renderizarMercado() {
  montarModalMercado();
  refrescarCreditosHUD();

  const getTxt = (k, fallback) => (typeof t === "function" ? t(k) : fallback);

  document.getElementById("market-title").textContent = getTxt("mercadoTitulo", "MERCADO");
  document.getElementById("tab-colores").textContent = getTxt("tabColores", "Colores");
  document.getElementById("tab-formas").textContent = getTxt("tabFormas", "Formas");
  document.getElementById("tab-sombreros").textContent = getTxt("tabSombreros", "Sombreros");
  document.getElementById("btn-cerrar-mercado").textContent = getTxt("volver", "Volver");
  document.getElementById("market-msg").textContent = estadoMercado.aviso;

  ["colores", "formas", "sombreros"].forEach(tabName => {
    const btn = document.getElementById("tab-" + tabName);
    if (!btn) return;
    btn.style.background = estadoMercado.tab === tabName ? "#2563eb" : "#334155";
  });

  const subbar = document.getElementById("market-subbar");
  const grid = document.getElementById("market-grid");
  subbar.innerHTML = "";
  grid.innerHTML = "";

  if (estadoMercado.tab === "colores") {
    const btnR = document.createElement("button");
    btnR.type = "button";
    btnR.className = "btn sec";
    btnR.style.cssText = `width:auto;padding:5px 14px;font-size:12px;background:${estadoMercado.modoColor === "relleno" ? "#0284c7" : "#334155"}`;
    btnR.textContent = getTxt("modoRelleno", "Relleno");
    btnR.onclick = () => {
      estadoMercado.modoColor = "relleno";
      estadoMercado.aviso = "";
      renderizarMercado();
    };

    const btnC = document.createElement("button");
    btnC.type = "button";
    btnC.className = "btn sec";
    btnC.style.cssText = `width:auto;padding:5px 14px;font-size:12px;background:${estadoMercado.modoColor === "contorno" ? "#0284c7" : "#334155"}`;
    btnC.textContent = getTxt("modoContorno", "Contorno");
    btnC.onclick = () => {
      estadoMercado.modoColor = "contorno";
      estadoMercado.aviso = "";
      renderizarMercado();
    };

    subbar.appendChild(btnR);
    subbar.appendChild(btnC);

    obtenerListaColoresMercado().forEach(hex => {
      const comprado = cosmetica.coloresComprados.includes(hex) || cosmetica.relleno === hex || cosmetica.contorno === hex;
      const equipado = estadoMercado.modoColor === "relleno" ? cosmetica.relleno === hex : cosmetica.contorno === hex;

      const card = document.createElement("div");
      card.style.cssText = "background:rgba(30,41,59,.85);border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px";

      const swatch = document.createElement("div");
      swatch.style.cssText = `width:32px;height:32px;border-radius:50%;background:${hex};border:2px solid #fff`;

      const code = document.createElement("span");
      code.style.cssText = "font-size:11px;color:#cbd5e1";
      code.textContent = hex;

      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "btn";
      actionBtn.style.cssText = "padding:5px 8px;font-size:12px";

      if (equipado) {
        actionBtn.textContent = getTxt("equipado", "Equipado");
        actionBtn.style.background = "#16a34a";
        actionBtn.disabled = true;
      } else if (comprado) {
        actionBtn.textContent = getTxt("equipar", "Equipar");
        actionBtn.style.background = "#2563eb";
        actionBtn.onclick = () => {
          if (estadoMercado.modoColor === "relleno") cosmetica.relleno = hex;
          else cosmetica.contorno = hex;
          estadoMercado.aviso = "";
          guardarCosmetica();
          aplicarCosmeticaJugador();
          renderizarMercado();
        };
      } else {
        actionBtn.textContent = `${getTxt("comprar", "Comprar")} (${PRECIO_COLOR})`;
        actionBtn.style.background = creditos >= PRECIO_COLOR ? "#d97706" : "#475569";
        actionBtn.onclick = () => {
          if (creditos < PRECIO_COLOR) {
            estadoMercado.aviso = getTxt("sinCreditos", "Sin créditos suficientes");
            renderizarMercado();
            return;
          }
          creditos -= PRECIO_COLOR;
          cosmetica.coloresComprados.push(hex);
          if (estadoMercado.modoColor === "relleno") cosmetica.relleno = hex;
          else cosmetica.contorno = hex;
          estadoMercado.aviso = "";
          guardarCreditos();
          guardarCosmetica();
          aplicarCosmeticaJugador();
          renderizarMercado();
        };
      }

      card.appendChild(swatch);
      card.appendChild(code);
      card.appendChild(actionBtn);
      grid.appendChild(card);
    });
  } else if (estadoMercado.tab === "formas") {
    listaFormas.forEach(idForma => {
      const comprado = cosmetica.formasCompradas.includes(idForma) || idForma === "circulo";
      const equipado = cosmetica.forma === idForma;

      const card = document.createElement("div");
      card.style.cssText = "background:rgba(30,41,59,.85);border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px";

      const miniC = document.createElement("canvas");
      miniC.width = 44;
      miniC.height = 44;
      const mctx = miniC.getContext("2d");
      dibujarJugadorEnContexto(mctx, 22, 22, 14, cosmetica.relleno, cosmetica.contorno, idForma);

      const nombre = document.createElement("span");
      nombre.style.cssText = "font-size:12px;font-weight:bold;color:#f8fafc";
      nombre.textContent = nombreFormaTraducido(idForma);

      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "btn";
      actionBtn.style.cssText = "padding:5px 8px;font-size:12px";

      if (equipado) {
        actionBtn.textContent = getTxt("equipado", "Equipado");
        actionBtn.style.background = "#16a34a";
        actionBtn.disabled = true;
      } else if (comprado) {
        actionBtn.textContent = getTxt("equipar", "Equipar");
        actionBtn.style.background = "#2563eb";
        actionBtn.onclick = () => {
          cosmetica.forma = idForma;
          estadoMercado.aviso = "";
          guardarCosmetica();
          aplicarCosmeticaJugador();
          renderizarMercado();
        };
      } else {
        actionBtn.textContent = `${getTxt("comprar", "Comprar")} (${PRECIO_FORMA})`;
        actionBtn.style.background = creditos >= PRECIO_FORMA ? "#d97706" : "#475569";
        actionBtn.onclick = () => {
          if (creditos < PRECIO_FORMA) {
            estadoMercado.aviso = getTxt("sinCreditos", "Sin créditos suficientes");
            renderizarMercado();
            return;
          }
          creditos -= PRECIO_FORMA;
          cosmetica.formasCompradas.push(idForma);
          cosmetica.forma = idForma;
          estadoMercado.aviso = "";
          guardarCreditos();
          guardarCosmetica();
          aplicarCosmeticaJugador();
          renderizarMercado();
        };
      }

      card.appendChild(miniC);
      card.appendChild(nombre);
      card.appendChild(actionBtn);
      grid.appendChild(card);
    });
  } else {
    const sombreros = obtenerCatalogoSombreros();
    sombreros.forEach(item => {
      const idSombrero = item.id;
      const precio = item.precio;
      const comprado = idSombrero === "ninguno" || precio === 0 || cosmetica.sombrerosComprados.includes(idSombrero);
      const equipado = cosmetica.sombrero === idSombrero;

      const card = document.createElement("div");
      card.style.cssText = "background:rgba(30,41,59,.85);border:1px solid rgba(255,255,255,.12);border-radius:8px;padding:8px;display:flex;flex-direction:column;align-items:center;gap:6px";

      const miniC = document.createElement("canvas");
      miniC.width = 52;
      miniC.height = 44;
      const mctx = miniC.getContext("2d");
      if (idSombrero !== "ninguno" && typeof window.dibujarSombreroSolo === "function") {
        window.dibujarSombreroSolo(mctx, 26, 28, idSombrero, 1.05, 0);
      } else {
        mctx.fillStyle = "#94a3b8";
        mctx.font = "bold 14px system-ui, sans-serif";
        mctx.textAlign = "center";
        mctx.textBaseline = "middle";
        mctx.fillText("—", 26, 22);
      }

      const nombre = document.createElement("span");
      nombre.style.cssText = "font-size:12px;font-weight:bold;color:#f8fafc";
      nombre.textContent = nombreSombreroTraducido(idSombrero);

      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "btn";
      actionBtn.style.cssText = "padding:5px 8px;font-size:12px";

      if (equipado) {
        actionBtn.textContent = getTxt("equipado", "Equipado");
        actionBtn.style.background = "#16a34a";
        actionBtn.disabled = true;
      } else if (comprado) {
        actionBtn.textContent = getTxt("equipar", "Equipar");
        actionBtn.style.background = "#2563eb";
        actionBtn.onclick = () => {
          cosmetica.sombrero = idSombrero;
          estadoMercado.aviso = "";
          guardarCosmetica();
          aplicarCosmeticaJugador();
          renderizarMercado();
        };
      } else {
        actionBtn.textContent = `${getTxt("comprar", "Comprar")} (${precio})`;
        actionBtn.style.background = creditos >= precio ? "#d97706" : "#475569";
        actionBtn.onclick = () => {
          if (creditos < precio) {
            estadoMercado.aviso = getTxt("sinCreditos", "Sin créditos suficientes");
            renderizarMercado();
            return;
          }
          creditos -= precio;
          cosmetica.sombrerosComprados.push(idSombrero);
          cosmetica.sombrero = idSombrero;
          estadoMercado.aviso = "";
          guardarCreditos();
          guardarCosmetica();
          aplicarCosmeticaJugador();
          renderizarMercado();
        };
      }

      card.appendChild(miniC);
      card.appendChild(nombre);
      card.appendChild(actionBtn);
      grid.appendChild(card);
    });
  }

  dibujarVistaPreviaMercado();
}

function abrirMercado() {
  estadoMercado.aviso = "";
  const mModal = document.getElementById("market-modal");
  if (!mModal) montarModalMercado();
  renderizarMercado();
  document.getElementById("market-modal").style.display = "flex";
}

function cerrarMercado() {
  const mModal = document.getElementById("market-modal");
  if (mModal) mModal.style.display = "none";
}

function corregirEstilosLibroSCP() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("libro-scp-fix-style")) {
    const st = document.createElement("style");
    st.id = "libro-scp-fix-style";
    st.textContent = `
      [id*="libro"] *, [class*="libro"] *, [id*="scp-book"] *, [class*="scp-book"] * {
        box-sizing: border-box !important;
        max-width: 100% !important;
      }
      [id*="libro"] p, [id*="libro"] div, [id*="libro"] span,
      [class*="libro"] p, [class*="libro"] div, [class*="libro"] span {
        overflow-wrap: break-word !important;
        word-break: break-word !important;
        white-space: normal !important;
      }
    `;
    document.head.appendChild(st);
  }
}

function abrirLibroSCP(entidadId = null) {
  corregirEstilosLibroSCP();
  if (typeof window.libroSCP !== "undefined" && window.libroSCP && typeof window.libroSCP.abrir === "function") {
    window.libroSCP.abrir(entidadId);
  }
}

function refrescarEtiquetaLibroMenu() {
  const btnLibro = document.getElementById("btn-abrir-libro");
  if (!btnLibro) return;
  const baseLabel = typeof t === "function" ? t("libroEntidades") : "Libro SCP";
  let pendientes = 0;
  if (typeof window.libroSCP !== "undefined" && window.libroSCP && window.libroSCP.estado) {
    const total = (window.libroSCP.entidades || []).length * 4;
    const revelados = Object.values(window.libroSCP.estado.reveladosPorEntidad || {})
      .reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
    pendientes = Math.max(0, total - revelados);
  }
  btnLibro.textContent = pendientes > 0 ? `${baseLabel} (${pendientes} por revelar)` : `${baseLabel} (Completo)`;
}

function refrescarEtiquetaVolumenAmbiente() {
  const pct = Math.round(volumenAmbiente * 100);
  const label = document.getElementById("amb-vol-label");
  if (label) label.textContent = `${t("sonidoAmbiente")}: ${pct}%`;
}

function aplicarVolumenAmbiente() {
  refrescarEtiquetaVolumenAmbiente();
  if (typeof setVolumenAmbiente === "function") {
    setVolumenAmbiente(volumenAmbiente);
  } else {
    localStorage.setItem(AMB_VOL_KEY, String(volumenAmbiente));
  }
}

function ajustarVolumenAmbiente(delta) {
  const siguiente = Math.min(1, Math.max(0, Number((volumenAmbiente + delta).toFixed(2))));
  volumenAmbiente = siguiente;
  if (typeof setVolumenAmbiente === "function") {
    setVolumenAmbiente(siguiente);
  } else {
    localStorage.setItem(AMB_VOL_KEY, String(siguiente));
  }
  if (typeof desbloquearYArrancarAmbiente === "function") {
    desbloquearYArrancarAmbiente();
  }
  refrescarEtiquetaVolumenAmbiente();
}

function montarControlesMenuExtra() {
  const pauseEl = document.getElementById("pause-menu");
  const panel = pauseEl ? pauseEl.querySelector(".panel") : null;
  const btnLang = document.getElementById("btn-lang");
  if (panel && btnLang) {
    if (!document.getElementById("amb-vol-box")) {
      const volBox = document.createElement("div");
      volBox.id = "amb-vol-box";
      volBox.style.cssText = "width:100%;display:flex;align-items:center;gap:8px;background:rgba(30,41,59,.75);padding:8px 10px;border-radius:8px;border:1px solid rgba(255,255,255,.12)";

      const btnMenos = document.createElement("button");
      btnMenos.type = "button";
      btnMenos.className = "btn sec";
      btnMenos.style.cssText = "width:auto;padding:6px 12px";
      btnMenos.textContent = "-";
      btnMenos.onclick = () => ajustarVolumenAmbiente(-0.1);

      const lbl = document.createElement("span");
      lbl.id = "amb-vol-label";
      lbl.style.cssText = "flex:1;text-align:center;font-size:14px;font-weight:bold";

      const btnMas = document.createElement("button");
      btnMas.type = "button";
      btnMas.className = "btn sec";
      btnMas.style.cssText = "width:auto;padding:6px 12px";
      btnMas.textContent = "+";
      btnMas.onclick = () => ajustarVolumenAmbiente(0.1);

      volBox.appendChild(btnMenos);
      volBox.appendChild(lbl);
      volBox.appendChild(btnMas);

      const btnReiniciar = document.createElement("button");
      btnReiniciar.id = "btn-reiniciar-partida";
      btnReiniciar.type = "button";
      btnReiniciar.className = "btn sec";
      btnReiniciar.onclick = () => reiniciarPartidaDesdeMenu();

      panel.insertBefore(volBox, btnLang);
      panel.insertBefore(btnReiniciar, btnLang);
    }

    if (!document.getElementById("btn-abrir-mercado")) {
      const btnMercado = document.createElement("button");
      btnMercado.id = "btn-abrir-mercado";
      btnMercado.type = "button";
      btnMercado.className = "btn sec";
      btnMercado.textContent = typeof t === "function" ? t("mercado") : "Mercado";
      btnMercado.onclick = abrirMercado;
      panel.insertBefore(btnMercado, btnLang);
    }

    if (!document.getElementById("btn-abrir-libro")) {
      const btnLibro = document.createElement("button");
      btnLibro.id = "btn-abrir-libro";
      btnLibro.type = "button";
      btnLibro.className = "btn sec";
      btnLibro.onclick = () => abrirLibroSCP();
      panel.insertBefore(btnLibro, btnLang);
      refrescarEtiquetaLibroMenu();
    }
  }
}

function obtenerPlayerId() {
  let id = localStorage.getItem(PLAYER_ID_KEY);
  if (!id) {
    id = "p_" + Math.random().toString(36).slice(2, 10);
    localStorage.setItem(PLAYER_ID_KEY, id);
  }
  return id;
}

function guardarMiRecordLocal(pts) {
  try {
    const actual = Number(localStorage.getItem(MIS_PUNTOS_KEY)) || 0;
    if (pts > actual) {
      localStorage.setItem(MIS_PUNTOS_KEY, String(pts));
    }
  } catch {}
}

function obtenerMiRecordLocal() {
  try {
    return Number(localStorage.getItem(MIS_PUNTOS_KEY)) || 0;
  } catch {
    return 0;
  }
}

function obtenerLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const lista = raw ? JSON.parse(raw) : [];
    return Array.isArray(lista) ? lista : [];
  } catch {
    return [];
  }
}

async function obtenerPuntuacionesLeaderboard() {
  let lista = [];

  if (API_URL) {
    try {
      const res = await fetch(API_URL);
      if (res.ok) {
        const datos = await res.json();
        if (Array.isArray(datos)) lista = datos;
      }
    } catch {}
  } else {
    lista = obtenerLeaderboard();
  }

  return lista
    .filter(item => item)
    .map(item => ({
      nombre: String(item.nombre || t("anonimo")).slice(0, 16),
      pts: Number(item.pts) || 0,
      fecha: Number(item.fecha) || 0
    }))
    .sort((a, b) => b.pts - a.pts || a.fecha - b.fecha)
    .slice(0, 10);
}

async function actualizarRecordHUD() {
  const bestEl = document.getElementById("best");
  let ptsActuales = 0;
  try {
    if (typeof jug !== "undefined" && jug) ptsActuales = jug.pts || 0;
  } catch {}
  const recordLocal = obtenerMiRecordLocal();
  if (bestEl) bestEl.textContent = Math.max(recordLocal, ptsActuales);
}

async function guardarPuntuacion() {
  if (puntajeGuardado) return;
  const input = document.getElementById("player-name");
  const nombre = (input && input.value.trim()) ? input.value.trim().slice(0, 16) : t("anonimo");
  const pts = (typeof jug !== "undefined" && jug) ? (jug.pts || 0) : 0;
  const playerId = obtenerPlayerId();

  guardarMiRecordLocal(pts);

  if (API_URL) {
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ playerId, nombre, pts, fecha: Date.now() })
      });
    } catch {}
  } else {
    const lista = obtenerLeaderboard();
    lista.push({ playerId, nombre, pts, fecha: Date.now() });
    lista.sort((a, b) => b.pts - a.pts || a.fecha - b.fecha);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista.slice(0, 20)));
  }

  puntajeGuardado = true;
  const saveBox = document.getElementById("save-box");
  const savedMsg = document.getElementById("saved-msg");
  if (saveBox) saveBox.style.display = "none";
  if (savedMsg) savedMsg.style.display = "block";
  await actualizarRecordHUD();
  await abrirLeaderboard("go");
}

async function abrirLeaderboard(origen) {
  origenLeaderboard = origen || "pause";
  const lbModal = document.getElementById("lb-modal");
  const listEl = document.getElementById("lb-list");
  if (!lbModal || !listEl) return;

  lbModal.style.display = "flex";
  listEl.innerHTML = "";
  const liCargando = document.createElement("li");
  const spCargando = document.createElement("span");
  spCargando.textContent = t("gpsBuscando");
  liCargando.appendChild(spCargando);
  listEl.appendChild(liCargando);

  const puntuaciones = await obtenerPuntuacionesLeaderboard();
  listEl.innerHTML = "";

  if (puntuaciones.length === 0) {
    const li = document.createElement("li");
    li.textContent = t("sinPuntuaciones");
    listEl.appendChild(li);
    return;
  }

  puntuaciones.forEach((item, idx) => {
    const li = document.createElement("li");
    if (idx === 0) li.classList.add("top1");
    const spanNombre = document.createElement("span");
    spanNombre.textContent = `#${idx + 1} ${item.nombre}`;
    const spanPts = document.createElement("span");
    spanPts.textContent = item.pts;
    li.appendChild(spanNombre);
    li.appendChild(spanPts);
    listEl.appendChild(li);
  });
}

function cerrarLeaderboard() {
  const lbModal = document.getElementById("lb-modal");
  if (lbModal) lbModal.style.display = "none";
}

function togglePausa(forzarEstado) {
  if (!enPartida) return;
  if (typeof jug !== "undefined" && jug.dead) return;
  const pauseEl = document.getElementById("pause-menu");
  const lbModal = document.getElementById("lb-modal");
  const mModal = document.getElementById("market-modal");
  if (!pauseEl) return;

  if (typeof window.libroSCP !== "undefined" && window.libroSCP && window.libroSCP.abierto && forzarEstado === undefined) {
    window.libroSCP.cerrar();
    return;
  }

  if (mModal && mModal.style.display === "flex" && forzarEstado === undefined) {
    mModal.style.display = "none";
    return;
  }

  if (lbModal && lbModal.style.display === "flex" && forzarEstado === undefined) {
    lbModal.style.display = "none";
    return;
  }

  pausado = typeof forzarEstado === "boolean" ? forzarEstado : !pausado;
  pauseEl.style.display = pausado ? "flex" : "none";
  if (pausado) {
    montarControlesMenuExtra();
    refrescarEtiquetaLibroMenu();
    refrescarEtiquetaVolumenAmbiente();
    if (typeof desbloquearYArrancarAmbiente === "function") desbloquearYArrancarAmbiente();
    aplicarVolumenAmbiente();
  }
  if (pausado && typeof duracionOscuro !== "undefined") duracionOscuro = 0;
}

function reiniciarPartidaDesdeMenu() {
  enPartida = true;
  pausado = false;
  const pauseEl = document.getElementById("pause-menu");
  if (pauseEl) pauseEl.style.display = "none";
  if (typeof reset === "function") reset();
  aplicarVolumenAmbiente();
}

function muertePorEntidad(entidadId) {
  mostrarMuerte(entidadId);
}

function mostrarMuerte(entidadId = null) {
  if (typeof jug !== "undefined") jug.dead = true;
  pausado = false;
  puntajeGuardado = false;
  if (typeof duracionOscuro !== "undefined") duracionOscuro = 0;

  if (typeof detenerSonidoConstante5 === "function") {
    detenerSonidoConstante5();
  }

  const pts = (typeof jug !== "undefined" && jug) ? (jug.pts || 0) : 0;
  guardarMiRecordLocal(pts);
  actualizarRecordHUD();

  const finalPtsEl = document.getElementById("final-pts");
  if (finalPtsEl) finalPtsEl.textContent = String(pts);

  const saveBox = document.getElementById("save-box");
  const savedMsg = document.getElementById("saved-msg");
  if (saveBox) saveBox.style.display = "";
  if (savedMsg) savedMsg.style.display = "none";

  const goEl = document.getElementById("game-over");
  if (goEl) goEl.style.display = "flex";

  if (typeof window.libroSCP !== "undefined" && window.libroSCP && typeof window.libroSCP.registrarMuerte === "function") {
    window.libroSCP.registrarMuerte(entidadId);
    refrescarEtiquetaLibroMenu();
  }
}

if (typeof document !== "undefined") {
  const iniciarExtrasMenu = () => {
    corregirEstilosLibroSCP();
    montarControlesMenuExtra();
    refrescarEtiquetaVolumenAmbiente();
    refrescarEtiquetaLibroMenu();
    refrescarCreditosHUD();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarExtrasMenu, { once: true });
  } else {
    iniciarExtrasMenu();
  }

  if (!window._menuEscListenerListo) {
    window._menuEscListenerListo = true;
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      e.preventDefault();
      if (typeof togglePausa === "function") {
        togglePausa();
      }
    }, true);
  }
}

if (typeof window !== "undefined") {
  window.muertePorEntidad = muertePorEntidad;
  window.mostrarMuerte = mostrarMuerte;
  window.abrirLibroSCP = abrirLibroSCP;
  window.refrescarEtiquetaLibroMenu = refrescarEtiquetaLibroMenu;
}