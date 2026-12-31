const armasSuelo = [], balas = [];
let tienePistola = false, balasRestantes = 0, cooldownDisparo = 0, destelloMuzzle = 0;
const MAX_BALAS = 50;

function resetArma() {
  armasSuelo.length = 0;
  balas.length = 0;
  tienePistola = false;
  balasRestantes = 0;
  cooldownDisparo = 0;
  destelloMuzzle = 0;
  const ammoHud = document.getElementById("ammo-hud");
  if (ammoHud) ammoHud.style.display = "none";
}

function sndDisparo() {
  if (typeof actx === "undefined" || !actx) return;
  const t = actx.currentTime;

  const bufSize = Math.floor(actx.sampleRate * 0.16);
  const buf = actx.createBuffer(1, bufSize, actx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufSize, 2.2);

  const noise = actx.createBufferSource();
  noise.buffer = buf;

  const filtro = actx.createBiquadFilter();
  filtro.type = "bandpass";
  filtro.frequency.setValueAtTime(950, t);
  filtro.frequency.exponentialRampToValueAtTime(180, t + 0.15);

  const osc = actx.createOscillator();
  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(190, t);
  osc.frequency.exponentialRampToValueAtTime(35, t + 0.12);

  const g = actx.createGain();
  g.gain.setValueAtTime(0.55, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);

  noise.connect(filtro); filtro.connect(g);
  osc.connect(g);
  g.connect(actx.destination);
  if (typeof rev !== "undefined" && rev) g.connect(rev);

  noise.start(t); noise.stop(t + 0.16);
  osc.start(t); osc.stop(t + 0.12);
}

function intentarSpawnPistola(col, fil, x0, y0, paredes) {
  if (typeof jug === "undefined" || !jug) return;
  if ((col === 0 && fil === 0) || armasSuelo.length >= 3) return;
  const prob = armasSuelo.length < 2 ? 0.15 : 0.08;
  if (h2(col + 811, fil + 929) < prob) {
    for (let i = 0; i < 12; i++) {
      const px = x0 + 65 + h2(col + i * 19, fil + 47) * (S - 130);
      const py = y0 + 65 + h2(col + 83, fil + i * 23) * (S - 130);
      if (Math.hypot(px - jug.x, py - jug.y) < 420) continue;
      if (armasSuelo.some(a => Math.hypot(px - a.x, py - a.y) < 650)) continue;
      const choca = paredes.some(p => px + 18 > p.x && px - 18 < p.x + p.w && py + 18 > p.y && py - 18 < p.y + p.h);
      if (!choca) {
        armasSuelo.push({ x: px, y: py });
        break;
      }
    }
  }
}

function asegurarMinimoArmas() {
  if (typeof jug === "undefined" || !jug) return;
  if (armasSuelo.length >= 2) return;
  const cj = Math.floor(jug.x / S), fj = Math.floor(jug.y / S);
  for (let radio = 2; radio <= 4 && armasSuelo.length < 2; radio++) {
    for (let dc = -radio; dc <= radio && armasSuelo.length < 2; dc++) {
      for (let df = -radio; df <= radio && armasSuelo.length < 2; df++) {
        if (Math.abs(dc) !== radio && Math.abs(df) !== radio) continue;
        const c = cj + dc, f = fj + df;
        if (c === 0 && f === 0) continue;
        const sec = getSec(c, f);
        intentarSpawnPistola(c, f, c * S, f * S, sec.w);
      }
    }
  }
}

function dispararPistola() {
  if (typeof jug === "undefined" || !jug) return;
  const estaPausado = typeof pausado !== "undefined" && pausado;
  if (!tienePistola || balasRestantes <= 0 || cooldownDisparo > 0 || jug.dead || estaPausado) return;
  if (typeof initAudio === "function") initAudio();
  balasRestantes--;
  cooldownDisparo = 0.22;
  destelloMuzzle = 0.06;
  sndDisparo();

  const bocaX = jug.x + Math.cos(jug.ang) * (jug.r + 18);
  const bocaY = jug.y + Math.sin(jug.ang) * (jug.r + 18);
  balas.push({ x: bocaX, y: bocaY, vx: Math.cos(jug.ang) * 980, vy: Math.sin(jug.ang) * 980, vida: 1.1 });

  const ammoEl = document.getElementById("ammo");
  if (ammoEl) ammoEl.textContent = balasRestantes;
  if (balasRestantes <= 0) {
    tienePistola = false;
    const ammoHud = document.getElementById("ammo-hud");
    if (ammoHud) ammoHud.style.display = "none";
  }
}

