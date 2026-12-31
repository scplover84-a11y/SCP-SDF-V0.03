(function () {
  const RUTA_IMAGEN_GORRO = "gorro.png";

  const SOMBREROS = {
    ninguno: {
      id: "ninguno",
      nombre: { es: "Sin sombrero", en: "No hat" },
      precio: 0
    },
    santa: {
      id: "santa",
      nombre: { es: "Santa Claus", en: "Santa Claus" },
      precio: 0,
      imagen: RUTA_IMAGEN_GORRO
    },
    cono: {
      id: "cono",
      nombre: { es: "Cono de tráfico", en: "Traffic cone" },
      precio: 50
    },
    cazo: {
      id: "cazo",
      nombre: { es: "Cazo", en: "Saucepan" },
      precio: 0
    },
    corona_negra: {
      id: "corona_negra",
      nombre: { es: "Corona negra", en: "Black crown" },
      precio: 75
    },
    patata: {
      id: "patata",
      nombre: { es: "Patata", en: "Potato" },
      precio: 40
    },
    orejas_gato: {
      id: "orejas_gato",
      nombre: { es: "Orejas de gato", en: "Cat ears" },
      precio: 60
    },
    casco_scp: {
      id: "casco_scp",
      nombre: { es: "Casco de SCP", en: "SCP helmet" },
      precio: 100
    },
    auriculares: {
      id: "auriculares",
      nombre: { es: "Auriculares", en: "Gaming headset" },
      precio: 80
    },
    beret: {
      id: "beret",
      nombre: { es: "Boina francesa", en: "French beret" },
      precio: 55
    },
    soldier_beret: {
      id: "soldier_beret",
      nombre: { es: "Boina militar", en: "Soldier beret" },
      precio: 70
    },
    viking_helmet: {
      id: "viking_helmet",
      nombre: { es: "Casco vikingo", en: "Viking helmet" },
      precio: 95
    }
  };

  const imgGorro = new Image();
  let imgGorroLista = false;
  imgGorro.onload = () => {
    imgGorroLista = true;
    if (typeof window.renderizarMercado === "function") {
      const mModal = document.getElementById("market-modal");
      if (mModal && mModal.style.display === "flex") {
        window.renderizarMercado();
      }
    }
  };
  imgGorro.onerror = () => {
    imgGorroLista = false;
  };
  imgGorro.src = RUTA_IMAGEN_GORRO;

  function obtenerSombrerosDisponibles() {
    return Object.values(SOMBREROS).filter(s => s.id !== "ninguno");
  }

  function obtenerSombreroPorId(id) {
    return SOMBREROS[id] || SOMBREROS.ninguno;
  }

  function nombreSombrero(id, lang = "es") {
    const s = obtenerSombreroPorId(id);
    const idioma = typeof idiomaActual === "string" ? idiomaActual : lang;
    return (s.nombre && (s.nombre[idioma] || s.nombre[lang] || s.nombre.es)) || id;
  }

  function precioSombrero(id) {
    const s = obtenerSombreroPorId(id);
    return Number(s.precio) || 0;
  }

  function trazarSiluetaSombrero(ctxTarget, idSombrero, escala = 1) {
    if (!idSombrero || idSombrero === "ninguno") return;

    ctxTarget.save();
    ctxTarget.scale(escala, escala);

    if (idSombrero === "santa") {
      ctxTarget.save();
      ctxTarget.scale(-1, 1);

      ctxTarget.beginPath();
      ctxTarget.moveTo(-10, 1);
      ctxTarget.bezierCurveTo(-11, -13, -1, -19, 11, -12);
      ctxTarget.bezierCurveTo(15, -9, 15, -5, 12, -3);
      ctxTarget.bezierCurveTo(7, -8, 4, -5, 7, 1);
      ctxTarget.closePath();

      ctxTarget.fillStyle = "#dc2626";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.6;
      ctxTarget.strokeStyle = "#450a0a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.arc(14, -5, 3.5, 0, Math.PI * 2);
      ctxTarget.fillStyle = "#ffffff";
      ctxTarget.fill();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-12, 0, 24, 5.5, 2.5);
      ctxTarget.fillStyle = "#f8fafc";
      ctxTarget.fill();

      ctxTarget.restore();
    } else if (idSombrero === "cono") {
      ctxTarget.beginPath();
      ctxTarget.moveTo(-3.5, -15);
      ctxTarget.lineTo(3.5, -15);
      ctxTarget.lineTo(9.5, 2);
      ctxTarget.lineTo(-9.5, 2);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#f97316";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.5;
      ctxTarget.strokeStyle = "#431407";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.moveTo(-5.5, -9);
      ctxTarget.lineTo(5.5, -9);
      ctxTarget.lineTo(7, -4.5);
      ctxTarget.lineTo(-7, -4.5);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#f8fafc";
      ctxTarget.fill();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-12.5, 1.5, 25, 4.5, 2);
      ctxTarget.fillStyle = "#ea580c";
      ctxTarget.fill();
      ctxTarget.strokeStyle = "#431407";
      ctxTarget.stroke();
    } else if (idSombrero === "cazo") {
      ctxTarget.save();
      ctxTarget.translate(0, -8);
      ctxTarget.scale(1.6, 1.6);
      ctxTarget.scale(-1, -1);

      ctxTarget.beginPath();
      ctxTarget.roundRect(9.5, -7.5, 11.5, 3.4, 1.5);
      ctxTarget.fillStyle = "#334155";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.4;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.moveTo(-10, -11);
      ctxTarget.lineTo(10, -11);
      ctxTarget.lineTo(8.5, 2.5);
      ctxTarget.quadraticCurveTo(0, 5, -8.5, 2.5);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#94a3b8";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.5;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-11.5, -13, 23, 3, 1.5);
      ctxTarget.fillStyle = "#e2e8f0";
      ctxTarget.fill();

      ctxTarget.restore();
    } else if (idSombrero === "corona_negra") {
      ctxTarget.beginPath();
      ctxTarget.moveTo(-11, 2);
      ctxTarget.lineTo(-12.5, -10);
      ctxTarget.lineTo(-5.5, -3.5);
      ctxTarget.lineTo(0, -13);
      ctxTarget.lineTo(5.5, -3.5);
      ctxTarget.lineTo(12.5, -10);
      ctxTarget.lineTo(11, 2);
      ctxTarget.closePath();

      ctxTarget.fillStyle = "#111827";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.6;
      ctxTarget.strokeStyle = "#030712";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-11.5, -0.5, 23, 3.5, 1.5);
      ctxTarget.fillStyle = "#1f2937";
      ctxTarget.fill();

      const puntas = [
        { x: -12.5, y: -11.5, c: "#64748b" },
        { x: 0, y: -14.5, c: "#e2e8f0" },
        { x: 12.5, y: -11.5, c: "#64748b" }
      ];
      for (const p of puntas) {
        ctxTarget.beginPath();
        ctxTarget.arc(p.x, p.y, 2, 0, Math.PI * 2);
        ctxTarget.fillStyle = p.c;
        ctxTarget.fill();
      }
    } else if (idSombrero === "patata") {
      ctxTarget.beginPath();
      ctxTarget.ellipse(0, -4, 12.5, 8.5, -0.08, 0, Math.PI * 2);
      ctxTarget.fillStyle = "#a16207";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.6;
      ctxTarget.strokeStyle = "#422006";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.ellipse(-3, -7, 6.5, 2.8, -0.15, 0, Math.PI * 2);
      ctxTarget.fillStyle = "#ca8a04";
      ctxTarget.fill();

      const marcas = [
        { x: -6, y: -3, r: 1.3 },
        { x: 2, y: -2, r: 1.5 },
        { x: 7, y: -5.5, r: 1.2 },
        { x: -1, y: -6.5, r: 1.1 }
      ];
      ctxTarget.fillStyle = "#422006";
      for (const m of marcas) {
        ctxTarget.beginPath();
        ctxTarget.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctxTarget.fill();
      }
    } else if (idSombrero === "orejas_gato") {
      ctxTarget.beginPath();
      ctxTarget.moveTo(-12, 2);
      ctxTarget.lineTo(-10.5, -13);
      ctxTarget.lineTo(-2.5, -2);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#334155";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.5;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.moveTo(-10, 0.5);
      ctxTarget.lineTo(-9.2, -9.5);
      ctxTarget.lineTo(-4.5, -1);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#f472b6";
      ctxTarget.fill();

      ctxTarget.beginPath();
      ctxTarget.moveTo(2.5, -2);
      ctxTarget.lineTo(10.5, -13);
      ctxTarget.lineTo(12, 2);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#334155";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.5;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.moveTo(4.5, -1);
      ctxTarget.lineTo(9.2, -9.5);
      ctxTarget.lineTo(10, 0.5);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#f472b6";
      ctxTarget.fill();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-11.5, -1, 23, 4, 2);
      ctxTarget.fillStyle = "#1e293b";
      ctxTarget.fill();
    } else if (idSombrero === "casco_scp") {
      ctxTarget.beginPath();
      ctxTarget.arc(0, -3, 11.5, Math.PI, 0, false);
      ctxTarget.lineTo(12.5, 2.5);
      ctxTarget.lineTo(-12.5, 2.5);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#1e293b";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.6;
      ctxTarget.strokeStyle = "#090d16";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-9.5, -4, 19, 5, 2);
      ctxTarget.fillStyle = "#0f172a";
      ctxTarget.fill();

      ctxTarget.beginPath();
      ctxTarget.moveTo(-6.5, -2.5);
      ctxTarget.lineTo(2.5, -2.5);
      ctxTarget.strokeStyle = "#38bdf8";
      ctxTarget.lineWidth = 1.2;
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.arc(0, -9, 3.3, 0, Math.PI * 2);
      ctxTarget.fillStyle = "#f8fafc";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.arc(0, -9, 1.3, 0, Math.PI * 2);
      ctxTarget.fillStyle = "#0f172a";
      ctxTarget.fill();
    } else if (idSombrero === "auriculares") {
      // Auriculares grandes, almohadillas grises algo más pequeñas y desplazadas hacia afuera para no invadir al personaje
      ctxTarget.save();
      ctxTarget.translate(0, 5.5);
      ctxTarget.scale(1.16, 1.16);

      ctxTarget.beginPath();
      ctxTarget.arc(0, 10.5, 19.6, Math.PI * 1.13, -Math.PI * 0.13, false);
      ctxTarget.strokeStyle = "#090d16";
      ctxTarget.lineWidth = 6.4;
      ctxTarget.lineCap = "round";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.arc(0, 10.5, 19.6, Math.PI * 1.13, -Math.PI * 0.13, false);
      ctxTarget.strokeStyle = "#334155";
      ctxTarget.lineWidth = 3.1;
      ctxTarget.lineCap = "round";
      ctxTarget.stroke();

      // Almohadilla izquierda gris más contenida hacia afuera
      ctxTarget.beginPath();
      ctxTarget.roundRect(-24.8, 4.5, 9.5, 16.5, 3.8);
      ctxTarget.fillStyle = "#94a3b8";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.9;
      ctxTarget.strokeStyle = "#090d16";
      ctxTarget.stroke();

      // Almohadilla derecha gris más contenida hacia afuera
      ctxTarget.beginPath();
      ctxTarget.roundRect(15.3, 4.5, 9.5, 16.5, 3.8);
      ctxTarget.fillStyle = "#94a3b8";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.9;
      ctxTarget.strokeStyle = "#090d16";
      ctxTarget.stroke();

      // Detalle gris claro en las almohadillas
      ctxTarget.beginPath();
      ctxTarget.roundRect(-21.6, 7.5, 3.2, 10.5, 1.3);
      ctxTarget.fillStyle = "#cbd5e1";
      ctxTarget.fill();

      ctxTarget.beginPath();
      ctxTarget.roundRect(18.4, 7.5, 3.2, 10.5, 1.3);
      ctxTarget.fillStyle = "#cbd5e1";
      ctxTarget.fill();

      ctxTarget.restore();
    } else if (idSombrero === "beret") {
      ctxTarget.beginPath();
      ctxTarget.moveTo(2.5, -9.5);
      ctxTarget.lineTo(4.5, -12.5);
      ctxTarget.strokeStyle = "#450a0a";
      ctxTarget.lineWidth = 2.2;
      ctxTarget.lineCap = "round";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.moveTo(-16.5, 1.5);
      ctxTarget.bezierCurveTo(-19.5, -6.5, -5.5, -10.5, 8.5, -9.5);
      ctxTarget.bezierCurveTo(17.5, -8.8, 19.5, -3.5, 16.5, 1.5);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#991b1b";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.8;
      ctxTarget.strokeStyle = "#450a0a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-14.5, -0.5, 29, 3.2, 1.5);
      ctxTarget.fillStyle = "#7f1d1d";
      ctxTarget.fill();
    } else if (idSombrero === "soldier_beret") {
      ctxTarget.beginPath();
      ctxTarget.moveTo(-16.5, 1.5);
      ctxTarget.bezierCurveTo(-18.5, -6.5, -4.5, -9.8, 8.5, -8.8);
      ctxTarget.bezierCurveTo(17, -8, 18.8, -3, 16.5, 1.5);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#3f6212";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.8;
      ctxTarget.strokeStyle = "#1a2e05";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-15, -0.8, 30, 3.4, 1.5);
      ctxTarget.fillStyle = "#365314";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.3;
      ctxTarget.strokeStyle = "#1a2e05";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.arc(-6, -4.2, 2.8, 0, Math.PI * 2);
      ctxTarget.fillStyle = "#eab308";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.1;
      ctxTarget.strokeStyle = "#1a2e05";
      ctxTarget.stroke();
    } else if (idSombrero === "viking_helmet") {
      ctxTarget.save();
      ctxTarget.translate(0, 6.5);
      ctxTarget.scale(1.12, 1.12);

      ctxTarget.beginPath();
      ctxTarget.moveTo(-16.5, -2.5);
      ctxTarget.quadraticCurveTo(-26, -7.5, -23.5, -21.5);
      ctxTarget.quadraticCurveTo(-18.8, -15, -14.8, -8);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#fef3c7";
      ctxTarget.fill();
      ctxTarget.lineWidth = 2;
      ctxTarget.strokeStyle = "#451a03";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.moveTo(16.5, -2.5);
      ctxTarget.quadraticCurveTo(26, -7.5, 23.5, -21.5);
      ctxTarget.quadraticCurveTo(18.8, -15, 14.8, -8);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#fef3c7";
      ctxTarget.fill();
      ctxTarget.lineWidth = 2;
      ctxTarget.strokeStyle = "#451a03";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.arc(0, -4, 16.5, Math.PI, 0, false);
      ctxTarget.lineTo(17.5, 3);
      ctxTarget.lineTo(-17.5, 3);
      ctxTarget.closePath();
      ctxTarget.fillStyle = "#64748b";
      ctxTarget.fill();
      ctxTarget.lineWidth = 2;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-3.2, -20.5, 6.4, 23.5, 2);
      ctxTarget.fillStyle = "#94a3b8";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.5;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.beginPath();
      ctxTarget.roundRect(-17.5, -1.5, 35, 5, 2);
      ctxTarget.fillStyle = "#475569";
      ctxTarget.fill();
      ctxTarget.lineWidth = 1.5;
      ctxTarget.strokeStyle = "#0f172a";
      ctxTarget.stroke();

      ctxTarget.restore();
    }

    ctxTarget.restore();
  }

  function dibujarSombreroSolo(ctxTarget, cx, cy, idSombrero, escala = 1, rotacion = 0) {
    if (!ctxTarget || !idSombrero || idSombrero === "ninguno") return;

    ctxTarget.save();
    ctxTarget.translate(cx, cy);
    ctxTarget.rotate(rotacion);
    ctxTarget.scale(escala, escala);

    if (idSombrero === "santa" && (imgGorroLista || (imgGorro.complete && imgGorro.naturalWidth > 0))) {
      const ancho = 26;
      const alto = 26;
      const prevComp = ctxTarget.globalCompositeOperation;
      ctxTarget.globalCompositeOperation = "multiply";

      ctxTarget.save();
      ctxTarget.scale(-1, 1);
      ctxTarget.drawImage(imgGorro, -ancho / 2, -alto / 2, ancho, alto);
      ctxTarget.restore();

      ctxTarget.globalCompositeOperation = prevComp;
    } else {
      trazarSiluetaSombrero(ctxTarget, idSombrero, 1);
    }

    ctxTarget.restore();
  }

  function dibujarSombreroJugador(ctxTarget, cx, cy, radioJugador, angPuntero, idSombrero) {
    if (!ctxTarget || !idSombrero || idSombrero === "ninguno") return;
    const r = radioJugador || 18;
    const ang = Number.isFinite(angPuntero) ? angPuntero : 0;

    const angOrbita = ang + Math.PI + Math.PI / 2;
    const radioOrbita = r * 0.85;

    const sx = cx + Math.cos(angOrbita) * radioOrbita;
    const sy = cy + Math.sin(angOrbita) * radioOrbita;
    const escala = Math.max(0.75, r / 20);
    const rotacion = angOrbita + Math.PI / 2;

    dibujarSombreroSolo(ctxTarget, sx, sy, idSombrero, escala, rotacion);
  }

  window.SOMBREROS_CATALOGO = SOMBREROS;
  window.obtenerSombrerosDisponibles = obtenerSombrerosDisponibles;
  window.obtenerSombreroPorId = obtenerSombreroPorId;
  window.nombreSombrero = nombreSombrero;
  window.precioSombrero = precioSombrero;
  window.dibujarSombreroSolo = dibujarSombreroSolo;
  window.dibujarSombreroJugador = dibujarSombreroJugador;
})();