let semillaBarrilesSCP = Math.random() * 100000;

function regenerarSemillaBarriles() {
  semillaBarrilesSCP = Math.random() * 100000;
}

function rndBarril(a, b, c = 0) {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7 + semillaBarrilesSCP * 17.71) * 43758.5453123;
  return n - Math.floor(n);
}

function puntoOcupadoPorMuro(wx, wy, radio, paredes) {
  if (!Array.isArray(paredes)) return false;
  for (const p of paredes) {
    if (!p) continue;
    if (p.tipoColision === "circulo") {
      if (Math.hypot(wx - p.x, wy - p.y) < radio + p.r + 3) return true;
    } else if (typeof p.x === "number" && typeof p.y === "number" && typeof p.w === "number" && typeof p.h === "number") {
      const nx = Math.max(p.x, Math.min(wx, p.x + p.w));
      const ny = Math.max(p.y, Math.min(wy, p.y + p.h));
      if (Math.hypot(wx - nx, wy - ny) < radio + 3) return true;
    }
  }
  return false;
}

function crearSalsaTomate(col, fil, idx, x, y, radioBase, tipoForzado = null) {
  const rTipo = rndBarril(col * 19 + idx * 7, fil * 23 - idx * 11, 300 + idx * 13);
  const tipo = tipoForzado || (rTipo < 0.5 ? "lado" : "puntitos");
  const angulo = rndBarril(col * 31 - idx * 5, fil * 37 + idx * 9, 310 + idx * 17) * Math.PI * 2;
  const alpha = 0.76 + rndBarril(col * 13 + idx, fil * 41 - idx, 320 + idx) * 0.14; // 0.76..0.90

  if (tipo === "puntitos") {
    const puntos = [];
    const cant = 14 + Math.floor(rndBarril(col, fil, 330 + idx * 19) * 14);
    for (let i = 0; i < cant; i++) {
      const a = rndBarril(col + i * 3, fil - i * 5, 340 + idx * 30 + i) * Math.PI * 2;
      const d = rndBarril(col - i * 7, fil + i * 2, 350 + idx * 30 + i) * (radioBase * 1.75);
      const r = 3.0 + rndBarril(col + i * 11, fil + i * 13, 360 + idx * 30 + i) * 5.0;
      puntos.push({
        dx: Math.cos(a) * d,
        dy: Math.sin(a) * d,
        r
      });
    }
    return { tipo: "puntitos", x, y, radioBase, alpha, puntos };
  }

  const dirX = Math.cos(angulo);
  const dirY = Math.sin(angulo);
  const perpX = -dirY;
  const perpY = dirX;

  const inicioX = x - dirX * (radioBase * 0.5);
  const inicioY = y - dirY * (radioBase * 0.5);
  const tramos = [];
  const cantTramos = 7 + Math.floor(rndBarril(col, fil, 430 + idx * 29) * 4);

  for (let i = 0; i < cantTramos; i++) {
    const t = i / Math.max(1, cantTramos - 1);
    const dist = t * radioBase * 2.1;
    const onda = Math.sin(t * Math.PI * 1.6 + idx * 1.3) * (radioBase * 0.3) + (rndBarril(col + i, fil - i, 440 + idx * 15 + i) - 0.5) * 12;
    const r = radioBase * (0.78 - t * 0.32) * (0.85 + rndBarril(col - i, fil + i, 450 + idx * 15 + i) * 0.32);
    tramos.push({
      dx: inicioX - x + dirX * dist + perpX * onda,
      dy: inicioY - y + dirY * dist + perpY * onda,
      r: Math.max(4, r)
    });
  }

  return { tipo: "lado", x, y, radioBase, alpha, tramos };
}

