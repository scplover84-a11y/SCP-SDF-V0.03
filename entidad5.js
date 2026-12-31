const ene5 = [];
const fuego5 = [];
const paredesArdientes5 = [];

let timerDuracionEne5 = 0;
let inmunidadPuntos5 = 0;

let hissSrc5 = null;
let hissGain5 = null;
let hissFilterBp5 = null;
let hissFilterHp5 = null;

function detenerSonidoConstante5() {
  if (hissGain5 && typeof actx !== "undefined" && actx) {
    try {
      hissGain5.gain.setTargetAtTime(0.0001, actx.currentTime, 0.04);
    } catch (_) {}
  }
  if (hissSrc5) {
    try {
      hissSrc5.stop();
    } catch (_) {}
    try {
      hissSrc5.disconnect();
    } catch (_) {}
    hissSrc5 = null;
  }
  hissGain5 = null;
  hissFilterBp5 = null;
  hissFilterHp5 = null;
}

function asegurarSonidoConstante5() {
  if (typeof actx === "undefined" || !actx) return false;
  if (hissSrc5 && hissGain5) return true;

  const dur = 2.0;
  const bufSize = Math.floor(actx.sampleRate * dur);
  const buf = actx.createBuffer(1, bufSize, actx.sampleRate);
  const data = buf.getChannelData(0);

  for (let i = 0; i < bufSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const src = actx.createBufferSource();
  src.buffer = buf;
  src.loop = true;

  const hp = actx.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.setValueAtTime(1750, actx.currentTime);

  const bp = actx.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.setValueAtTime(3700, actx.currentTime);
  bp.Q.setValueAtTime(1.5, actx.currentTime);

  const gain = actx.createGain();
  gain.gain.setValueAtTime(0.0001, actx.currentTime);

  src.connect(hp);
  hp.connect(bp);
  bp.connect(gain);
  gain.connect(actx.destination);
  if (typeof rev !== "undefined" && rev) gain.connect(rev);

  src.start();

  hissSrc5 = src;
  hissGain5 = gain;
  hissFilterBp5 = bp;
  hissFilterHp5 = hp;
  return true;
}

function actualizarVolumenConstante5(dist, activo) {
  if (!activo || ene5.length === 0) {
    if (hissGain5 && typeof actx !== "undefined" && actx) {
      hissGain5.gain.setTargetAtTime(0.0001, actx.currentTime, 0.05);
    }
    return;
  }

  if (!asegurarSonidoConstante5()) return;

  const alcanceMax = 1150;
  const factorDist = Math.max(0, Math.min(1, 1 - dist / alcanceMax));
  const curva = factorDist * factorDist;
  const volObjetivo = Math.max(0.0001, curva * 0.24);

  if (actx.state === "suspended" && typeof actx.resume === "function") {
    actx.resume().catch(() => {});
  }

  hissGain5.gain.setTargetAtTime(volObjetivo, actx.currentTime, 0.06);
  if (hissFilterBp5) {
    hissFilterBp5.frequency.setTargetAtTime(2900 + factorDist * 1500, actx.currentTime, 0.08);
  }
}

function hexARgb(hex, fallback) {
  if (typeof hex !== "string" || !hex.startsWith("#")) return fallback;
  const clean = hex.slice(1);
  if (clean.length === 3) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16)
    };
  }
  if (clean.length === 6) {
    return {
      r: parseInt(clean.slice(0, 2), 16),
      g: parseInt(clean.slice(2, 4), 16),
      b: parseInt(clean.slice(4, 6), 16)
    };
  }
  return fallback;
}

function interpolarColorHex(cInicio, cFin, t) {
  const k = Math.max(0, Math.min(1, t));
  const r = Math.round(cInicio.r + (cFin.r - cInicio.r) * k);
  const g = Math.round(cInicio.g + (cFin.g - cInicio.g) * k);
  const b = Math.round(cInicio.b + (cFin.b - cInicio.b) * k);
  return `rgb(${r}, ${g}, ${b})`;
}

