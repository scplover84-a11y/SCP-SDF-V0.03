let headstartTimer = 10;
let primeraEntidadSpawneada = false;
let cooldownEntidad5 = 0;
const cooldownRanuras = [];

const DURACION_ENTIDAD5 = 60; // 1 minuto activa
const RESPAWN_ENTIDAD5 = 90;  // 1 minuto y medio antes de poder volver a aparecer

function resetDirector() {
  headstartTimer = 10;
  primeraEntidadSpawneada = false;
  cooldownEntidad5 = 0;
  cooldownRanuras.length = 0;
}

// Llamado cuando una entidad desaparece por tiempo o muere a disparos
function notificarEntidadTerminada(idEntidad) {
  if (idEntidad === 5) {
    cooldownEntidad5 = RESPAWN_ENTIDAD5;
  }
  cooldownRanuras.push(20);
}

function obtenerCupoEntidades() {
  if (jug.pts >= 750) return 5;
  if (jug.pts >= 500) return 3;
  if (jug.pts > 200) return 2;
  return 1;
}

function buscarPuntoSpawnSeguro() {
  const cj = Math.floor(jug.x / S), fj = Math.floor(jug.y / S);
  const candidatos = [];

  for (let radio = 2; radio <= 3; radio++) {
    for (let dc = -radio; dc <= radio; dc++) {
      for (let df = -radio; df <= radio; df++) {
        if (Math.abs(dc) !== radio && Math.abs(df) !== radio) continue;
        const c = cj + dc, f = fj + df;
        if (c === 0 && f === 0) continue;
        const sec = getSec(c, f);
        const ex = c * S + S / 2, ey = f * S + S / 2;
        const choca = sec.w.some(p => ex + 24 > p.x && ex - 24 < p.x + p.w && ey + 24 > p.y && ey - 24 < p.y + p.h);
        if (!choca && hayCaminoAlJugador(c, f)) {
          candidatos.push({ x: ex, y: ey });
        }
      }
    }
  }

  if (candidatos.length > 0) {
    return candidatos[Math.floor(Math.random() * candidatos.length)];
  }
  const ang = Math.random() * Math.PI * 2;
  return { x: jug.x + Math.cos(ang) * 750, y: jug.y + Math.sin(ang) * 750 };
}

function puedeSpawnearEntidad5() {
  return (
    typeof ene5 !== "undefined" &&
    ene5.length === 0 &&
    typeof invocarEntidad5En === "function" &&
    cooldownEntidad5 <= 0
  );
}

function invocarEntidadPorId(id) {
  const pos = buscarPuntoSpawnSeguro();
  if (id === 1 && ene.length === 0) {
    iniciarPersecucionEne1(pos.x, pos.y);
    return true;
  }
  if (id === 2 && acechadores.length === 0) {
    iniciarPersecucion(pos.x, pos.y);
    return true;
  }
  if (id === 3 && llorones.length === 0) {
    invocarEntidad3En(pos.x, pos.y);
    return true;
  }
  if (
    id === 4 &&
    typeof entidades4 !== "undefined" &&
    entidades4.length === 0 &&
    typeof invocarEntidad4En === "function" &&
    (typeof cooldownEntidad4 === "undefined" || cooldownEntidad4 <= 0)
  ) {
    invocarEntidad4En(pos.x, pos.y);
    return true;
  }
  if (id === 5 && puedeSpawnearEntidad5()) {
    invocarEntidad5En(pos.x, pos.y);
    if (typeof timerDuracionEne5 !== "undefined") {
      timerDuracionEne5 = DURACION_ENTIDAD5;
    }
    return true;
  }
  return false;
}

function obtenerPoolPermitido() {
  if (!primeraEntidadSpawneada) return [1];
  if (jug.pts >= 500) return [1, 2, 3, 4, 5];
  if (jug.pts > 200) return [2, 3, 4];
  return [1];
}

function spawnearEntidadAleatoria() {
  const pool = obtenerPoolPermitido();
  const disponibles = pool.filter(id => {
    if (id === 1) return ene.length === 0;
    if (id === 2) return acechadores.length === 0;
    if (id === 3) return llorones.length === 0;
    if (id === 4) {
      return (
        typeof entidades4 !== "undefined" &&
        entidades4.length === 0 &&
        typeof invocarEntidad4En === "function" &&
        (typeof cooldownEntidad4 === "undefined" || cooldownEntidad4 <= 0)
      );
    }
    if (id === 5) return puedeSpawnearEntidad5();
    return false;
  });

  if (disponibles.length === 0) return;

  const elegida = disponibles[Math.floor(Math.random() * disponibles.length)];
  if (invocarEntidadPorId(elegida)) {
    primeraEntidadSpawneada = true;
  }
}

function spawnearTodasEntidadesFaltantes() {
  const orden = [1, 2, 3, 4, 5];
  for (const id of orden) {
    if (invocarEntidadPorId(id)) {
      primeraEntidadSpawneada = true;
    }
  }
}

function actualizarDirector(dt) {
  if (headstartTimer > 0) {
    headstartTimer = Math.max(0, headstartTimer - dt);
    return;
  }

  if (cooldownEntidad5 > 0) {
    cooldownEntidad5 = Math.max(0, cooldownEntidad5 - dt);
  }

  for (let i = cooldownRanuras.length - 1; i >= 0; i--) {
    cooldownRanuras[i] -= dt;
    if (cooldownRanuras[i] <= 0) cooldownRanuras.splice(i, 1);
  }

  const totalE4 = typeof entidades4 !== "undefined" ? entidades4.length : 0;
  const totalE5 = typeof ene5 !== "undefined" ? ene5.length : 0;
  const activas = ene.length + acechadores.length + llorones.length + totalE4 + totalE5;
  const cupo = obtenerCupoEntidades();

  while (activas + cooldownRanuras.length > cupo && cooldownRanuras.length > 0) {
    cooldownRanuras.pop();
  }

  if (jug.pts >= 750) {
    if (activas + cooldownRanuras.length < cupo) {
      spawnearTodasEntidadesFaltantes();
    }
    return;
  }

  if (activas + cooldownRanuras.length < cupo) {
    spawnearEntidadAleatoria();
  }
}