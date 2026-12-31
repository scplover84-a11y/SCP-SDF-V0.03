const c = document.getElementById("c"), ctx = c.getContext("2d");
const dc = document.createElement("canvas"), dctx = dc.getContext("2d");
const $ = id => document.getElementById(id);

const fit = () => {
  c.width = dc.width = Math.max(1, innerWidth);
  c.height = dc.height = Math.max(1, innerHeight);
};
addEventListener("resize", fit);
fit();

const jug = {
  x: S / 2,
  y: S / 2,
  r: 18,
  v: 250,
  ang: 0,
  on: false,
  pts: 0,
  slow: 0,
  dead: false,
  step: 0,
  colorRelleno: "#2563eb",
  colorContorno: "#000000",
  forma: "circulo",
  sombrero: "ninguno"
};
const keys = {}, rat = { x: c.width / 2, y: c.height / 2 };

const MAPA_ENTIDAD_LIBRO = {
  1: "scp-106",
  "1": "scp-106",
  ene: "scp-106",
  "scp-106": "scp-106",
  2: "scp-173",
  "2": "scp-173",
  acechadores: "scp-173",
  "scp-173": "scp-173",
  3: "scp-096",
  "3": "scp-096",
  llorones: "scp-096",
  "scp-096": "scp-096",
  4: "scp-049",
  "4": "scp-049",
  entidades4: "scp-049",
  "scp-049": "scp-049",
  5: "scp-457",
  "5": "scp-457",
  ene5: "scp-457",
  fuego5: "scp-457",
  "scp-457": "scp-457"
};

function muertePorEntidad(origenEntidad) {
  const idLibro = MAPA_ENTIDAD_LIBRO[origenEntidad] || null;
  if (typeof mostrarMuerte === "function") {
    mostrarMuerte(idLibro);
  }
}

if (typeof window !== "undefined") {
  window.muertePorEntidad = muertePorEntidad;
}

function reset() {
  Object.assign(jug, { x: S / 2, y: S / 2, on: false, pts: 0, slow: 0, dead: false, step: 0 });
  if (typeof pausado !== "undefined") pausado = false;
  if (typeof duracionOscuro !== "undefined") duracionOscuro = 0;

  $("pts").textContent = "0";
  $("st").textContent = "APAGADA";
  $("st").style.color = "#f87171";
  $("sl").style.display = "none";
  $("go").style.display = "none";
  $("pause-menu").style.display = "none";
  $("lb-modal").style.display = "none";
  const mModal = $("market-modal");
  if (mModal) mModal.style.display = "none";

  if (typeof regenerarSemillaMundo === "function") {
    regenerarSemillaMundo();
  } else {
    cache.clear();
  }
  if (typeof regenerarSemillaBarriles === "function") {
    regenerarSemillaBarriles();
  }
  ene.length = 0;
  ras.length = 0;
  estadoEne1 = "libre";
  timerCiclo1 = 0;

  if (typeof resetCofres === "function") resetCofres();
  if (typeof resetEntidad2 === "function") resetEntidad2();
  if (typeof resetEntidad3 === "function") resetEntidad3();
  if (typeof resetEntidad4 === "function") resetEntidad4();
  if (typeof resetEntidad5 === "function") resetEntidad5();
  if (typeof resetDirector === "function") resetDirector();
  if (typeof resetArma === "function") resetArma();
  if (typeof resetGPS === "function") resetGPS();
  if (typeof resetAmbiente === "function") resetAmbiente();
  if (typeof resetProgresoCreditos === "function") resetProgresoCreditos();
  if (typeof aplicarCosmeticaJugador === "function") aplicarCosmeticaJugador();
  if (typeof actualizarRecordHUD === "function") actualizarRecordHUD();
  if (typeof refrescarCreditosHUD === "function") refrescarCreditosHUD();
}