function resetEntidad5() {
  for (let i = 0; i < paredesArdientes5.length; i++) {
    const item = paredesArdientes5[i];
    if (item && item.p) {
      if (item.colorOriginal !== undefined) item.p.c = item.colorOriginal;
      item.p.fuego5 = false;
      item.p.quemado5 = 0;
    }
  }
  paredesArdientes5.length = 0;
  ene5.length = 0;
  fuego5.length = 0;
  timerDuracionEne5 = 0;
  inmunidadPuntos5 = 0;
  detenerSonidoConstante5();
}

function invocarEntidad5En(x, y) {
  if (typeof jug === "undefined" || !jug) return;
  ene5.length = 0;
  ene5.push({
    x,
    y,
    vx: 0,
    vy: 0,
    r: 18,
    acel: 1160,
    friccion: 1.42,
    factorPared: 1,
    cdPared: 0,
    graciaSpawn: 0.6,
    pulsoLuz: 0,
    t: 0
  });
  timerDuracionEne5 = 60;
  asegurarSonidoConstante5();
}

function quitarArmaYMunicionJugador() {
  let cambio = false;

  if (typeof tienePistola !== "undefined" && tienePistola) {
    tienePistola = false;
    cambio = true;
  }
  if (typeof balasRestantes !== "undefined" && balasRestantes > 0) {
    balasRestantes = 0;
    cambio = true;
  }
  if (typeof balas !== "undefined" && Array.isArray(balas) && balas.length > 0) {
    balas.length = 0;
  }
  if (typeof cooldownDisparo !== "undefined") cooldownDisparo = 0;
  if (typeof destelloMuzzle !== "undefined") destelloMuzzle = 0;

  if (typeof jug !== "undefined") {
    if ("arma" in jug && jug.arma) { jug.arma = null; cambio = true; }
    if ("tieneArma" in jug && jug.tieneArma) { jug.tieneArma = false; cambio = true; }
    if ("municion" in jug && jug.municion > 0) { jug.municion = 0; cambio = true; }
    if ("balas" in jug && jug.balas > 0) { jug.balas = 0; cambio = true; }
  }

  if (typeof municion !== "undefined" && municion > 0) { municion = 0; cambio = true; }
  if (typeof tieneArma !== "undefined" && tieneArma) { tieneArma = false; cambio = true; }
  if (typeof armaEquipada !== "undefined" && armaEquipada) { armaEquipada = null; cambio = true; }

  if (cambio) {
    const ammoEl = document.getElementById("ammo");
    if (ammoEl) ammoEl.textContent = "0";
    const ammoHud = document.getElementById("ammo-hud");
    if (ammoHud && ammoHud.style.display !== "none") ammoHud.style.display = "none";
  }
}

function penalizarLlamaJugador() {
  quitarArmaYMunicionJugador();

  if (inmunidadPuntos5 <= 0 && typeof jug !== "undefined") {
    jug.pts = Math.max(0, (jug.pts || 0) - 5);
    const ptsEl = document.getElementById("pts");
    if (ptsEl) ptsEl.textContent = String(jug.pts);
    if (typeof actualizarRecordHUD === "function") actualizarRecordHUD();
    inmunidadPuntos5 = 2.0;
  }
}

function registrarParedArdiente5(p) {
  let entry = paredesArdientes5.find(item => item.p === p);
  if (!entry) {
    const colorOriginal = p.c || "#0f172a";
    const spots = [];
    const cols = Math.max(1, Math.floor(p.w / 24));
    const rows = Math.max(1, Math.floor(p.h / 24));
    for (let cxIdx = 0; cxIdx < cols; cxIdx++) {
      for (let ryIdx = 0; ryIdx < rows; ryIdx++) {
        spots.push({
          ox: p.x + ((cxIdx + 0.5) / cols) * p.w,
          oy: p.y + ((ryIdx + 0.5) / rows) * p.h,
          fase: (cxIdx * 1.7 + ryIdx * 2.3) % (Math.PI * 2),
          radio: Math.min(13, Math.max(8, Math.min(p.w, p.h) * 0.42))
        });
      }
    }
    entry = {
      p,
      colorOriginal,
      rgbInicio: hexARgb(colorOriginal, { r: 15, g: 23, b: 42 }),
      rgbNaranja: { r: 249, g: 115, b: 22 },
      progreso: 0.15,
      spots
    };
    paredesArdientes5.push(entry);
  }
}