function generarSalsaTomateMapa(col, fil, x0, y0, paredes) {
  const salsas = [];
  const tamGrid = typeof S === "number" ? S : 440;
  const prob = rndBarril(col * 37 + 11, fil * 53 + 19, 460);
  const cantidad = prob < 0.85 ? (prob < 0.25 ? 4 : (prob < 0.55 ? 3 : (prob < 0.8 ? 2 : 1))) : 0;

  for (let i = 0; i < cantidad; i++) {
    const kSalt = i * 97 + Math.floor(rndBarril(col, fil, 465 + i) * 500);
    const radioBase = 20 + rndBarril(col + kSalt, fil - kSalt, 470 + i) * 24;

    for (let intento = 0; intento < 12; intento++) {
      const margen = 54;
      const sx = x0 + margen + rndBarril(col + intento * 13 + kSalt, fil - intento * 7, 480 + i) * Math.max(20, tamGrid - margen * 2);
      const sy = y0 + margen + rndBarril(col - intento * 11, fil + intento * 17 + kSalt, 490 + i) * Math.max(20, tamGrid - margen * 2);

      if (salsas.some(prev => Math.hypot(sx - prev.x, sy - prev.y) < (radioBase + prev.radioBase) * 0.7)) {
        continue;
      }

      if (!puntoOcupadoPorMuro(sx, sy, radioBase * 0.55, paredes)) {
        salsas.push(crearSalsaTomate(col, fil, 500 + kSalt + intento, sx, sy, radioBase));
        break;
      }
    }
  }

  return salsas;
}

