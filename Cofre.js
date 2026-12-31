(function () {
  const DURACION_APERTURA_SEG = 5;
  const ANCHO_COFRE = 68;
  const ALTO_COFRE = 46;
  const TOLERANCIA_QUIETO_PX = 2;
  const INTERVALO_SONIDO_APERTURA_SEG = 0.28;
  const CLAVE_SEMILLA_COFRES = "explorador2d_semilla_cofres_v1";

  // Probabilidad baja por sector (12%)
  const PROB_COFRE_SECTOR = 0.12;
  // Distancia mínima entre cofres para evitar que haya más de 1 en la zona
  const DISTANCIA_MIN_ENTRE_COFRES = 720;

  const TABLA_BOTIN = [
    { tipo: "documentos", peso: 55 },
    { tipo: "armas", peso: 35 },
    { tipo: "gps", peso: 10 }
  ];

  const cofres = [];
  let timerSonidoApertura = 0;

  function generarNuevaSemillaCofres() {
    const nueva = Math.floor(Math.random() * 1000000000) + 1;
    try {
      localStorage.setItem(CLAVE_SEMILLA_COFRES, String(nueva));
    } catch (_) {}
    return nueva;
  }

  let semillaCofres = generarNuevaSemillaCofres();

  function hashCofre(a, b, salto = 0) {
    const n = Math.sin(a * 127.1 + b * 311.7 + salto * 74.7 + semillaCofres * 19.19) * 43758.5453123;
    return n - Math.floor(n);
  }

  function textoCofre(clave, respaldo) {
    if (typeof t === "function") {
      const trad = t(clave);
      if (trad && trad !== clave) return trad;
    }
    return respaldo;
  }

  function crearCofre(x, y, id) {
    return {
      id: id || "cofre_" + Math.random().toString(36).slice(2, 9),
      x: Number(x) || 0,
      y: Number(y) || 0,
      ancho: ANCHO_COFRE,
      alto: ALTO_COFRE,
      abierto: false,
      progresoSeg: 0,
      inicioX: null,
      inicioY: null,
      botin: null
    };
  }

  function hayOtroCofreCerca(cx, cy) {
    return cofres.some(c => Math.hypot(c.x - cx, c.y - cy) < DISTANCIA_MIN_ENTRE_COFRES);
  }

  function intentarSpawnCofre(col, fil, x0, y0, paredes) {
    if (col === 0 && fil === 0) return null;
    const tamSector = typeof S === "number" && S > 0 ? S : 440;

    if (hashCofre(col + 503, fil + 709, 1) >= PROB_COFRE_SECTOR) return null;

    const halfW = ANCHO_COFRE / 2 + 10;
    const halfH = ALTO_COFRE / 2 + 10;

    for (let i = 0; i < 14; i++) {
      const rx1 = hashCofre(col + i * 29, fil + 61, i + 2);
      const rx2 = hashCofre(col + 97, fil + i * 31, i + 20);
      const cx = x0 + 55 + rx1 * Math.max(40, tamSector - 110);
      const cy = y0 + 55 + rx2 * Math.max(40, tamSector - 110);

      if (hayOtroCofreCerca(cx, cy)) continue;

      const choca = Array.isArray(paredes) && paredes.some(
        p => cx + halfW > p.x && cx - halfW < p.x + p.w && cy + halfH > p.y && cy - halfH < p.y + p.h
      );

      if (!choca) {
        const c = crearCofre(cx, cy, `cofre_${col}_${fil}_${semillaCofres}`);
        cofres.push(c);
        return c;
      }
    }

    return null;
  }

  function resetCofres() {
    cofres.length = 0;
    timerSonidoApertura = 0;
    semillaCofres = generarNuevaSemillaCofres();
  }

  function obtenerCofres() {
    return cofres;
  }

  function sortearTipoBotin() {
    const total = TABLA_BOTIN.reduce((acc, item) => acc + item.peso, 0);
    let r = Math.random() * total;
    for (const item of TABLA_BOTIN) {
      r -= item.peso;
      if (r <= 0) return item.tipo;
    }
    return "documentos";
  }

  function sndProgresoCofre(ratioProgreso) {
    if (typeof initAudio === "function") initAudio();
    if (typeof actx === "undefined" || !actx) return;
    const tAudio = actx.currentTime;
    const o = actx.createOscillator();
    const g = actx.createGain();
    const freqBase = 240 + Math.max(0, Math.min(1, ratioProgreso)) * 260;

    o.type = "triangle";
    o.frequency.setValueAtTime(freqBase, tAudio);
    o.frequency.exponentialRampToValueAtTime(freqBase * 1.18, tAudio + 0.09);

    g.gain.setValueAtTime(0.06, tAudio);
    g.gain.exponentialRampToValueAtTime(0.001, tAudio + 0.1);

    o.connect(g);
    g.connect(actx.destination);
    if (typeof rev !== "undefined" && rev) g.connect(rev);

    o.start(tAudio);
    o.stop(tAudio + 0.1);
  }

  function entregarBotinAlJugador(tipo, cofre) {
    let recompensa = null;

    if (tipo === "documentos") {
      const docs = 3;
      const ptsGanados = docs * 10;
      if (typeof jug !== "undefined" && jug) {
        jug.pts = (Number(jug.pts) || 0) + ptsGanados;
        jug.documentos = (Number(jug.documentos) || 0) + docs;
      }
      const ptsEl = document.getElementById("pts");
      if (ptsEl && typeof jug !== "undefined" && jug) {
        ptsEl.textContent = jug.pts;
      }
      if (typeof procesarPuntosParaCreditos === "function") {
        procesarPuntosParaCreditos(ptsGanados);
      }
      if (typeof actualizarRecordHUD === "function") {
        actualizarRecordHUD();
      }
      recompensa = {
        tipo: "documentos",
        cantidad: docs,
        puntos: ptsGanados,
        claveBotin: "cofreBotinDocs",
        etiqueta: "+3 Documentos (+30 pts)"
      };
    } else if (tipo === "armas") {
      const balasAñadidas = 20;
      const tope = typeof MAX_BALAS === "number" ? MAX_BALAS : 50;
      if (typeof tienePistola !== "undefined") {
        tienePistola = true;
      }
      if (typeof balasRestantes !== "undefined") {
        balasRestantes = Math.min(tope, (Number(balasRestantes) || 0) + balasAñadidas);
        const ammoEl = document.getElementById("ammo");
        if (ammoEl) ammoEl.textContent = balasRestantes;
      }
      const ammoHud = document.getElementById("ammo-hud");
      if (ammoHud) ammoHud.style.display = "block";

      if (typeof jug !== "undefined" && jug) {
        jug.pistolas = (Number(jug.pistolas) || 0) + 2;
      }

      recompensa = {
        tipo: "armas",
        cantidad: 2,
        balas: balasAñadidas,
        claveBotin: "cofreBotinArmas",
        etiqueta: "+2 Pistolas (+20 balas)"
      };
    } else {
      if (typeof gpsItems !== "undefined" && Array.isArray(gpsItems)) {
        gpsItems.length = 0;
      }
      if (typeof tieneGPS !== "undefined") {
        tieneGPS = true;
      }
      if (typeof jug !== "undefined" && jug) {
        jug.tieneGPS = true;
        jug.gps = true;
      }
      const gpsHud = document.getElementById("gps-hud");
      if (gpsHud) gpsHud.style.display = "flex";
      if (typeof actualizarGPS === "function") actualizarGPS(0);

      recompensa = {
        tipo: "gps",
        cantidad: 1,
        raro: true,
        claveBotin: "cofreBotinGps",
        etiqueta: "¡GPS obtenido!"
      };
    }

    if (typeof window.onBotinCofreObtenido === "function") {
      window.onBotinCofreObtenido(recompensa, cofre);
    }

    return recompensa;
  }

  function estaEncimaDelCofre(px, py, radioJugador, cofre) {
    const margen = Math.max(4, (Number(radioJugador) || 18) * 0.35);
    const halfW = cofre.ancho / 2 + margen;
    const halfH = cofre.alto / 2 + margen;
    return Math.abs(px - cofre.x) <= halfW && Math.abs(py - cofre.y) <= halfH;
  }

  function puedeInteractuar(cofre, jugadorObj) {
    if (!cofre || cofre.abierto || !jugadorObj) return false;
    return estaEncimaDelCofre(jugadorObj.x, jugadorObj.y, jugadorObj.r, cofre);
  }

  function jugadorEstaQuieto(cofre, jugadorObj) {
    if (cofre.inicioX === null || cofre.inicioY === null) return true;
    return Math.hypot(jugadorObj.x - cofre.inicioX, jugadorObj.y - cofre.inicioY) <= TOLERANCIA_QUIETO_PX;
  }

  function reiniciarProgreso(cofre) {
    cofre.progresoSeg = 0;
    cofre.inicioX = null;
    cofre.inicioY = null;
  }

  function actualizarCofres(dtSeg, jugadorObj, estaPausado) {
    const dt = Number.isFinite(dtSeg) && dtSeg > 0 ? Math.min(dtSeg, 0.25) : 0;
    if (estaPausado || !jugadorObj || jugadorObj.dead) return;

    const pulsaR = typeof keys !== "undefined" && Boolean(keys.r);
    let abriendoAlguno = false;

    for (const c of cofres) {
      if (c.abierto) continue;

      const encima = puedeInteractuar(c, jugadorObj);
      if (encima && pulsaR) {
        if (c.inicioX === null || c.inicioY === null) {
          c.inicioX = jugadorObj.x;
          c.inicioY = jugadorObj.y;
        }

        if (!jugadorEstaQuieto(c, jugadorObj)) {
          reiniciarProgreso(c);
          continue;
        }

        c.progresoSeg += dt;
        abriendoAlguno = true;

        if (c.progresoSeg >= DURACION_APERTURA_SEG) {
          c.progresoSeg = DURACION_APERTURA_SEG;
          c.inicioX = null;
          c.inicioY = null;
          c.abierto = true;
          const tipo = sortearTipoBotin();
          c.botin = entregarBotinAlJugador(tipo, c);
        }
      } else if (c.progresoSeg > 0 || c.inicioX !== null) {
        reiniciarProgreso(c);
      }
    }

    if (abriendoAlguno) {
      timerSonidoApertura -= dt;
      if (timerSonidoApertura <= 0) {
        timerSonidoApertura = INTERVALO_SONIDO_APERTURA_SEG;
        const activo = cofres.find(c => !c.abierto && c.progresoSeg > 0);
        sndProgresoCofre(activo ? activo.progresoSeg / DURACION_APERTURA_SEG : 0);
      }
    } else {
      timerSonidoApertura = 0;
    }
  }

  function dibujarCofres(ctxTarget, jugadorObj, camX = 0, camY = 0) {
    if (!ctxTarget) return;

    for (const c of cofres) {
      const x = c.x - camX;
      const y = c.y - camY;
      const left = x - c.ancho / 2;
      const top = y - c.alto / 2;
      const encima = !c.abierto && puedeInteractuar(c, jugadorObj);

      ctxTarget.save();

      ctxTarget.fillStyle = "rgba(0, 0, 0, 0.35)";
      ctxTarget.beginPath();
      ctxTarget.roundRect(left + 3, top + 4, c.ancho, c.alto, 6);
      ctxTarget.fill();

      ctxTarget.fillStyle = c.abierto ? "#475569" : "#64748b";
      ctxTarget.strokeStyle = "#1e293b";
      ctxTarget.lineWidth = 2.2;
      ctxTarget.beginPath();
      ctxTarget.roundRect(left, top, c.ancho, c.alto, 6);
      ctxTarget.fill();
      ctxTarget.stroke();

      ctxTarget.fillStyle = c.abierto ? "#334155" : "#94a3b8";
      ctxTarget.beginPath();
      ctxTarget.roundRect(left + 3, top + 3, c.ancho - 6, c.alto * 0.42, 4);
      ctxTarget.fill();

      ctxTarget.fillStyle = c.abierto ? "#64748b" : "#cbd5e1";
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.lineWidth = 1.5;
      ctxTarget.beginPath();
      ctxTarget.roundRect(x - 6, y - 5, 12, 12, 2.5);
      ctxTarget.fill();
      ctxTarget.stroke();

      if (!c.abierto && c.progresoSeg > 0) {
        const ratio = Math.min(1, c.progresoSeg / DURACION_APERTURA_SEG);
        const barW = c.ancho + 12;
        const barH = 8;
        const barX = x - barW / 2;
        const barY = top - 18;

        ctxTarget.fillStyle = "rgba(15, 23, 42, 0.92)";
        ctxTarget.beginPath();
        ctxTarget.roundRect(barX, barY, barW, barH, 4);
        ctxTarget.fill();

        ctxTarget.fillStyle = "#38bdf8";
        ctxTarget.beginPath();
        ctxTarget.roundRect(barX + 1, barY + 1, (barW - 2) * ratio, barH - 2, 3);
        ctxTarget.fill();

        const restante = Math.max(0, DURACION_APERTURA_SEG - c.progresoSeg).toFixed(1);
        ctxTarget.fillStyle = "#f8fafc";
        ctxTarget.font = "bold 11px system-ui, sans-serif";
        ctxTarget.textAlign = "center";
        ctxTarget.fillText(`${restante}s`, x, barY - 4);
      } else if (encima) {
        ctxTarget.fillStyle = "#e2e8f0";
        ctxTarget.font = "bold 11px system-ui, sans-serif";
        ctxTarget.textAlign = "center";
        ctxTarget.fillText(textoCofre("cofreAbrirHint", "Quieto + [R] (5s)"), x, top - 8);
      } else if (c.abierto && c.botin) {
        ctxTarget.fillStyle = "#e2e8f0";
        ctxTarget.font = "bold 10px system-ui, sans-serif";
        ctxTarget.textAlign = "center";
        ctxTarget.fillText(textoCofre(c.botin.claveBotin, c.botin.etiqueta), x, top - 6);
      }

      ctxTarget.restore();
    }
  }

  window.intentarSpawnCofre = intentarSpawnCofre;
  window.resetCofres = resetCofres;
  window.obtenerCofres = obtenerCofres;
  window.actualizarCofres = actualizarCofres;
  window.dibujarCofres = dibujarCofres;
})();