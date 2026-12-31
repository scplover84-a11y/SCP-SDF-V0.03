(function () {
  if (window.__EXPLORADOR2D_COLORES_LOADED__) return;
  window.__EXPLORADOR2D_COLORES_LOADED__ = true;

  const COLORES_BASE = ["#e2e8f0", "#38bdf8", "#0f172a"];
  const COLORES_MERCADO_ANTERIORES = ["#34d399", "#fbbf24", "#f87171", "#c084fc", "#fb923c", "#f472b6"];

  const NUEVOS_COLORES_MERCADO = [
    "#f4f1ea", "#e52b50", "#e3a857", "#3fcc5e", "#1e90ff", "#002fa7",
    "#6050dc", "#2e5090", "#007fff", "#e34234", "#e6db74", "#7fff00",
    "#a81c07", "#1f6f5c", "#801818", "#b06500", "#d4af37", "#a41c32",
    "#5c3a21", "#7ba05b", "#ccccff", "#6b7280", "#cc0000", "#66023c",
    "#d9a738", "#ff91af", "#e32636", "#5e1914", "#c93b2b", "#8f00ff",
    "#1c39bb", "#050505", "#71bc78", "#40826d", "#a3c1ad", "#2a9d8f",
    "#5f9ea0", "#6495ed", "#738678", "#3eb489", "#0014a8",
    // 30 colores añadidos
    "#ff0000", // Rojo
    "#dc143c", // Carmesí
    "#ff2400", // Escarlata
    "#800000", // Granate
    "#722f37", // Burdeos
    "#ff7f50", // Coral
    "#e30b5d", // Frambuesa
    "#ff00ff", // Magenta
    "#fa8072", // Salmón
    "#ff7f00", // Naranja
    "#ffbf00", // Ámbar
    "#ff7518", // Calabaza
    "#ffd700", // Dorado
    "#e1ad01", // Mostaza
    "#bfff00", // Lima
    "#50c878", // Esmeralda
    "#00a86b", // Jade
    "#808000", // Oliva
    "#98ff98", // Menta
    "#93c572", // Pistacho
    "#0000ff", // Azul
    "#87ceeb", // Celeste
    "#0047ab", // Cobalto
    "#0f52ba", // Zafiro
    "#00ffff", // Cian
    "#000080", // Marino
    "#800080", // Morado
    "#c8a2c8", // Lila
    "#8b4513", // Marrón
    "#7851a9"  // Amatista
  ];

  const TODOS_LOS_COLORES = [
    ...COLORES_BASE,
    ...COLORES_MERCADO_ANTERIORES,
    ...NUEVOS_COLORES_MERCADO
  ];

  const FORMAS_MERCADO = ["circulo", "cuadrado", "hexagono", "donut", "corazon", "bart"];

  const RUTA_IMAGEN_BART = "bart.png";
  const ESCALA_BART_JUGADOR = 3.1;
  const imgBart = new Image();
  let imgBartLista = false;

  imgBart.onload = () => {
    imgBartLista = true;
    if (typeof window.renderizarMercado === "function") {
      const mModal = document.getElementById("market-modal");
      if (mModal && mModal.style.display === "flex") {
        window.renderizarMercado();
      }
    }
  };

  imgBart.onerror = () => {
    imgBartLista = false;
  };

  imgBart.src = RUTA_IMAGEN_BART;

  function dibujarFormaBart(ctxTarget, cx, cy, tamano) {
    if (!ctxTarget) return false;
    const lista = imgBartLista || (imgBart.complete && imgBart.naturalWidth > 0);
    if (!lista) return false;

    const ratio = imgBart.naturalWidth / imgBart.naturalHeight || 0.42;
    const alto = tamano;
    const ancho = alto * ratio;

    ctxTarget.save();
    ctxTarget.drawImage(imgBart, cx - ancho / 2, cy - alto / 2, ancho, alto);
    ctxTarget.restore();
    return true;
  }

  const COLORES_TEXTO_CLARO = new Set([
    "#0f172a", "#050505", "#002fa7", "#6050dc", "#2e5090",
    "#66023c", "#5e1914", "#1c39bb", "#0014a8", "#8f00ff",
    "#a81c07", "#801818", "#a41c32", "#800000", "#722f37",
    "#0000ff", "#0047ab", "#0f52ba", "#000080", "#800080",
    "#7851a9"
  ]);

  function colorUsaTextoClaro(hex) {
    return COLORES_TEXTO_CLARO.has(String(hex || "").toLowerCase());
  }

  window.COLORES_BASE = COLORES_BASE;
  window.COLORES_MERCADO_ANTERIORES = COLORES_MERCADO_ANTERIORES;
  window.NUEVOS_COLORES_MERCADO = NUEVOS_COLORES_MERCADO;
  window.TODOS_LOS_COLORES = TODOS_LOS_COLORES;
  window.FORMAS_MERCADO = FORMAS_MERCADO;
  window.ESCALA_BART_JUGADOR = ESCALA_BART_JUGADOR;
  window.dibujarFormaBart = dibujarFormaBart;
  window.colorUsaTextoClaro = colorUsaTextoClaro;
})();