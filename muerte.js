(function () {
  const MUERTE_OVERLAY_ID = "muerte-panel-overlay";
  let ultimaEntidadMuerte = null;
  let puntosMuerteActuales = 0;

  function obtenerTexto(clave, respaldo) {
    if (typeof t === "function") {
      const val = t(clave);
      if (val && val !== clave) return val;
    }
    return respaldo;
  }

  function obtenerNombreJugadorMuerte() {
    const inputMuerte = document.getElementById("muerte-player-name");
    const inputGo = document.getElementById("player-name");
    const raw = (inputMuerte && inputMuerte.value.trim())
      ? inputMuerte.value.trim()
      : ((inputGo && inputGo.value.trim()) ? inputGo.value.trim() : "");
    return raw ? raw.slice(0, 16) : obtenerTexto("anonimo", "Anónimo");
  }

  function leerPuntajesLocalesRespaldo() {
    const claves = [
      typeof STORAGE_KEY !== "undefined" ? STORAGE_KEY : null,
      "explorador2d_leaderboard_v1"
    ].filter(Boolean);

    for (const clave of claves) {
      try {
        const raw = localStorage.getItem(clave);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed
            .filter(item => item)
            .map(item => ({
              nombre: String(item.nombre || obtenerTexto("anonimo", "Anónimo")).slice(0, 16),
              pts: Number(item.pts) || 0,
              fecha: Number(item.fecha) || 0
            }))
            .sort((a, b) => b.pts - a.pts || a.fecha - b.fecha)
            .slice(0, 10);
        }
      } catch {}
    }
    return [];
  }

  function pintarListaLeaderboardRespaldo(listEl) {
    if (!listEl) return;
    const puntuaciones = leerPuntajesLocalesRespaldo();
    listEl.innerHTML = "";

    if (puntuaciones.length === 0) {
      const li = document.createElement("li");
      li.textContent = obtenerTexto("sinPuntuaciones", "Sin puntuaciones todavía");
      listEl.appendChild(li);
      return;
    }

    puntuaciones.forEach((item, idx) => {
      const li = document.createElement("li");
      if (idx === 0) li.classList.add("top1");
      const spanNombre = document.createElement("span");
      spanNombre.textContent = `#${idx + 1} ${item.nombre}`;
      const spanPts = document.createElement("span");
      spanPts.textContent = String(item.pts);
      li.appendChild(spanNombre);
      li.appendChild(spanPts);
      listEl.appendChild(li);
    });
  }

  async function abrirLeaderboardDesdeMuerte() {
    const lbModal = document.getElementById("lb-modal");
    const listEl = document.getElementById("lb-list");

    if (lbModal) {
      lbModal.style.zIndex = "40";
      lbModal.style.display = "flex";
    }

    if (typeof abrirLeaderboard === "function") {
      try {
        await abrirLeaderboard("go");
      } catch {}
    }

    if (listEl) {
      const tieneContenidoReal = Array.from(listEl.children).some(li => {
        const txt = (li.textContent || "").trim();
        return txt.length > 0 && !txt.includes("...");
      });
      if (!tieneContenidoReal) {
        pintarListaLeaderboardRespaldo(listEl);
      }
    }
  }

  async function guardarDesdePantallaMuerte() {
    if (typeof puntajeGuardado !== "undefined" && puntajeGuardado) return;

    const nombre = obtenerNombreJugadorMuerte();
    const inputGo = document.getElementById("player-name");
    if (inputGo) inputGo.value = nombre;

    const pts = (typeof jug !== "undefined" && jug && typeof jug.pts === "number")
      ? jug.pts
      : puntosMuerteActuales;

    if (typeof guardarPuntuacion === "function") {
      await guardarPuntuacion();
      const lbModal = document.getElementById("lb-modal");
      if (lbModal) lbModal.style.zIndex = "40";
    } else {
      try {
        if (typeof guardarMiRecordLocal === "function") guardarMiRecordLocal(pts);
        const lista = leerPuntajesLocalesRespaldo();
        lista.push({
          nombre,
          pts,
          fecha: Date.now()
        });
        lista.sort((a, b) => b.pts - a.pts || a.fecha - b.fecha);
        localStorage.setItem("explorador2d_leaderboard_v1", JSON.stringify(lista.slice(0, 20)));
        if (typeof actualizarRecordHUD === "function") await actualizarRecordHUD();
      } catch {}
    }

    const saveBox = document.getElementById("muerte-save-box");
    const savedMsg = document.getElementById("muerte-saved-msg");
    if (saveBox) saveBox.style.display = "none";
    if (savedMsg) savedMsg.style.display = "block";
  }

  function montarPantallaMuerte() {
    if (document.getElementById(MUERTE_OVERLAY_ID)) return;

    const overlay = document.createElement("div");
    overlay.id = MUERTE_OVERLAY_ID;
    overlay.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:30",
      "display:none",
      "align-items:center",
      "justify-content:center",
      "background:rgba(2, 4, 10, 0.88)",
      "backdrop-filter:blur(4px)",
      "padding:16px",
      "box-sizing:border-box"
    ].join(";");

    overlay.innerHTML = `
      <div id="muerte-card" style="width:100%;max-width:400px;background:rgba(15,23,42,0.96);border:1px solid rgba(239,68,68,0.45);border-radius:14px;padding:24px;display:flex;flex-direction:column;align-items:center;gap:12px;color:#fff;box-shadow:0 20px 50px rgba(0,0,0,0.65);box-sizing:border-box">
        <h2 id="muerte-titulo" style="margin:0;font-size:32px;color:#ef4444;letter-spacing:1px">HAS MUERTO</h2>
        <div style="font-size:16px;color:#e2e8f0">
          <span id="muerte-pts-label">Puntuación final:</span>
          <strong id="muerte-pts-valor" style="color:#fde047;font-size:18px;margin-left:4px">0</strong>
        </div>
        <div id="muerte-entidad-texto" style="font-size:12px;color:#94a3b8;min-height:14px;text-align:center"></div>

        <div id="muerte-save-box" style="width:100%;display:flex;flex-direction:column;gap:8px">
          <input id="muerte-player-name" type="text" maxlength="16" placeholder="Escribe tu nombre..." style="width:100%;padding:10px 12px;border-radius:8px;border:1px solid #475569;background:#0f172a;color:#fff;font-size:15px;outline:none;text-align:center;box-sizing:border-box" />
          <button type="button" id="muerte-btn-guardar" style="width:100%;padding:10px 16px;border:none;border-radius:8px;background:#2563eb;color:#fff;font-size:14px;font-weight:bold;cursor:pointer">
            Guardar en Leaderboard
          </button>
        </div>
        <p id="muerte-saved-msg" style="display:none;margin:0;color:#4ade80;font-size:14px;font-weight:bold">¡Puntuación guardada!</p>

        <button type="button" id="muerte-btn-reiniciar" style="width:100%;padding:11px 16px;border:none;border-radius:8px;background:#dc2626;color:#fff;font-size:15px;font-weight:bold;cursor:pointer">
          Volver a jugar
        </button>

        <button type="button" id="muerte-btn-libro" style="width:100%;padding:10px 16px;border:none;border-radius:8px;background:#334155;color:#fff;font-size:14px;font-weight:bold;cursor:pointer">
          Libro SCP
        </button>

        <button type="button" id="muerte-btn-leaderboard" style="width:100%;padding:10px 16px;border:none;border-radius:8px;background:#334155;color:#fff;font-size:14px;font-weight:bold;cursor:pointer">
          Ver Leaderboard
        </button>
      </div>
    `;

    document.body.appendChild(overlay);

    const inputMuerte = document.getElementById("muerte-player-name");
    if (inputMuerte) {
      inputMuerte.addEventListener("keydown", (e) => {
        e.stopPropagation();
        if (e.key === "Enter") {
          e.preventDefault();
          guardarDesdePantallaMuerte();
        }
      });
    }

    document.getElementById("muerte-btn-guardar").onclick = () => {
      guardarDesdePantallaMuerte();
    };

    document.getElementById("muerte-btn-reiniciar").onclick = () => {
      reiniciarDesdeMuerte();
    };

    document.getElementById("muerte-btn-libro").onclick = () => {
      if (typeof abrirLibroSCP === "function") {
        abrirLibroSCP(ultimaEntidadMuerte);
      } else if (window.libroSCP && typeof window.libroSCP.abrir === "function") {
        window.libroSCP.abrir(ultimaEntidadMuerte);
      }
    };

    document.getElementById("muerte-btn-leaderboard").onclick = () => {
      abrirLeaderboardDesdeMuerte();
    };
  }

  function actualizarTextosMuerte(pts, entidadId) {
    const titulo = document.getElementById("muerte-titulo");
    const ptsLabel = document.getElementById("muerte-pts-label");
    const ptsValor = document.getElementById("muerte-pts-valor");
    const entTexto = document.getElementById("muerte-entidad-texto");
    const inputMuerte = document.getElementById("muerte-player-name");
    const btnGuardar = document.getElementById("muerte-btn-guardar");
    const savedMsg = document.getElementById("muerte-saved-msg");
    const btnReiniciar = document.getElementById("muerte-btn-reiniciar");
    const btnLibro = document.getElementById("muerte-btn-libro");
    const btnLb = document.getElementById("muerte-btn-leaderboard");

    if (titulo) titulo.textContent = obtenerTexto("muerteTitulo", "HAS MUERTO");
    if (ptsLabel) ptsLabel.textContent = obtenerTexto("puntuacionFinal", "Puntuación final:");
    if (ptsValor) ptsValor.textContent = String(pts);
    if (inputMuerte) inputMuerte.placeholder = obtenerTexto("placeholderNombre", "Escribe tu nombre...");
    if (btnGuardar) btnGuardar.textContent = obtenerTexto("guardar", "Guardar en Leaderboard");
    if (savedMsg) savedMsg.textContent = obtenerTexto("guardadoMsg", "¡Puntuación guardada!");
    if (btnReiniciar) btnReiniciar.textContent = obtenerTexto("volverJugar", "Volver a jugar");
    if (btnLibro) btnLibro.textContent = obtenerTexto("libroEntidades", "Libro SCP");
    if (btnLb) btnLb.textContent = obtenerTexto("verLeaderboard", "Ver Leaderboard");

    if (entTexto) {
      entTexto.textContent = entidadId ? `Entidad: ${String(entidadId).toUpperCase()}` : "";
    }
  }

  function ocultarPantallaMuerte() {
    const overlay = document.getElementById(MUERTE_OVERLAY_ID);
    if (overlay) overlay.style.display = "none";
    const goEl = document.getElementById("go");
    if (goEl) goEl.style.display = "none";
    const lbModal = document.getElementById("lb-modal");
    if (lbModal) lbModal.style.display = "none";
  }

  function reiniciarDesdeMuerte() {
    ocultarPantallaMuerte();

    const pauseEl = document.getElementById("pause-menu");
    if (pauseEl) pauseEl.style.display = "none";

    try {
      if (typeof jug !== "undefined" && jug) {
        jug.dead = false;
        jug.pts = 0;
      }
    } catch {}

    try {
      if (typeof pausado !== "undefined") pausado = false;
      if (typeof enPartida !== "undefined") enPartida = true;
      if (typeof puntajeGuardado !== "undefined") puntajeGuardado = false;
      if (typeof duracionOscuro !== "undefined") duracionOscuro = 0;
    } catch {}

    if (typeof reset === "function") {
      reset();
    } else if (typeof reiniciarPartidaDesdeMenu === "function") {
      reiniciarPartidaDesdeMenu();
    }

    if (typeof aplicarVolumenAmbiente === "function") {
      aplicarVolumenAmbiente();
    }
  }

  function mostrarPantallaMuerte(entidadId = null) {
    montarPantallaMuerte();
    ultimaEntidadMuerte = entidadId || null;

    try {
      if (typeof jug !== "undefined" && jug) jug.dead = true;
      if (typeof pausado !== "undefined") pausado = false;
      if (typeof enPartida !== "undefined") enPartida = false;
      if (typeof puntajeGuardado !== "undefined") puntajeGuardado = false;
      if (typeof duracionOscuro !== "undefined") duracionOscuro = 0;
    } catch {}

    try {
      if (typeof detenerSonidoConstante5 === "function") {
        detenerSonidoConstante5();
      }
    } catch {}

    let pts = 0;
    try {
      if (typeof jug !== "undefined" && jug) pts = jug.pts || 0;
    } catch {}
    puntosMuerteActuales = pts;

    try {
      if (typeof guardarMiRecordLocal === "function") guardarMiRecordLocal(pts);
      if (typeof actualizarRecordHUD === "function") actualizarRecordHUD();
    } catch {}

    const fptsEl = document.getElementById("fpts");
    if (fptsEl) fptsEl.textContent = String(pts);

    const saveBox = document.getElementById("muerte-save-box");
    const savedMsg = document.getElementById("muerte-saved-msg");
    if (saveBox) saveBox.style.display = "flex";
    if (savedMsg) savedMsg.style.display = "none";

    try {
      if (window.libroSCP && typeof window.libroSCP.registrarMuerte === "function") {
        window.libroSCP.registrarMuerte(entidadId);
      }
      if (typeof refrescarEtiquetaLibroMenu === "function") {
        refrescarEtiquetaLibroMenu();
      }
    } catch {}

    actualizarTextosMuerte(pts, entidadId);

    const overlay = document.getElementById(MUERTE_OVERLAY_ID);
    if (overlay) overlay.style.display = "flex";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", montarPantallaMuerte, { once: true });
  } else {
    montarPantallaMuerte();
  }

  window.mostrarPantallaMuerte = mostrarPantallaMuerte;
  window.ocultarPantallaMuerte = ocultarPantallaMuerte;
  window.reiniciarDesdeMuerte = reiniciarDesdeMuerte;
  window.mostrarMuerte = mostrarPantallaMuerte;
  window.muertePorEntidad = mostrarPantallaMuerte;
})();