function dibujarSalsaTomate(ctx, salsa, camX, camY, paredes = null) {
  if (!salsa) return;
  const sx = salsa.x - camX;
  const sy = salsa.y - camY;

  ctx.save();
  ctx.globalAlpha = salsa.alpha ?? 0.82;

  if (salsa.tipo === "puntitos" && Array.isArray(salsa.puntos)) {
    ctx.fillStyle = "#5c0a0e";
    for (const p of salsa.puntos) {
      const wx = salsa.x + p.dx;
      const wy = salsa.y + p.dy;
      if (puntoOcupadoPorMuro(wx, wy, p.r, paredes)) continue;

      ctx.beginPath();
      ctx.arc(sx + p.dx, sy + p.dy, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  ctx.fillStyle = "#5c0a0e";
  if (Array.isArray(salsa.tramos)) {
    for (const t of salsa.tramos) {
      const wx = salsa.x + t.dx;
      const wy = salsa.y + t.dy;
      if (puntoOcupadoPorMuro(wx, wy, t.r, paredes)) continue;

      ctx.beginPath();
      ctx.arc(sx + t.dx, sy + t.dy, t.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (!puntoOcupadoPorMuro(salsa.x, salsa.y, salsa.radioBase * 0.65, paredes)) {
    ctx.fillStyle = "#730d12";
    ctx.beginPath();
    ctx.arc(sx, sy, salsa.radioBase * 0.72, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function dibujarSalsasMapa(ctx, salsas, camX, camY, paredes = null) {
  if (!Array.isArray(salsas) || salsas.length === 0) return;
  for (const s of salsas) {
    dibujarSalsaTomate(ctx, s, camX, camY, paredes);
  }
}

function dibujarSueloSalsaTomate(ctx, barriles, camX, camY) {
  const tamGrid = typeof S === "number" ? S : 440;

  if (typeof cache !== "undefined" && cache && typeof cache.get === "function") {
    const colCentro = Math.floor((camX + (ctx.canvas ? ctx.canvas.width * 0.5 : 0)) / tamGrid);
    const filCentro = Math.floor((camY + (ctx.canvas ? ctx.canvas.height * 0.5 : 0)) / tamGrid);

    for (let dc = -1; dc <= 1; dc++) {
      for (let df = -1; df <= 1; df++) {
        const c = colCentro + dc;
        const f = filCentro + df;
        const sec = cache.get(c + "," + f);
        let salsas = sec && Array.isArray(sec.salsasMapa) ? sec.salsasMapa : null;
        if (!salsas) {
          salsas = generarSalsaTomateMapa(c, f, c * tamGrid, f * tamGrid, sec ? sec.w : null);
          if (sec) sec.salsasMapa = salsas;
        }
        dibujarSalsasMapa(ctx, salsas, camX, camY, sec ? sec.w : null);
      }
    }
  }

  if (Array.isArray(barriles)) {
    for (const b of barriles) {
      if (b.tipoProp === "cadaver" && b.salsa) {
        const sec = typeof cache !== "undefined" && cache && typeof cache.get === "function"
          ? cache.get(Math.floor(b.salsa.x / tamGrid) + "," + Math.floor(b.salsa.y / tamGrid))
          : null;
        dibujarSalsaTomate(ctx, b.salsa, camX, camY, sec ? sec.w : null);
      }
    }
  }
}

function generarBarrilesSCP(col, fil, x0, y0, paredes) {
  const barriles = [];
  const tamGrid = typeof S === "number" ? S : 440;
  const radioJugador = typeof jug !== "undefined" && typeof jug.r === "number" ? jug.r : 18;
  const radioCadaver = Math.max(10, Math.round(radioJugador * 1.06));

  const cantidad = rndBarril(col, fil, 1) < 0.28 ? 1 : 0;

  for (let i = 0; i < cantidad; i++) {
    const tumbado = rndBarril(col, fil, i * 11 + 3) < 0.5;
    const anguloBorde = rndBarril(col, fil, i * 13 + 4) * Math.PI * 2;
    const anguloAleatorio = rndBarril(col, fil, i * 17 + 5) * Math.PI * 2;

    const radioPie = 17 + rndBarril(col, fil, i * 19 + 6) * 4;
    const anchoTumbado = 66;
    const altoTumbado = 36;
    const radioColision = tumbado ? Math.max(anchoTumbado, altoTumbado) * 0.5 : radioPie;

    for (let intento = 0; intento < 12; intento++) {
      const margen = 72;
      const bx = x0 + margen + rndBarril(col + intento, fil, i * 23 + 7) * Math.max(20, tamGrid - margen * 2);
      const by = y0 + margen + rndBarril(col, fil + intento, i * 29 + 8) * Math.max(20, tamGrid - margen * 2);

      if (col === 0 && fil === 0 && Math.hypot(bx - tamGrid / 2, by - tamGrid / 2) < 100) continue;
      if (barriles.some(b => Math.hypot(bx - b.x, by - b.y) < radioColision + b.radioColision + 34)) continue;

      const choca = Array.isArray(paredes) && paredes.some(p => {
        if (p.tipoColision === "circulo") {
          return Math.hypot(bx - p.x, by - p.y) < radioColision + p.r + 18;
        }
        const nx = Math.max(p.x, Math.min(bx, p.x + p.w));
        const ny = Math.max(p.y, Math.min(by, p.y + p.h));
        return Math.hypot(bx - nx, by - ny) < radioColision + 18;
      });

      if (!choca) {
        barriles.push({
          tipoProp: tumbado ? "barril_tumbado" : "barril",
          x: bx,
          y: by,
          vx: 0,
          vy: 0,
          peso: tumbado ? 1.45 : 1.0,
          tumbado,
          r: radioPie,
          w: anchoTumbado,
          h: altoTumbado,
          rotacion: anguloAleatorio,
          anguloBorde,
          radioColision
        });
        break;
      }
    }
  }

  // Archivador (de pie o tumbado)
  const cantArchivadores = rndBarril(col, fil, 25) < 0.24 ? 1 : 0;

  for (let aIdx = 0; aIdx < cantArchivadores; aIdx++) {
    const tumbado = rndBarril(col, fil, 26 + aIdx * 7) < 0.5;
    const rotacion = rndBarril(col, fil, 27 + aIdx * 9) * Math.PI * 2;
    const cajonAbierto = Math.floor(rndBarril(col, fil, 28 + aIdx * 11) * 4);
    const w = tumbado ? 68 : 34;
    const h = 34;
    const r = tumbado ? Math.max(w, h) * 0.5 : 18;
    const radioColision = tumbado ? 26 : 18;

    for (let intento = 0; intento < 12; intento++) {
      const margen = 72;
      const ax = x0 + margen + rndBarril(col + intento * 3, fil + aIdx, 29) * Math.max(20, tamGrid - margen * 2);
      const ay = y0 + margen + rndBarril(col + aIdx, fil + intento * 5, 30) * Math.max(20, tamGrid - margen * 2);

      if (col === 0 && fil === 0 && Math.hypot(ax - tamGrid / 2, ay - tamGrid / 2) < 105) continue;
      if (barriles.some(b => Math.hypot(ax - b.x, ay - b.y) < radioColision + b.radioColision + 34)) continue;

      const choca = Array.isArray(paredes) && paredes.some(p => {
        if (p.tipoColision === "circulo") {
          return Math.hypot(ax - p.x, ay - p.y) < radioColision + p.r + 18;
        }
        const nx = Math.max(p.x, Math.min(ax, p.x + p.w));
        const ny = Math.max(p.y, Math.min(ay, p.y + p.h));
        return Math.hypot(ax - nx, ay - ny) < radioColision + 18;
      });

      if (!choca) {
        barriles.push({
          tipoProp: tumbado ? "archivador_tumbado" : "archivador_pie",
          x: ax,
          y: ay,
          vx: 0,
          vy: 0,
          peso: tumbado ? 1.55 : 1.15,
          tumbado,
          r,
          w,
          h,
          rotacion,
          anguloBorde: 0,
          cajonAbierto,
          radioColision
        });
        break;
      }
    }
  }

  // Sillas de oficina (vista de tope o vista de lado)
  const cantSillas = rndBarril(col, fil, 131) < 0.34 ? (rndBarril(col, fil, 132) < 0.35 ? 2 : 1) : 0;

  for (let sIdx = 0; sIdx < cantSillas; sIdx++) {
    const tumbado = rndBarril(col, fil, 133 + sIdx * 7) < 0.45;
    const rotacion = rndBarril(col, fil, 134 + sIdx * 9) * Math.PI * 2;
    const w = tumbado ? 66 : 44;
    const h = tumbado ? 52 : 44;
    const r = tumbado ? 29 : 22;
    const radioColision = tumbado ? 29 : 22;

    for (let intento = 0; intento < 12; intento++) {
      const margen = 68;
      const sx = x0 + margen + rndBarril(col + intento * 5, fil + sIdx, 135) * Math.max(20, tamGrid - margen * 2);
      const sy = y0 + margen + rndBarril(col + sIdx, fil + intento * 7, 136) * Math.max(20, tamGrid - margen * 2);

      if (col === 0 && fil === 0 && Math.hypot(sx - tamGrid / 2, sy - tamGrid / 2) < 95) continue;
      if (barriles.some(b => Math.hypot(sx - b.x, sy - b.y) < radioColision + b.radioColision + 28)) continue;

      const choca = Array.isArray(paredes) && paredes.some(p => {
        if (p.tipoColision === "circulo") {
          return Math.hypot(sx - p.x, sy - p.y) < radioColision + p.r + 16;
        }
        const nx = Math.max(p.x, Math.min(sx, p.x + p.w));
        const ny = Math.max(p.y, Math.min(sy, p.y + p.h));
        return Math.hypot(sx - nx, sy - ny) < radioColision + 16;
      });

      if (!choca) {
        barriles.push({
          tipoProp: tumbado ? "silla_oficina_tumbada" : "silla_oficina_pie",
          x: sx,
          y: sy,
          vx: 0,
          vy: 0,
          peso: tumbado ? 0.85 : 0.72,
          tumbado,
          r,
          w,
          h,
          rotacion,
          anguloBorde: 0,
          radioColision
        });
        break;
      }
    }
  }

  const cantCadaveres = rndBarril(col, fil, 41) < 0.22 ? 1 : 0;

  for (let cIdx = 0; cIdx < cantCadaveres; cIdx++) {
    for (let intento = 0; intento < 14; intento++) {
      const margen = 70;
      const cx = x0 + margen + rndBarril(col + intento * 3, fil + cIdx, 51) * Math.max(20, tamGrid - margen * 2);
      const cy = y0 + margen + rndBarril(col + cIdx, fil + intento * 5, 61) * Math.max(20, tamGrid - margen * 2);

      if (col === 0 && fil === 0 && Math.hypot(cx - tamGrid / 2, cy - tamGrid / 2) < 110) continue;
      if (barriles.some(b => Math.hypot(cx - b.x, cy - b.y) < radioCadaver + b.radioColision + 30)) continue;

      const choca = Array.isArray(paredes) && paredes.some(p => {
        if (p.tipoColision === "circulo") {
          return Math.hypot(cx - p.x, cy - p.y) < radioCadaver + p.r + 18;
        }
        const nx = Math.max(p.x, Math.min(cx, p.x + p.w));
        const ny = Math.max(p.y, Math.min(cy, p.y + p.h));
        return Math.hypot(cx - nx, cy - ny) < radioCadaver + 18;
      });

      if (!choca) {
        const numMoscas = 4 + Math.floor(rndBarril(col, fil, 71 + cIdx) * 3);
        const maxRadioMosca = radioCadaver * 1.45;
        const moscas = [];

        for (let m = 0; m < numMoscas; m++) {
          const empiezaQuieta = rndBarril(col, fil, 81 + cIdx * 13 + m) < 0.45;
          const angIni = rndBarril(col, fil, 91 + cIdx * 13 + m) * Math.PI * 2;
          const distIni = empiezaQuieta
            ? rndBarril(col, fil, 101 + cIdx * 13 + m) * (radioCadaver * 0.65)
            : radioCadaver * (0.35 + rndBarril(col, fil, 101 + cIdx * 13 + m) * 0.85);

          moscas.push({
            activa: !empiezaQuieta,
            ox: Math.cos(angIni) * distIni,
            oy: Math.sin(angIni) * distIni,
            ovx: 0,
            ovy: 0,
            dir: angIni,
            maxDist: maxRadioMosca,
            tick: rndBarril(col, fil, 111 + cIdx * 13 + m) * 100
          });
        }

        const salsa = crearSalsaTomate(
          col,
          fil,
          cIdx + 700,
          cx,
          cy,
          radioCadaver * (1.55 + rndBarril(col, fil, 125 + cIdx) * 0.35)
        );
        salsa.alpha = 0.84;

        barriles.push({
          tipoProp: "cadaver",
          x: cx,
          y: cy,
          vx: 0,
          vy: 0,
          peso: 1.0,
          tumbado: false,
          r: radioCadaver,
          w: radioCadaver * 2,
          h: radioCadaver * 2,
          rotacion: 0,
          anguloBorde: 0,
          radioColision: radioCadaver,
          moscas,
          salsa
        });
        break;
      }
    }
  }

  return barriles;
}

function empujarBarrilConCirculo(barril, cx, cy, cr, empujeFactor = 0.28) {
  const dx = barril.x - cx;
  const dy = barril.y - cy;
  const dist = Math.hypot(dx, dy) || 0.0001;
  const minDist = barril.radioColision + cr;

  if (dist < minDist) {
    if (barril.tipoProp === "cadaver" && Array.isArray(barril.moscas)) {
      for (const m of barril.moscas) {
        m.activa = true;
      }
    }

    const nx = dx / dist;
    const ny = dy / dist;
    const overlap = minDist - dist;

    const ratioBarril = 1 / barril.peso;
    const ratioJugador = barril.peso / (1 + barril.peso);

    barril.x += nx * overlap * (0.65 * ratioBarril);
    barril.y += ny * overlap * (0.65 * ratioBarril);

    barril.vx += (nx * overlap * empujeFactor) / barril.peso;
    barril.vy += (ny * overlap * empujeFactor) / barril.peso;

    return {
      colisiono: true,
      nx,
      ny,
      overlap: overlap * (0.35 * ratioJugador)
    };
  }

  return { colisiono: false, nx: 0, ny: 0, overlap: 0 };
}

function actualizarBarrilesSCP(barriles, paredes, dt = 1) {
  if (!Array.isArray(barriles) || barriles.length === 0) return;

  const jx = typeof jug !== "undefined" && typeof jug.x === "number" ? jug.x : null;
  const jy = typeof jug !== "undefined" && typeof jug.y === "number" ? jug.y : null;
  const jr = typeof jug !== "undefined" && typeof jug.r === "number" ? jug.r : 18;

  for (let i = 0; i < barriles.length; i++) {
    const b = barriles[i];

    b.x += b.vx * dt;
    b.y += b.vy * dt;

    const rozamiento = b.tipoProp === "cadaver" ? 0.85 : (b.tumbado ? 0.84 : 0.87);
    b.vx *= Math.pow(rozamiento, dt);
    b.vy *= Math.pow(rozamiento, dt);

    if (Math.hypot(b.vx, b.vy) < 0.01) {
      b.vx = 0;
      b.vy = 0;
    }

    if (b.tipoProp === "cadaver" && Array.isArray(b.moscas)) {
      const seMueveCadaver = Math.hypot(b.vx, b.vy) > 0.08;
      const tocaJugador = jx !== null && jy !== null && Math.hypot(jx - b.x, jy - b.y) <= b.radioColision + jr + 4;

      for (const m of b.moscas) {
        if (!m.activa && (tocaJugador || seMueveCadaver)) {
          m.activa = true;
          m.ovx += (Math.random() - 0.5) * 2.2;
          m.ovy += (Math.random() - 0.5) * 2.2;
        }

        if (!m.activa) continue;

        m.tick += dt;
        if (Math.random() < 0.24 * dt) {
          m.dir += (Math.random() - 0.5) * 2.6;
        }

        const rActual = Math.hypot(m.ox, m.oy);
        const outX = rActual > 0.001 ? m.ox / rActual : Math.cos(m.dir);
        const outY = rActual > 0.001 ? m.oy / rActual : Math.sin(m.dir);

        const empujeHaciaAfuera = Math.random() < 0.16 * dt ? 0.45 : 0.12;
        m.ovx += (Math.cos(m.dir) * 0.55 + outX * empujeHaciaAfuera) * dt;
        m.ovy += (Math.sin(m.dir) * 0.55 + outY * empujeHaciaAfuera) * dt;

        if (rActual > m.maxDist) {
          const exceso = rActual - m.maxDist;
          m.ovx -= outX * exceso * 0.18 * dt;
          m.ovy -= outY * exceso * 0.18 * dt;
        }

        m.ox += m.ovx * dt;
        m.oy += m.ovy * dt;
        m.ovx *= Math.pow(0.82, dt);
        m.ovy *= Math.pow(0.82, dt);
      }
    }

    if (Array.isArray(paredes)) {
      for (const p of paredes) {
        if (p.tipoColision === "circulo") {
          const dx = b.x - p.x;
          const dy = b.y - p.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const minDist = b.radioColision + p.r;
          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;
            b.x += nx * (minDist - dist);
            b.y += ny * (minDist - dist);
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) {
              b.vx -= vn * nx;
              b.vy -= vn * ny;
            }
          }
        } else {
          const nxClamped = Math.max(p.x, Math.min(b.x, p.x + p.w));
          const nyClamped = Math.max(p.y, Math.min(b.y, p.y + p.h));
          const dx = b.x - nxClamped;
          const dy = b.y - nyClamped;
          const dist = Math.hypot(dx, dy);
          if (dist < b.radioColision) {
            let nx = dist > 0.0001 ? dx / dist : 0;
            let ny = dist > 0.0001 ? dy / dist : -1;
            const overlap = b.radioColision - dist;
            b.x += nx * overlap;
            b.y += ny * overlap;
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) {
              b.vx -= vn * nx;
              b.vy -= vn * ny;
            }
          }
        }
      }
    }

    for (let j = i + 1; j < barriles.length; j++) {
      const o = barriles[j];
      const dx = o.x - b.x;
      const dy = o.y - b.y;
      const dist = Math.hypot(dx, dy) || 0.0001;
      const minDist = b.radioColision + o.radioColision;
      if (dist < minDist) {
        const nx = dx / dist;
        const ny = dy / dist;
        const overlap = minDist - dist;
        const totalPeso = b.peso + o.peso;

        b.x -= nx * overlap * (o.peso / totalPeso);
        b.y -= ny * overlap * (o.peso / totalPeso);
        o.x += nx * overlap * (b.peso / totalPeso);
        o.y += ny * overlap * (b.peso / totalPeso);

        const impulsoX = (b.vx - o.vx) * 0.45;
        const impulsoY = (b.vy - o.vy) * 0.45;
        b.vx -= impulsoX * (o.peso / totalPeso);
        b.vy -= impulsoY * (o.peso / totalPeso);
        o.vx += impulsoX * (b.peso / totalPeso);
        o.vy += impulsoY * (b.peso / totalPeso);
      }
    }
  }
}

function dibujarBarrilesSCP(ctx, barriles, camX, camY) {
  if (!Array.isArray(barriles) || barriles.length === 0) return;

  for (const b of barriles) {
    const bx = b.x - camX;
    const by = b.y - camY;

    if (b.tipoProp === "cadaver") {
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fillStyle = "#6b7280";
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = "#000000";
      ctx.stroke();

      if (Array.isArray(b.moscas)) {
        for (const m of b.moscas) {
          const mx = bx + m.ox;
          const my = by + m.oy;

          ctx.beginPath();
          ctx.arc(mx, my, 2.1, 0, Math.PI * 2);
          ctx.fillStyle = "#090d16";
          ctx.fill();
        }
      }
      continue;
    }

    if (b.tipoProp === "silla_oficina_pie" || b.tipoProp === "silla_oficina_tumbada") {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(b.rotacion || 0);

      if (!b.tumbado) {
        // Vista de tope (más grande)
        ctx.fillStyle = "#1e293b";
        ctx.beginPath();
        ctx.roundRect(-14.5, -21.5, 29, 8.5, 3.8);
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = "#090d16";
        ctx.stroke();

        ctx.fillStyle = "#334155";
        ctx.beginPath();
        ctx.roundRect(-12.2, -19.4, 24.4, 5.4, 2.5);
        ctx.fill();

        // Reposabrazos laterales en arco (tono oscuro para destacar)
        ctx.fillStyle = "#090d16";
        ctx.strokeStyle = "#020617";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.roundRect(-19.5, -9, 6.2, 18, 3);
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.roundRect(13.3, -9, 6.2, 18, 3);
        ctx.fill();
        ctx.stroke();

        // Asiento principal
        ctx.beginPath();
        ctx.roundRect(-13.8, -9, 27.6, 25.5, 7.5);
        ctx.fillStyle = "#475569";
        ctx.fill();
        ctx.lineWidth = 2.6;
        ctx.strokeStyle = "#090d16";
        ctx.stroke();
      } else {
        // Vista de lado: silla más grande, respaldo largo y parte de ruedas centrada
        ctx.lineCap = "round";
        ctx.lineJoin = "round";

        // Respaldo largo a la izquierda
        ctx.beginPath();
        ctx.roundRect(-22, -25, 8.5, 32, 3.6);
        ctx.fillStyle = "#475569";
        ctx.fill();
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = "#090d16";
        ctx.stroke();

        // Asiento conectado al respaldo
        const asientoY = -2;
        const asientoH = 6.8;
        ctx.beginPath();
        ctx.roundRect(-13.5, asientoY, 17, asientoH, 2.8);
        ctx.fillStyle = "#334155";
        ctx.fill();
        ctx.lineWidth = 2.8;
        ctx.strokeStyle = "#090d16";
        ctx.stroke();

        // Desplazamiento del conjunto de ruedas hacia el centro
        const shiftX = -2.5;
        const shiftY = -2;

        const troncoX = -2.5 + shiftX;
        const inicioTroncoY = asientoY + asientoH;
        const nodoY = 12.5 + shiftY;
        const r1 = { x: -15.5 + shiftX, y: 22.5 + shiftY };
        const r2 = { x: -2.5 + shiftX, y: 22.5 + shiftY };
        const r3 = { x: 10.5 + shiftX, y: 22.5 + shiftY };

        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        // Línea principal que baja y se divide en 3 hacia las ruedas
        ctx.moveTo(troncoX, inicioTroncoY);
        ctx.lineTo(troncoX, nodoY);
        ctx.moveTo(troncoX, nodoY);
        ctx.lineTo(r1.x, r1.y);
        ctx.moveTo(troncoX, nodoY);
        ctx.lineTo(r2.x, r2.y);
        ctx.moveTo(troncoX, nodoY);
        ctx.lineTo(r3.x, r3.y);
        ctx.stroke();

        // Tres ruedas conservando su forma y separación
        ctx.fillStyle = "#090d16";
        for (const pt of [r1, r2, r3]) {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 3.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();
      continue;
    }

    if (b.tipoProp === "archivador_pie" || b.tipoProp === "archivador_tumbado") {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(b.rotacion || 0);

      if (!b.tumbado) {
        const w = b.w || 34;
        const h = b.h || 34;
        const hw = w / 2;
        const hh = h / 2;

        ctx.fillStyle = "#334155";
        ctx.fillRect(-hw, -hh, w, h);

        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#090d16";
        ctx.strokeRect(-hw, -hh, w, h);

        ctx.fillStyle = "#64748b";
        ctx.fillRect(-hw + 4, -hh + 4, w - 8, h - 8);

        ctx.fillStyle = "#e2e8f0";
        ctx.fillRect(-6, -hh + 6, 12, 4);
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1;
        ctx.strokeRect(-6, -hh + 6, 12, 4);
      } else {
        const w = b.w || 68;
        const h = b.h || 34;
        const hw = w / 2;
        const hh = h / 2;

        ctx.fillStyle = "#1e293b";
        ctx.fillRect(-hw, -hh, w, h);

        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#090d16";
        ctx.strokeRect(-hw, -hh, w, h);

        const numCajones = 3;
        const anchoCajon = w / numCajones;
        for (let c = 0; c < numCajones; c++) {
          const cx = -hw + c * anchoCajon;
          const sale = b.cajonAbierto === c + 1 ? 8 : 0;
          const cajonY = -hh + 3 - sale * 0.35;
          const cajonH = h - 6 + sale * 0.7;

          ctx.fillStyle = c % 2 === 0 ? "#94a3b8" : "#7c8b9e";
          ctx.fillRect(cx + 2, cajonY, anchoCajon - 4, cajonH);

          ctx.strokeStyle = "#1e293b";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(cx + 2, cajonY, anchoCajon - 4, cajonH);

          ctx.fillStyle = "#e2e8f0";
          ctx.fillRect(cx + anchoCajon * 0.5 - 2.5, cajonY + 3, 5, 11);
          ctx.strokeStyle = "#0f172a";
          ctx.lineWidth = 1;
          ctx.strokeRect(cx + anchoCajon * 0.5 - 2.5, cajonY + 3, 5, 11);
        }
      }

      ctx.restore();
      continue;
    }

    if (!b.tumbado) {
      ctx.beginPath();
      ctx.arc(bx, by, b.r, 0, Math.PI * 2);
      ctx.fillStyle = "#dc2626";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#020617";
      ctx.stroke();

      const px = bx + Math.cos(b.anguloBorde) * (b.r - 3.5);
      const py = by + Math.sin(b.anguloBorde) * (b.r - 3.5);
      ctx.beginPath();
      ctx.arc(px, py, 2.4, 0, Math.PI * 2);
      ctx.fillStyle = "#090d16";
      ctx.fill();
    } else {
      ctx.save();
      ctx.translate(bx, by);
      ctx.rotate(b.rotacion || 0);

      const w = 66;
      const h = 36;
      const hw = w / 2;
      const hh = h / 2;

      ctx.fillStyle = "#e11d2a";
      ctx.fillRect(-hw, -hh, w, h);

      ctx.fillStyle = "rgba(153, 27, 27, 0.32)";
      ctx.fillRect(-hw + 4, -hh + 2, 8, h - 4);
      ctx.fillRect(hw - 12, -hh + 2, 8, h - 4);

      ctx.fillStyle = "#fbbf24";
      ctx.fillRect(-10, -10, 20, 20);

      ctx.save();
      ctx.rotate(-Math.PI / 2);

      ctx.beginPath();
      ctx.moveTo(0, -7.2);
      ctx.bezierCurveTo(5.6, -0.5, 5.4, 6.2, 0, 6.8);
      ctx.bezierCurveTo(-5.4, 6.2, -5.6, -0.5, 0, -7.2);
      ctx.closePath();
      ctx.fillStyle = "#2b343b";
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 1.4, 3.4, Math.PI * 0.62, Math.PI * 1.02);
      ctx.lineWidth = 1.3;
      ctx.lineCap = "round";
      ctx.strokeStyle = "#f8fafc";
      ctx.stroke();

      ctx.restore();

      ctx.fillStyle = "#2b343b";
      ctx.fillRect(-hw, -hh - 1, 5, h + 2);
      ctx.fillRect(hw - 5, -hh - 1, 5, h + 2);
      ctx.fillRect(-16, -hh - 1, 3.5, h + 2);
      ctx.fillRect(12.5, -hh - 1, 3.5, h + 2);

      ctx.restore();
    }
  }
}