function comprobarCruceParedEntidad5(e) {
  if (typeof getSec !== "function" || typeof S === "undefined") return;
  const sec = getSec(Math.floor(e.x / S), Math.floor(e.y / S));
  if (!sec || !sec.w) return;

  for (let i = 0; i < sec.w.length; i++) {
    const p = sec.w[i];
    if (e.x + e.r > p.x && e.x - e.r < p.x + p.w && e.y + e.r > p.y && e.y - e.r < p.y + p.h) {
      registrarParedArdiente5(p);
      if (e.cdPared <= 0) {
        e.factorPared = Math.max(0.32, e.factorPared * 0.8);
        e.vx *= 0.85;
        e.vy *= 0.85;
        e.cdPared = 0.25;
      }
    }
  }
}

function actualizarParedesArdientes5(dt) {
  for (let i = 0; i < paredesArdientes5.length; i++) {
    const item = paredesArdientes5[i];
    const p = item.p;
    if (!p) continue;

    if (item.progreso < 1) {
      item.progreso = Math.min(1, item.progreso + dt * 2.2);
      p.c = item.progreso >= 1
        ? "#f97316"
        : interpolarColorHex(item.rgbInicio, item.rgbNaranja, item.progreso);
    } else if (p.c !== "#f97316") {
      p.c = "#f97316";
    }

    p.quemado5 = item.progreso;
    p.fuego5 = item.progreso >= 0.45;

    for (let j = 0; j < item.spots.length; j++) {
      item.spots[j].fase += dt * 10;
    }
  }
}

function actualizarEntidad5(dt) {
  const estaPausado = typeof pausado !== "undefined" && pausado;
  if (typeof jug === "undefined" || jug.dead || estaPausado) {
    actualizarVolumenConstante5(99999, false);
    return;
  }

  if (inmunidadPuntos5 > 0) {
    inmunidadPuntos5 = Math.max(0, inmunidadPuntos5 - dt);
  }

  if (ene5.length > 0 && timerDuracionEne5 > 0) {
    timerDuracionEne5 -= dt;
    if (timerDuracionEne5 <= 0) {
      ene5.length = 0;
      actualizarVolumenConstante5(99999, false);
      if (typeof notificarEntidadTerminada === "function") notificarEntidadTerminada(5);
    }
  }

  let distMinima = Infinity;

  for (let i = ene5.length - 1; i >= 0; i--) {
    const e = ene5[i];
    if (e.cdPared > 0) e.cdPared = Math.max(0, e.cdPared - dt);
    if (e.graciaSpawn > 0) e.graciaSpawn = Math.max(0, e.graciaSpawn - dt);
    e.pulsoLuz = (e.pulsoLuz || 0) + dt * 5;

    const dx = jug.x - e.x;
    const dy = jug.y - e.y;
    const dist = Math.hypot(dx, dy);
    if (dist < distMinima) distMinima = dist;

    if (e.graciaSpawn <= 0 && dist > 1800) {
      const ang = Math.random() * Math.PI * 2;
      e.x = jug.x + Math.cos(ang) * 850;
      e.y = jug.y + Math.sin(ang) * 850;
      e.vx *= 0.25;
      e.vy *= 0.25;
      continue;
    }

    if (dist < jug.r + e.r) {
      actualizarVolumenConstante5(99999, false);
      if (typeof muertePorEntidad === "function") muertePorEntidad("scp-457");
      else if (typeof mostrarMuerte === "function") mostrarMuerte("scp-457");
      break;
    }

    if (dist > 1) {
      const acelEfectiva = e.acel * e.factorPared;
      e.vx += (dx / dist) * acelEfectiva * dt;
      e.vy += (dy / dist) * acelEfectiva * dt;
    }

    const amort = Math.exp(-e.friccion * dt);
    e.vx *= amort;
    e.vy *= amort;

    e.x += e.vx * dt;
    e.y += e.vy * dt;

    comprobarCruceParedEntidad5(e);

    const velActual = Math.hypot(e.vx, e.vy);
    e.t += dt;
    if (velActual > 35 && e.t >= 0.16 && fuego5.length < 110) {
      e.t = 0;
      fuego5.push({
        x: e.x,
        y: e.y,
        r: 16,
        vida: 5.5,
        fase: Math.random() * Math.PI * 2
      });
    }
  }

  actualizarParedesArdientes5(dt);
  actualizarVolumenConstante5(distMinima, ene5.length > 0);

  const radioColisionBase = jug.r;
  for (let i = fuego5.length - 1; i >= 0; i--) {
    const f = fuego5[i];
    f.vida -= dt;
    f.fase += dt * 9;
    if (f.vida <= 0) {
      fuego5.splice(i, 1);
      continue;
    }

    const touchR = radioColisionBase + f.r;
    const ddx = jug.x - f.x;
    const ddy = jug.y - f.y;
    if (ddx * ddx + ddy * ddy < touchR * touchR) {
      penalizarLlamaJugador();
    }
  }
}