addEventListener("mousedown", e => {
  if (typeof jug === "undefined" || !jug) return;
  const estaPausado = typeof pausado !== "undefined" && pausado;
  if (e.button === 0 && !estaPausado && !jug.dead) dispararPistola();
});

function actualizarArma(dt) {
  if (typeof jug === "undefined" || !jug) return;
  if (cooldownDisparo > 0) cooldownDisparo -= dt;
  if (destelloMuzzle > 0) destelloMuzzle -= dt;

  for (let i = armasSuelo.length - 1; i >= 0; i--) {
    if (Math.hypot(jug.x - armasSuelo[i].x, jug.y - armasSuelo[i].y) > 1950) {
      armasSuelo.splice(i, 1);
    }
  }

  asegurarMinimoArmas();

  for (let i = armasSuelo.length - 1; i >= 0; i--) {
    const a = armasSuelo[i];
    if (Math.hypot(jug.x - a.x, jug.y - a.y) < jug.r + 16) {
      if (balasRestantes < MAX_BALAS) {
        armasSuelo.splice(i, 1);
        tienePistola = true;
        balasRestantes = Math.min(MAX_BALAS, balasRestantes + 10);
        const ammoEl = document.getElementById("ammo");
        const ammoHud = document.getElementById("ammo-hud");
        if (ammoEl) ammoEl.textContent = balasRestantes;
        if (ammoHud) ammoHud.style.display = "block";
      }
    }
  }

  for (let i = balas.length - 1; i >= 0; i--) {
    const b = balas[i];
    b.vida -= dt;
    if (b.vida <= 0) { balas.splice(i, 1); continue; }

    b.x += b.vx * dt;
    b.y += b.vy * dt;

    const paredes = getSec(Math.floor(b.x / S), Math.floor(b.y / S)).w;
    if (paredes.some(p => b.x > p.x && b.x < p.x + p.w && b.y > p.y && b.y < p.y + p.h)) {
      balas.splice(i, 1);
      continue;
    }

    if (typeof recibirDisparoEntidad2 === "function" && recibirDisparoEntidad2(b.x, b.y)) {
      balas.splice(i, 1);
      continue;
    }

    if (typeof impactoBalaEntidad3 === "function" && impactoBalaEntidad3(b.x, b.y)) {
      balas.splice(i, 1);
      continue;
    }

    if (typeof recibirDisparoEntidad4 === "function" && recibirDisparoEntidad4(b.x, b.y)) {
      balas.splice(i, 1);
      continue;
    }
  }
}

function trazarSiluetaPistola(targetCtx, x, y, largo, alto) {
  targetCtx.fillStyle = "#1e293b";
  targetCtx.strokeStyle = "#cbd5e1";
  targetCtx.lineWidth = 1.2;

  // Corredera superior
  targetCtx.fillRect(x, y - alto / 2, largo, alto);
  targetCtx.strokeRect(x, y - alto / 2, largo, alto);

  // Cañón frontal
  targetCtx.fillStyle = "#334155";
  targetCtx.fillRect(x + largo, y - alto * 0.25, 4, alto * 0.5);

  // Empuñadura inclinada hacia atrás
  targetCtx.fillStyle = "#0f172a";
  targetCtx.beginPath();
  targetCtx.moveTo(x + 1, y + alto / 2);
  targetCtx.lineTo(x + 7, y + alto / 2);
  targetCtx.lineTo(x + 4, y + alto / 2 + 6);
  targetCtx.lineTo(x - 2, y + alto / 2 + 6);
  targetCtx.closePath();
  targetCtx.fill();
  targetCtx.stroke();
}

function dibujarArmasYBalas(camX, camY) {
  if (typeof ctx === "undefined" || !ctx) return;

  for (const a of armasSuelo) {
    ctx.save();
    ctx.translate(a.x - camX, a.y - camY);

    // Círculo azul de fondo con mayor transparencia
    ctx.beginPath();
    ctx.arc(0, 0, 16, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(56, 189, 248, 0.12)";
    ctx.fill();

    ctx.rotate(-0.25);
    trazarSiluetaPistola(ctx, -9, -2, 16, 6);
    ctx.restore();
  }

  for (const b of balas) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(b.x - camX, b.y - camY, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "#fde047";
    ctx.fill();
    ctx.restore();
  }
}

function dibujarPistolaEnMano(cx, cy) {
  if (typeof ctx === "undefined" || !ctx || typeof jug === "undefined" || !jug || !tienePistola) return;

  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(jug.ang);
  trazarSiluetaPistola(ctx, jug.r - 2, 0, 15, 6);

  if (destelloMuzzle > 0) {
    ctx.beginPath();
    ctx.arc(jug.r + 18, 0, 7, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(253, 224, 71, 0.85)";
    ctx.fill();
  }
  ctx.restore();
}