const S = 440, cache = new Map(), ene = [], ras = [];
let actx = null, rev = null;
let estadoEne1 = "libre", timerCiclo1 = 0;
let semillaPlantasSCP = Math.random() * 100000;

function regenerarSemillaMundo() {
  semillaPlantasSCP = Math.random() * 100000;
  if (typeof regenerarSemillaBarriles === "function") {
    regenerarSemillaBarriles();
  }
  cache.clear();
}

function iniciarPersecucionEne1(ex, ey) {
  ene.length = 0;
  ene.push({ x: ex, y: ey, r: 20, v: 95, t: 0, st: 0 });
  estadoEne1 = "persiguiendo";
  timerCiclo1 = 180;
}

function initAudio() {
  if (actx) return;
  actx = new (window.AudioContext || window.webkitAudioContext)();
  const len = actx.sampleRate * 1.6, buf = actx.createBuffer(2, len, actx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  rev = actx.createConvolver(); rev.buffer = buf;
  const rg = actx.createGain(); rg.gain.value = 0.65;
  rev.connect(rg); rg.connect(actx.destination);
}

function sndJug() {
  if (!actx) return;
  const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
  o.type = "triangle"; o.frequency.setValueAtTime(115 + Math.random() * 25, t); o.frequency.exponentialRampToValueAtTime(38, t + 0.07);
  g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
  o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.08);
}

function sndEne(dist) {
  if (!actx) return;
  const v = Math.max(0, 1 - dist / 1100); if (v <= 0.02) return;
  const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
  o.type = "sine"; o.frequency.setValueAtTime(64, t); o.frequency.exponentialRampToValueAtTime(22, t + 0.38);
  g.gain.setValueAtTime(v * 0.38, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
  o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.42);
}

const h2 = (x, y) => { const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123; return n - Math.floor(n); };
const rndPlanta = (a, b, c = 0) => {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7 + semillaPlantasSCP * 13.37) * 43758.5453123;
  return n - Math.floor(n);
};

function fusionaEste(col, fil) {
  if (col === 0 && fil === 0) return false;
  return h2(col * 31 + 7, fil * 47 + 13) < 0.34;
}

function fusionaSur(col, fil) {
  if (col === 0 && fil === 0) return false;
  return h2(col * 53 + 19, fil * 29 + 23) < 0.34;
}

const paso = (c, f, d) => {
  if (c === 0 && f === 0) return true;
  if (c === 1 && f === 0 && d === 1) return true;
  if (c === 0 && f === 1 && d === 0) return true;
  if (d === 1 && (fusionaEste(c, f) || fusionaEste(c - 1, f))) return true;
  if (d === 0 && (fusionaSur(c, f) || fusionaSur(c, f - 1))) return true;
  return h2(c * 13 + d * 7, f * 17 + d * 19) < 0.62;
};

function generarPlantasMacetaBlanca(col, fil, x0, y0, paredes) {
  const plantas = [];
  const cantidad = rndPlanta(col, fil, 1) < 0.72 ? (rndPlanta(col, fil, 2) < 0.45 ? 2 : 1) : 0;

  for (let i = 0; i < cantidad; i++) {
    const radioMaceta = 18 + rndPlanta(col, fil, i * 7 + 3) * 5;
    const puntasEstrella = 5 + Math.floor(rndPlanta(col, fil, i * 11 + 4) * 4);
    const rotacionEstrella = rndPlanta(col, fil, i * 13 + 5) * Math.PI * 2;
    const radioExterior = radioMaceta * (0.95 + rndPlanta(col, fil, i * 17 + 6) * 0.25);
    const radioInterior = radioExterior * 0.44;

    for (let intento = 0; intento < 12; intento++) {
      const margen = 68;
      const px = x0 + margen + rndPlanta(col + intento, fil, i * 19 + 7) * Math.max(20, S - margen * 2);
      const py = y0 + margen + rndPlanta(col, fil + intento, i * 23 + 8) * Math.max(20, S - margen * 2);

      if (col === 0 && fil === 0 && Math.hypot(px - S / 2, py - S / 2) < 95) continue;
      if (plantas.some(pl => Math.hypot(px - pl.x, py - pl.y) < radioMaceta + pl.radioMaceta + 36)) continue;

      const choca = paredes.some(p => {
        if (p.tipoColision === "circulo") {
          return Math.hypot(px - p.x, py - p.y) < radioMaceta + p.r + 18;
        }
        const nx = Math.max(p.x, Math.min(px, p.x + p.w));
        const ny = Math.max(p.y, Math.min(py, p.y + p.h));
        return Math.hypot(px - nx, py - ny) < radioMaceta + 18;
      });

      if (!choca) {
        const planta = {
          x: px,
          y: py,
          radioMaceta,
          puntasEstrella,
          rotacionEstrella,
          radioExterior,
          radioInterior
        };
        plantas.push(planta);
        paredes.push({
          tipoColision: "circulo",
          tipoProp: "planta",
          x: px,
          y: py,
          r: radioMaceta
        });
        break;
      }
    }
  }

  return plantas;
}