function dibujarLlamaSimple(x, y, r, fase, alpha) {
  const osc = Math.sin(fase) * 3.5;
  const h = r * 1.45 + Math.cos(fase * 1.3) * 2.5;
  const w = r * 0.92;

  ctx.beginPath();
  ctx.moveTo(x - w, y + r * 0.45);
  ctx.quadraticCurveTo(x - w * 1.15, y - h * 0.35, x + osc, y - h);
  ctx.quadraticCurveTo(x + w * 1.15, y - h * 0.35, x + w, y + r * 0.45);
  ctx.quadraticCurveTo(x, y + r * 0.8, x - w, y + r * 0.45);
  ctx.fillStyle = `rgba(249, 115, 22, ${alpha * 0.85})`;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(x - w * 0.52, y + r * 0.35);
  ctx.quadraticCurveTo(x - w * 0.55, y - h * 0.15, x + osc * 0.6, y - h * 0.58);
  ctx.quadraticCurveTo(x + w * 0.55, y - h * 0.15, x + w * 0.52, y + r * 0.35);
  ctx.closePath();
  ctx.fillStyle = `rgba(255, 255, 0, ${alpha * 0.95})`;
  ctx.fill();
}

function dibujarLuzEntidad5(targetCtx, x, y, radioBase, intensidad) {
  const radioLuz = radioBase * (4.4 + Math.sin(intensidad) * 0.35);
  const grad = targetCtx.createRadialGradient(x, y, radioBase * 0.4, x, y, radioLuz);
  grad.addColorStop(0, "rgba(255, 255, 0, 0.55)");
  grad.addColorStop(0.45, "rgba(249, 115, 22, 0.32)");
  grad.addColorStop(1, "rgba(249, 115, 22, 0)");

  targetCtx.beginPath();
  targetCtx.arc(x, y, radioLuz, 0, Math.PI * 2);
  targetCtx.fillStyle = grad;
  targetCtx.fill();
}

function dibujarEntidad5(camX, camY) {
  if (typeof ctx === "undefined") return;

  for (let i = 0; i < paredesArdientes5.length; i++) {
    const item = paredesArdientes5[i];
    if (item.progreso <= 0.15) continue;
    const intensidadLlama = Math.min(1, item.progreso * 1.2);
    for (let j = 0; j < item.spots.length; j++) {
      const sp = item.spots[j];
      dibujarLlamaSimple(
        sp.ox - camX,
        sp.oy - camY,
        sp.radio * (0.65 + 0.35 * intensidadLlama),
        sp.fase,
        intensidadLlama * 0.9
      );
    }
  }

  for (let i = 0; i < fuego5.length; i++) {
    const f = fuego5[i];
    const alpha = f.vida < 1.2 ? Math.max(0, f.vida / 1.2) : 1;
    dibujarLlamaSimple(f.x - camX, f.y - camY, f.r, f.fase, alpha);
  }

  for (let i = 0; i < ene5.length; i++) {
    const e = ene5[i];
    const sx = e.x - camX;
    const sy = e.y - camY;

    dibujarLuzEntidad5(ctx, sx, sy, e.r, e.pulsoLuz || 0);

    ctx.beginPath();
    ctx.arc(sx, sy, e.r, 0, Math.PI * 2);
    ctx.fillStyle = "#ffff00";
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = "#f97316";
    ctx.stroke();
  }
}