addEventListener("keydown", e => {
  const estaPausado = typeof pausado !== "undefined" && pausado;
  if (estaPausado || jug.dead) return;
  initAudio();
  const k = e.key.toLowerCase();
  keys[k] = true;
  if (k === "e" && !e.repeat) {
    jug.on = !jug.on;
    $("st").textContent = jug.on ? "ENCENDIDA" : "APAGADA";
    $("st").style.color = jug.on ? "#fde047" : "#f87171";
  }
});

addEventListener("keyup", e => { keys[e.key.toLowerCase()] = false; });
addEventListener("mousemove", e => {
  const estaPausado = typeof pausado !== "undefined" && pausado;
  if (!estaPausado) { rat.x = e.clientX; rat.y = e.clientY; }
});
addEventListener("mousedown", () => {
  const estaPausado = typeof pausado !== "undefined" && pausado;
  if (!estaPausado && !jug.dead) initAudio();
});

let last = performance.now();

function loop(now) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
  last = now;
  const estaPausado = typeof pausado !== "undefined" && pausado;

  try {
    const barrilesCerca = [];
    const paredesCerca = [];

    if (!jug.dead && !estaPausado) {
      if (jug.slow > 0) {
        jug.slow = Math.max(0, jug.slow - dt);
        $("sl").style.display = "block";
        $("sl").textContent = `¡RALENTIZADO! (${jug.slow.toFixed(1)}s)`;
      } else {
        $("sl").style.display = "none";
      }

      const vel = jug.slow > 0 ? jug.v * 0.45 : jug.v;
      let mx = (keys.d ? 1 : 0) - (keys.a ? 1 : 0);
      let my = (keys.s ? 1 : 0) - (keys.w ? 1 : 0);
      if (mx || my) {
        if (mx && my) { mx *= 0.7071; my *= 0.7071; }
        jug.x += mx * vel * dt;
        jug.y += my * vel * dt;
        jug.step += dt;
        if (jug.step >= (jug.slow > 0 ? 0.52 : 0.32)) { jug.step = 0; sndJug(); }
      } else {
        jug.step = 0.25;
      }

      const cj = Math.floor(jug.x / S), fj = Math.floor(jug.y / S);

      for (let i = -1; i <= 1; i++) {
        for (let j = -1; j <= 1; j++) {
          const s = getSec(cj + i, fj + j);
          if (Array.isArray(s.barriles)) {
            for (const b of s.barriles) barrilesCerca.push(b);
          }
          for (const p of s.w) {
            paredesCerca.push(p);
            if (p.tipoColision === "circulo") {
              const dx = jug.x - p.x;
              const dy = jug.y - p.y;
              const dist = Math.hypot(dx, dy);
              const minDist = jug.r + p.r;
              if (dist < minDist) {
                if (dist === 0) {
                  jug.y -= minDist;
                } else {
                  const empujar = minDist - dist;
                  jug.x += (dx / dist) * empujar;
                  jug.y += (dy / dist) * empujar;
                }
              }
              continue;
            }

            const nx = Math.max(p.x, Math.min(jug.x, p.x + p.w));
            const ny = Math.max(p.y, Math.min(jug.y, p.y + p.h));
            const dx = jug.x - nx, dy = jug.y - ny, d2 = dx * dx + dy * dy;
            if (d2 < jug.r * jug.r) {
              if (p.fuego5) {
                muertePorEntidad("scp-457");
                break;
              }
              const d = Math.sqrt(d2);
              if (d === 0) jug.y = p.y - jug.r;
              else { const o = jug.r - d; jug.x += dx / d * o; jug.y += dy / d * o; }
            }
          }
          if (jug.dead) break;
          if (s.doc && !s.doc.ok && Math.hypot(jug.x - s.doc.x, jug.y - s.doc.y) < jug.r + 12) {
            s.doc.ok = true;
            jug.pts += 10;
            $("pts").textContent = jug.pts;
            if (typeof procesarPuntosParaCreditos === "function") procesarPuntosParaCreditos(10);
            if (typeof actualizarRecordHUD === "function") actualizarRecordHUD();
          }
        }
        if (jug.dead) break;
      }

      if (!jug.dead && typeof actualizarBarrilesSCP === "function" && typeof empujarBarrilConCirculo === "function") {
        actualizarBarrilesSCP(barrilesCerca, paredesCerca, dt * 60);
        for (const b of barrilesCerca) {
          const res = empujarBarrilConCirculo(b, jug.x, jug.y, jug.r, 0.25);
          if (res.colisiono && res.overlap > 0) {
            jug.x -= res.nx * res.overlap;
            jug.y -= res.ny * res.overlap;
          }
        }
      }

      if (typeof actualizarCofres === "function") actualizarCofres(dt, jug, estaPausado);
      if (typeof actualizarDirector === "function") actualizarDirector(dt);

      if (estadoEne1 === "persiguiendo") {
        timerCiclo1 -= dt;
        if (timerCiclo1 <= 0) {
          ene.length = 0;
          estadoEne1 = "libre";
          if (typeof notificarEntidadTerminada === "function") notificarEntidadTerminada();
        }
      }

      for (let i = ene.length - 1; i >= 0; i--) {
        const e = ene[i], dist = Math.hypot(jug.x - e.x, jug.y - e.y);
        if (dist > 1600) {
          const ang = Math.random() * Math.PI * 2;
          e.x = jug.x + Math.cos(ang) * 800;
          e.y = jug.y + Math.sin(ang) * 800;
          continue;
        }
        if (dist < jug.r + e.r) { muertePorEntidad("scp-106"); break; }
        if (dist > 1) { e.x += (jug.x - e.x) / dist * e.v * dt; e.y += (jug.y - e.y) / dist * e.v * dt; }
        e.t += dt; if (e.t >= 0.18) { e.t = 0; ras.push({ x: e.x, y: e.y, r: 16, vida: 7 }); }
        e.st += dt; if (e.st >= 0.95) { e.st = 0; sndEne(dist); }
      }

      for (let i = ras.length - 1; i >= 0; i--) {
        const r = ras[i];
        r.vida -= dt;
        if (r.vida <= 0) { ras.splice(i, 1); continue; }
        if (Math.hypot(jug.x - r.x, jug.y - r.y) < jug.r + r.r) jug.slow = 3;
      }

      if (typeof actualizarEntidad2 === "function") actualizarEntidad2(dt);
      if (typeof actualizarEntidad3 === "function") actualizarEntidad3(dt);
      if (typeof actualizarEntidad4 === "function") actualizarEntidad4(dt);
      if (typeof actualizarEntidad5 === "function") actualizarEntidad5(dt);
      if (typeof actualizarArma === "function") actualizarArma(dt);
      if (typeof actualizarGPS === "function") actualizarGPS(dt);
      if (typeof actualizarAmbiente === "function") actualizarAmbiente(dt);
    }

    const cx = c.width / 2, cy = c.height / 2, camX = jug.x - cx, camY = jug.y - cy;
    jug.ang = Math.atan2(rat.y - cy, rat.x - cx);

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "#1e293b";
    ctx.fillRect(0, 0, c.width, c.height);

    ctx.strokeStyle = "#273549";
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = Math.floor(camX / 55) * 55; x < camX + c.width + 55; x += 55) {
      ctx.moveTo(x - camX, 0); ctx.lineTo(x - camX, c.height);
    }
    for (let y = Math.floor(camY / 55) * 55; y < camY + c.height + 55; y += 55) {
      ctx.moveTo(0, y - camY); ctx.lineTo(c.width, y - camY);
    }
    ctx.stroke();

    if (typeof dibujarSueloSalsaTomate === "function") {
      dibujarSueloSalsaTomate(ctx, barrilesCerca, camX, camY);
    }

    for (const r of ras) {
      ctx.beginPath();
      ctx.arc(r.x - camX, r.y - camY, r.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(3,5,10,${Math.min(0.75, r.vida / 3)})`;
      ctx.fill();
    }

    for (let i = Math.floor(camX / S) - 1; i <= Math.floor((camX + c.width) / S) + 1; i++) {
      for (let j = Math.floor(camY / S) - 1; j <= Math.floor((camY + c.height) / S) + 1; j++) {
        const s = getSec(i, j);
        if (s.doc && !s.doc.ok) {
          ctx.save();
          ctx.translate(s.doc.x - camX, s.doc.y - camY);
          ctx.rotate(s.doc.a);
          ctx.fillStyle = "#f8fafc"; ctx.fillRect(-8, -10, 16, 20);
          ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 1.5; ctx.strokeRect(-8, -10, 16, 20);
          ctx.fillStyle = "#64748b";
          ctx.fillRect(-5, -6, 10, 2); ctx.fillRect(-5, -2, 10, 2); ctx.fillRect(-5, 2, 7, 2);
          ctx.restore();
        }
        if (Array.isArray(s.plantas)) {
          for (const pl of s.plantas) {
            const px = pl.x - camX, py = pl.y - camY;

            ctx.beginPath();
            ctx.arc(px, py, pl.radioMaceta, 0, Math.PI * 2);
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = "#ffffff";
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(px, py, Math.max(2, pl.radioMaceta - 1.25), 0, Math.PI * 2);
            ctx.fillStyle = "#5c3a21";
            ctx.fill();

            ctx.save();
            ctx.translate(px, py);
            ctx.rotate(pl.rotacionEstrella);
            ctx.beginPath();
            const pasos = pl.puntasEstrella * 2;
            for (let k = 0; k < pasos; k++) {
              const ang = (k * Math.PI) / pl.puntasEstrella;
              const rad = k % 2 === 0 ? pl.radioExterior : pl.radioInterior;
              const vx = Math.cos(ang) * rad;
              const vy = Math.sin(ang) * rad;
              if (k === 0) ctx.moveTo(vx, vy);
              else ctx.lineTo(vx, vy);
            }
            ctx.closePath();
            ctx.fillStyle = "#22c55e";
            ctx.fill();
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = "#14532d";
            ctx.stroke();
            ctx.restore();
          }
        }
        if (typeof dibujarBarrilesSCP === "function") {
          dibujarBarrilesSCP(ctx, s.barriles, camX, camY);
        }
        for (const p of s.w) {
          if (p.tipoColision === "circulo" || p.tipoProp === "barril_tumbado") continue;
          ctx.fillStyle = p.c;
          ctx.fillRect(p.x - camX, p.y - camY, p.w, p.h);
          ctx.strokeStyle = "#020617";
          ctx.lineWidth = 2;
          ctx.strokeRect(p.x - camX, p.y - camY, p.w, p.h);
        }
      }
    }

    if (typeof dibujarCofres === "function") dibujarCofres(ctx, jug, camX, camY);

    for (const e of ene) {
      ctx.beginPath();
      ctx.arc(e.x - camX, e.y - camY, e.r, 0, Math.PI * 2);
      ctx.fillStyle = "#000"; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = "#334155"; ctx.stroke();
    }

    if (typeof dibujarEntidad2 === "function") dibujarEntidad2(camX, camY);
    if (typeof dibujarEntidad3 === "function") dibujarEntidad3(camX, camY);
    if (typeof dibujarEntidad4 === "function") dibujarEntidad4(camX, camY);
    if (typeof dibujarEntidad5 === "function") dibujarEntidad5(camX, camY);
    if (typeof dibujarArmasYBalas === "function") dibujarArmasYBalas(camX, camY);
    if (typeof dibujarGPS === "function") dibujarGPS(camX, camY);

    dctx.globalCompositeOperation = "source-over";
    dctx.fillStyle = "rgba(2,4,10,0.98)";
    dctx.fillRect(0, 0, dc.width, dc.height);

    dctx.globalCompositeOperation = "destination-out";
    const R = 240, hl = dctx.createRadialGradient(cx, cy, 18, cx, cy, R);
    hl.addColorStop(0, "rgba(0,0,0,0.42)");
    hl.addColorStop(0.92, "rgba(0,0,0,0.34)");
    hl.addColorStop(0.98, "rgba(0,0,0,0.22)");
    hl.addColorStop(1, "rgba(0,0,0,0)");
    dctx.fillStyle = hl;
    dctx.beginPath();
    dctx.arc(cx, cy, R, 0, Math.PI * 2);
    dctx.fill();

    let polyLuz = null;
    if (jug.on && typeof calcularPoligonoLinterna === "function") {
      const alc = 450, ap = Math.PI / 4.5;
      polyLuz = calcularPoligonoLinterna(jug.x, jug.y, jug.ang, ap, alc);
      const gr = dctx.createRadialGradient(cx, cy, jug.r, cx, cy, alc);
      gr.addColorStop(0, "rgba(0,0,0,1)");
      gr.addColorStop(0.8, "rgba(0,0,0,0.92)");
      gr.addColorStop(1, "rgba(0,0,0,0)");
      dctx.fillStyle = gr;
      dctx.beginPath();
      dctx.moveTo(cx, cy);
      for (const pt of polyLuz) dctx.lineTo(pt.x - camX, pt.y - camY);
      dctx.closePath();
      dctx.fill();
    }

    if (typeof llorones !== "undefined" && llorones.length > 0) {
      dctx.save();
      dctx.globalCompositeOperation = "destination-out";
      for (const e of llorones) {
        if (e.modo === "anger" || e.modo === "caza") {
          const lx = e.x - camX;
          const ly = e.y - camY;
          const g3 = dctx.createRadialGradient(lx, ly, e.r * 0.3, lx, ly, e.r * 3.5);
          g3.addColorStop(0, "rgba(0,0,0,0.95)");
          g3.addColorStop(1, "rgba(0,0,0,0)");
          dctx.fillStyle = g3;
          dctx.beginPath();
          dctx.arc(lx, ly, e.r * 3.5, 0, Math.PI * 2);
          dctx.fill();
        }
      }
      dctx.restore();
    }

    if (typeof ene5 !== "undefined" && ene5.length > 0) {
      dctx.save();
      dctx.globalCompositeOperation = "destination-out";
      for (let i = 0; i < ene5.length; i++) {
        const e5 = ene5[i];
        const lx = e5.x - camX;
        const ly = e5.y - camY;
        const rLuz5 = e5.r * 5.2;
        const g5 = dctx.createRadialGradient(lx, ly, e5.r * 0.4, lx, ly, rLuz5);
        g5.addColorStop(0, "rgba(0,0,0,0.92)");
        g5.addColorStop(0.55, "rgba(0,0,0,0.45)");
        g5.addColorStop(1, "rgba(0,0,0,0)");
        dctx.fillStyle = g5;
        dctx.beginPath();
        dctx.arc(lx, ly, rLuz5, 0, Math.PI * 2);
        dctx.fill();
      }
      dctx.restore();
    }

    if (typeof fuego5 !== "undefined" && fuego5.length > 0) {
      dctx.save();
      dctx.globalCompositeOperation = "destination-out";
      for (let i = 0; i < fuego5.length; i++) {
        const f = fuego5[i];
        const alpha = f.vida < 1.2 ? Math.max(0, f.vida / 1.2) : 1;
        const fx = f.x - camX;
        const fy = f.y - camY;
        const rLuzRastro = f.r * 3.1;
        const grRastro = dctx.createRadialGradient(fx, fy, f.r * 0.25, fx, fy, rLuzRastro);
        grRastro.addColorStop(0, `rgba(0,0,0,${0.55 * alpha})`);
        grRastro.addColorStop(0.55, `rgba(0,0,0,${0.22 * alpha})`);
        grRastro.addColorStop(1, "rgba(0,0,0,0)");
        dctx.fillStyle = grRastro;
        dctx.beginPath();
        dctx.arc(fx, fy, rLuzRastro, 0, Math.PI * 2);
        dctx.fill();
      }
      dctx.restore();
    }

    ctx.drawImage(dc, 0, 0);

    if (typeof fuego5 !== "undefined" && fuego5.length > 0) {
      ctx.save();
      for (let i = 0; i < fuego5.length; i++) {
        const f = fuego5[i];
        const alpha = f.vida < 1.2 ? Math.max(0, f.vida / 1.2) : 1;
        const fx = f.x - camX;
        const fy = f.y - camY;
        const rGlow = f.r * 3.1;
        const glow = ctx.createRadialGradient(fx, fy, f.r * 0.2, fx, fy, rGlow);
        glow.addColorStop(0, `rgba(249,115,22,${0.26 * alpha})`);
        glow.addColorStop(0.55, `rgba(249,115,22,${0.11 * alpha})`);
        glow.addColorStop(1, "rgba(249,115,22,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(fx, fy, rGlow, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    if (typeof dibujarAmbiente === "function") dibujarAmbiente(camX, camY);

    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(148,163,184,0.24)";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    if (jug.on && polyLuz) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (const pt of polyLuz) ctx.lineTo(pt.x - camX, pt.y - camY);
      ctx.closePath();
      ctx.fillStyle = "rgba(254,240,138,0.14)";
      ctx.fill();
    }

    if (typeof dibujarPistolaEnMano === "function") dibujarPistolaEnMano(cx, cy);

    const colorRellenoBase = typeof obtenerColorRellenoJugador === "function"
      ? obtenerColorRellenoJugador()
      : (jug.colorRelleno || "#2563eb");
    const colorContornoBase = typeof obtenerColorContornoJugador === "function"
      ? obtenerColorContornoJugador()
      : (jug.colorContorno || "#000");
    const formaBase = typeof obtenerFormaJugador === "function"
      ? obtenerFormaJugador()
      : (jug.forma || "circulo");
    const rellenoFinal = jug.slow > 0 ? "#60a5fa" : colorRellenoBase;

    const escalaBart = typeof window.ESCALA_BART_JUGADOR === "number" ? window.ESCALA_BART_JUGADOR : 3.1;
    const dibujoBartOk = formaBase === "bart" && typeof window.dibujarFormaBart === "function"
      ? window.dibujarFormaBart(ctx, cx, cy, jug.r * escalaBart)
      : false;

    if (!dibujoBartOk) {
      if (typeof dibujarJugadorEnContexto === "function") {
        dibujarJugadorEnContexto(ctx, cx, cy, jug.r, rellenoFinal, colorContornoBase, formaBase);
      } else {
        ctx.beginPath();
        ctx.arc(cx, cy, jug.r, 0, Math.PI * 2);
        ctx.fillStyle = rellenoFinal;
        ctx.fill();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = colorContornoBase;
        ctx.stroke();
      }
    }

    const sombreroActual = typeof obtenerSombreroJugador === "function"
      ? obtenerSombreroJugador()
      : (jug.sombrero || "ninguno");
    if (typeof dibujarSombreroJugador === "function" && sombreroActual !== "ninguno") {
      dibujarSombreroJugador(ctx, cx, cy, jug.r, jug.ang, sombreroActual);
    }

    const hayAcechador = typeof acechadores !== "undefined" && acechadores.length > 0;
    if (hayAcechador && !estaPausado && !jug.dead && typeof duracionOscuro !== "undefined" && duracionOscuro > 0) {
      ctx.fillStyle = "#02040a";
      ctx.fillRect(0, 0, c.width, c.height);
    }

    $("xy").textContent = `X:${Math.round(jug.x)} Y:${Math.round(jug.y)}`;
  } catch (err) {
    console.error("Error en el bucle del juego:", err);
  }

  requestAnimationFrame(loop);
}

if (typeof resetCofres === "function") resetCofres();
if (typeof resetEntidad5 === "function") resetEntidad5();
if (typeof aplicarCosmeticaJugador === "function") aplicarCosmeticaJugador();
requestAnimationFrame(loop);