function getSec(col, fil) {
  const k = col + "," + fil; if (cache.has(k)) return cache.get(k);
  const x0 = col * S, y0 = fil * S, w = [], G = 26;

  const fusE = fusionaEste(col, fil);
  const fusO = fusionaEste(col - 1, fil);
  const fusS = fusionaSur(col, fil);
  const fusN = fusionaSur(col, fil - 1);
  const esFusion = fusE || fusO || fusS || fusN;

  const abN = paso(col, fil, 0), abS = paso(col, fil + 1, 0), abO = paso(col, fil, 1), abE = paso(col + 1, fil, 1);
  const sinMuros = !(col === 0 && fil === 0) && !esFusion && h2(col + 41, fil + 89) < 0.35;

  const hueco = 114;
  const cP = "#0b101b";

  const addH = (ab, yy, df, fusionado) => {
    if (fusionado || sinMuros) return;
    if (!ab) {
      w.push({ x: x0, y: yy, w: S, h: G, c: cP });
    } else {
      const m = S / 2 + (h2(col, df) - 0.5) * 65;
      const i = Math.max(G + 10, Math.min(S - G - 10 - hueco, m - hueco / 2));
      const d = i + hueco;
      w.push({ x: x0, y: yy, w: i, h: G, c: cP }, { x: x0 + d, y: yy, w: S - d, h: G, c: cP });
    }
  };
  const addV = (ab, xx, dc, fusionado) => {
    if (fusionado || sinMuros) return;
    if (!ab) {
      w.push({ x: xx, y: y0, w: G, h: S, c: cP });
    } else {
      const m = S / 2 + (h2(dc, fil) - 0.5) * 65;
      const a = Math.max(G + 10, Math.min(S - G - 10 - hueco, m - hueco / 2));
      const b = a + hueco;
      w.push({ x: xx, y: y0, w: G, h: a, c: cP }, { x: xx, y: y0 + b, w: G, h: S - b, c: cP });
    }
  };

  addH(abN, y0, fil, fusN);
  addH(abS, y0 + S - G, fil + 1, fusS);
  addV(abO, x0, col + 5, fusO);
  addV(abE, x0 + S - G, col + 6, fusE);

  let cofre = null;
  if (!(col === 0 && fil === 0)) {
    const r1 = h2(col + 17, fil + 97);
    const r2 = h2(col + 83, fil + 23);
    const r3 = h2(col + 37, fil + 61);

    if (esFusion || sinMuros) {
      if (r1 < 0.45) {
        const pw = 24 + Math.floor(r2 * 18);
        const ph = 24 + Math.floor(r3 * 18);
        w.push({ x: x0 + 95 + Math.floor(r2 * 140), y: y0 + 95 + Math.floor(r3 * 140), w: pw, h: ph, c: "#111827" });
      }
    } else if (r1 < 0.55) {
      w.push({
        x: x0 + 58 + Math.floor(r2 * 140),
        y: y0 + 58 + Math.floor(r3 * 140),
        w: 65 + Math.floor(r1 * 125),
        h: 16 + Math.floor(r2 * 14),
        c: "#162032"
      });
    }

    if (typeof intentarSpawnPistola === "function") intentarSpawnPistola(col, fil, x0, y0, w);
    if (typeof intentarSpawnGPS === "function") intentarSpawnGPS(col, fil, x0, y0, w);
    if (typeof intentarSpawnCofre === "function") {
      cofre = intentarSpawnCofre(col, fil, x0, y0, w);
    }
  }

  const plantas = generarPlantasMacetaBlanca(col, fil, x0, y0, w);
  const barriles = typeof generarBarrilesSCP === "function"
    ? generarBarrilesSCP(col, fil, x0, y0, w)
    : [];

  let doc = null;
  if ((col === 0 && fil === 0) || h2(col + 211, fil + 173) < 0.55) {
    for (let i = 0; i < 10; i++) {
      const dx = x0 + 65 + h2(col + i * 13, fil + 29) * (S - 130), dy = y0 + 65 + h2(col + 71, fil + i * 17) * (S - 130);
      if (col === 0 && fil === 0 && Math.hypot(dx - S / 2, dy - S / 2) < 70) continue;
      const libre = !w.some(p => {
        if (p.tipoColision === "circulo") {
          return Math.hypot(dx - p.x, dy - p.y) < p.r + 16;
        }
        return dx + 14 > p.x && dx - 14 < p.x + p.w && dy + 16 > p.y && dy - 16 < p.y + p.h;
      });
      if (libre) { doc = { x: dx, y: dy, ok: false, a: (h2(col, fil) - 0.5) * 0.5 }; break; }
    }
  }
  const d = { w, doc, cofre, plantas, barriles }; cache.set(k, d); return d;
}