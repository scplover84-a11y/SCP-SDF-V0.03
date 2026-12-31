const LANG_KEY = "explorador2d_lang_v1";
const IDIOMAS = ["es", "en", "fr", "pt", "pl", "ru", "zh"];

let idiomaActual = localStorage.getItem(LANG_KEY) || "es";
if (!IDIOMAS.includes(idiomaActual)) idiomaActual = "es";
if (typeof window !== "undefined") window.idiomaActual = idiomaActual;

const TEXTOS = {
  es: {
    tituloPagina: "Explorador 2D",
    btnIdioma: "Idioma: Español",
    hudMover: "Mover",
    keyRaton: "Ratón",
    hudApuntar: "Apuntar",
    hudPausa: "Pausa",
    hudLinterna: "Linterna:",
    linternaApagada: "APAGADA",
    linternaEncendida: "ENCENDIDA",
    keyClic: "Clic",
    hudPistola: "Pistola:",
    hudBalas: "balas",
    hudRalentizado: "¡RALENTIZADO!",
    hudPuntuacion: "Puntuación:",
    hudRecord: "Récord:",
    hudCreditos: "Créditos:",
    gpsTitulo: "RADAR GPS",
    muerteTitulo: "HAS MUERTO",
    puntuacionFinal: "Puntuación final:",
    placeholderNombre: "Escribe tu nombre...",
    guardar: "Guardar en Leaderboard",
    guardadoMsg: "¡Puntuación guardada!",
    verLeaderboard: "Ver Leaderboard",
    volverJugar: "Volver a jugar",
    pausaTitulo: "PAUSA",
    continuar: "Continuar",
    reiniciarPartida: "Reiniciar partida",
    sonidoAmbiente: "Ambiente",
    sonidoPagina: "Sonido de página",
    libroEntidades: "Libro de Entidades",
    libroPorRevelar: "({n} por revelar)",
    libroTitulo: "Libro de Entidades",
    libroCerrar: "Cerrar",
    libroPaginaAnterior: "Página anterior",
    libroPaginaSiguiente: "Página siguiente",
    libroParrafoCensurado: "Párrafo censurado",
    libroIndicadorPagina: "{actual} / {total} — {entidad}",
    mercado: "Mercado",
    mercadoTitulo: "MERCADO",
    tabColores: "Colores",
    tabFormas: "Formas",
    tabSombreros: "Sombreros",
    modoRelleno: "Relleno",
    modoContorno: "Contorno",
    comprar: "Comprar",
    equipar: "Equipar",
    equipado: "Equipado",
    sinCreditos: "Sin créditos suficientes",
    formaCirculo: "Círculo",
    formaCuadrado: "Cuadrado",
    formaHexagono: "Hexágono",
    formaDonut: "Donut",
    formaCorazon: "Corazón",
    sombreroNinguno: "Sin sombrero",
    sombreroSanta: "Santa Claus",
    leaderboard: "Leaderboard",
    salir: "Salir",
    leaderboardTitulo: "LEADERBOARD",
    volver: "Volver",
    sinPuntuaciones: "Aún no hay puntuaciones guardadas",
    anonimo: "Anónimo",
    gpsActiva: "Activa",
    gpsPasiva: "Pasiva",
    gpsIra: "Ira",
    gpsCaza: "Caza",
    gpsProxima: "Próxima en",
    gpsBuscando: "Buscando...",
    cofreHud: "Cofre (5s)",
    cofreAbrirHint: "Quieto + [R] (5s)",
    cofreBotinDocs: "+3 Documentos (+30 pts)",
    cofreBotinArmas: "+2 Pistolas (+20 balas)",
    cofreBotinGps: "¡GPS obtenido!"
  },
  en: {
    tituloPagina: "2D Explorer",
    btnIdioma: "Language: English",
    hudMover: "Move",
    keyRaton: "Mouse",
    hudApuntar: "Aim",
    hudPausa: "Pause",
    hudLinterna: "Flashlight:",
    linternaApagada: "OFF",
    linternaEncendida: "ON",
    keyClic: "Click",
    hudPistola: "Pistol:",
    hudBalas: "bullets",
    hudRalentizado: "SLOWED!",
    hudPuntuacion: "Score:",
    hudRecord: "Best:",
    hudCreditos: "Credits:",
    gpsTitulo: "GPS RADAR",
    muerteTitulo: "YOU DIED",
    puntuacionFinal: "Final score:",
    placeholderNombre: "Enter your name...",
    guardar: "Save to Leaderboard",
    guardadoMsg: "Score saved!",
    verLeaderboard: "View Leaderboard",
    volverJugar: "Play again",
    pausaTitulo: "PAUSED",
    continuar: "Continue",
    reiniciarPartida: "Restart match",
    sonidoAmbiente: "Ambience",
    sonidoPagina: "Page sound",
    libroEntidades: "Entity Book",
    libroPorRevelar: "({n} to reveal)",
    libroTitulo: "Entity Book",
    libroCerrar: "Close",
    libroPaginaAnterior: "Previous page",
    libroPaginaSiguiente: "Next page",
    libroParrafoCensurado: "Redacted paragraph",
    libroIndicadorPagina: "{actual} / {total} — {entidad}",
    mercado: "Market",
    mercadoTitulo: "MARKET",
    tabColores: "Colors",
    tabFormas: "Shapes",
    tabSombreros: "Hats",
    modoRelleno: "Fill",
    modoContorno: "Outline",
    comprar: "Buy",
    equipar: "Equip",
    equipado: "Equipped",
    sinCreditos: "Not enough credits",
    formaCirculo: "Circle",
    formaCuadrado: "Square",
    formaHexagono: "Hexagon",
    formaDonut: "Donut",
    formaCorazon: "Heart",
    sombreroNinguno: "No hat",
    sombreroSanta: "Santa Claus",
    leaderboard: "Leaderboard",
    salir: "Quit",
    leaderboardTitulo: "LEADERBOARD",
    volver: "Back",
    sinPuntuaciones: "No saved scores yet",
    anonimo: "Anonymous",
    gpsActiva: "Active",
    gpsPasiva: "Passive",
    gpsIra: "Rage",
    gpsCaza: "Hunt",
    gpsProxima: "Next in",
    gpsBuscando: "Searching...",
    cofreHud: "Chest (5s)",
    cofreAbrirHint: "Stand still + [R] (5s)",
    cofreBotinDocs: "+3 Documents (+30 pts)",
    cofreBotinArmas: "+2 Pistols (+20 ammo)",
    cofreBotinGps: "GPS obtained!"
  },
  fr: {
    tituloPagina: "Explorateur 2D",
    btnIdioma: "Langue : Français",
    hudMover: "Déplacer",
    keyRaton: "Souris",
    hudApuntar: "Viser",
    hudPausa: "Pause",
    hudLinterna: "Lampe torche :",
    linternaApagada: "ÉTEINTE",
    linternaEncendida: "ALLUMÉE",
    keyClic: "Clic",
    hudPistola: "Pistolet :",
    hudBalas: "balles",
    hudRalentizado: "RALENTI !",
    hudPuntuacion: "Score :",
    hudRecord: "Record :",
    hudCreditos: "Crédits :",
    gpsTitulo: "RADAR GPS",
    muerteTitulo: "VOUS ÊTES MORT",
    puntuacionFinal: "Score final :",
    placeholderNombre: "Entrez votre nom...",
    guardar: "Enregistrer dans le classement",
    guardadoMsg: "Score enregistré !",
    verLeaderboard: "Voir le classement",
    volverJugar: "Rejouer",
    pausaTitulo: "PAUSE",
    continuar: "Continuer",
    reiniciarPartida: "Recommencer la partie",
    sonidoAmbiente: "Ambiance",
    sonidoPagina: "Son de page",
    libroEntidades: "Livre des entités",
    libroPorRevelar: "({n} à révéler)",
    libroTitulo: "Livre des entités",
    libroCerrar: "Fermer",
    libroPaginaAnterior: "Page précédente",
    libroPaginaSiguiente: "Page suivante",
    libroParrafoCensurado: "Paragraphe censuré",
    libroIndicadorPagina: "{actual} / {total} — {entidad}",
    mercado: "Marché",
    mercadoTitulo: "MARCHÉ",
    tabColores: "Couleurs",
    tabFormas: "Formes",
    tabSombreros: "Chapeaux",
    modoRelleno: "Remplissage",
    modoContorno: "Contour",
    comprar: "Acheter",
    equipar: "Équiper",
    equipado: "Équipé",
    sinCreditos: "Crédits insuffisants",
    formaCirculo: "Cercle",
    formaCuadrado: "Carré",
    formaHexagono: "Hexagone",
    formaDonut: "Donut",
    formaCorazon: "Cœur",
    sombreroNinguno: "Sans chapeau",
    sombreroSanta: "Père Noël",
    leaderboard: "Classement",
    salir: "Quitter",
    leaderboardTitulo: "CLASSEMENT",
    volver: "Retour",
    sinPuntuaciones: "Aucun score enregistré pour le moment",
    anonimo: "Anonyme",
    gpsActiva: "Active",
    gpsPasiva: "Passive",
    gpsIra: "Rage",
    gpsCaza: "Chasse",
    gpsProxima: "Prochaine dans",
    gpsBuscando: "Recherche...",
    cofreHud: "Coffre (5s)",
    cofreAbrirHint: "Immobile + [R] (5s)",
    cofreBotinDocs: "+3 Documents (+30 pts)",
    cofreBotinArmas: "+2 Pistolets (+20 balles)",
    cofreBotinGps: "GPS obtenu !"
  },
  pt: {
    tituloPagina: "Explorador 2D",
    btnIdioma: "Idioma: Português",
    hudMover: "Mover",
    keyRaton: "Rato",
    hudApuntar: "Mirar",
    hudPausa: "Pausa",
    hudLinterna: "Lanterna:",
    linternaApagada: "DESLIGADA",
    linternaEncendida: "LIGADA",
    keyClic: "Clique",
    hudPistola: "Pistola:",
    hudBalas: "balas",
    hudRalentizado: "LENTO!",
    hudPuntuacion: "Pontuação:",
    hudRecord: "Recorde:",
    hudCreditos: "Créditos:",
    gpsTitulo: "RADAR GPS",
    muerteTitulo: "VOCÊ MORREU",
    puntuacionFinal: "Pontuação final:",
    placeholderNombre: "Digite seu nome...",
    guardar: "Salvar no Ranking",
    guardadoMsg: "Pontuação salva!",
    verLeaderboard: "Ver Ranking",
    volverJugar: "Jogar novamente",
    pausaTitulo: "PAUSA",
    continuar: "Continuar",
    reiniciarPartida: "Reiniciar partida",
    sonidoAmbiente: "Ambiente",
    sonidoPagina: "Som da página",
    libroEntidades: "Livro de Entidades",
    libroPorRevelar: "({n} por revelar)",
    libroTitulo: "Livro de Entidades",
    libroCerrar: "Fechar",
    libroPaginaAnterior: "Página anterior",
    libroPaginaSiguiente: "Próxima página",
    libroParrafoCensurado: "Parágrafo censurado",
    libroIndicadorPagina: "{actual} / {total} — {entidad}",
    mercado: "Mercado",
    mercadoTitulo: "MERCADO",
    tabColores: "Cores",
    tabFormas: "Formas",
    tabSombreros: "Chapéus",
    modoRelleno: "Preencher",
    modoContorno: "Contorno",
    comprar: "Comprar",
    equipar: "Equipar",
    equipado: "Equipado",
    sinCreditos: "Créditos insuficientes",
    formaCirculo: "Círculo",
    formaCuadrado: "Quadrado",
    formaHexagono: "Hexágono",
    formaDonut: "Rosca",
    formaCorazon: "Coração",
    sombreroNinguno: "Sem chapéu",
    sombreroSanta: "Papai Noel",
    leaderboard: "Ranking",
    salir: "Sair",
    leaderboardTitulo: "RANKING",
    volver: "Voltar",
    sinPuntuaciones: "Nenhuma pontuação salva ainda",
    anonimo: "Anônimo",
    gpsActiva: "Ativa",
    gpsPasiva: "Passiva",
    gpsIra: "Fúria",
    gpsCaza: "Caça",
    gpsProxima: "Próxima em",
    gpsBuscando: "Procurando...",
    cofreHud: "Baú (5s)",
    cofreAbrirHint: "Parado + [R] (5s)",
    cofreBotinDocs: "+3 Documentos (+30 pts)",
    cofreBotinArmas: "+2 Pistolas (+20 balas)",
    cofreBotinGps: "GPS obtido!"
  },
  pl: {
    tituloPagina: "Odkrywca 2D",
    btnIdioma: "Język: Polski",
    hudMover: "Ruch",
    keyRaton: "Mysz",
    hudApuntar: "Celuj",
    hudPausa: "Pauza",
    hudLinterna: "Latarka:",
    linternaApagada: "WYŁ.",
    linternaEncendida: "WŁ.",
    keyClic: "Klik",
    hudPistola: "Pistolet:",
    hudBalas: "naboi",
    hudRalentizado: "SPOWOLNIENIE!",
    hudPuntuacion: "Wynik:",
    hudRecord: "Rekord:",
    hudCreditos: "Kredyty:",
    gpsTitulo: "RADAR GPS",
    muerteTitulo: "NIE ŻYJESZ",
    puntuacionFinal: "Końcowy wynik:",
    placeholderNombre: "Wpisz swoje imię...",
    guardar: "Zapisz wynik",
    guardadoMsg: "Wynik zapisany!",
    verLeaderboard: "Tabela wyników",
    volverJugar: "Zagraj ponownie",
    pausaTitulo: "PAUZA",
    continuar: "Kontynuuj",
    reiniciarPartida: "Restartuj grę",
    sonidoAmbiente: "Otoczenie",
    sonidoPagina: "Dźwięk strony",
    libroEntidades: "Księga bytów",
    libroPorRevelar: "({n} do odkrycia)",
    libroTitulo: "Księga bytów",
    libroCerrar: "Zamknij",
    libroPaginaAnterior: "Poprzednia strona",
    libroPaginaSiguiente: "Następna strona",
    libroParrafoCensurado: "Akapit ocenzurowany",
    libroIndicadorPagina: "{actual} / {total} — {entidad}",
    mercado: "Sklep",
    mercadoTitulo: "SKLEP",
    tabColores: "Kolory",
    tabFormas: "Kształty",
    tabSombreros: "Czapki",
    modoRelleno: "Wypełnienie",
    modoContorno: "Kontur",
    comprar: "Kup",
    equipar: "Załóż",
    equipado: "Założone",
    sinCreditos: "Za mało kredytów",
    formaCirculo: "Koło",
    formaCuadrado: "Kwadrat",
    formaHexagono: "Sześciokąt",
    formaDonut: "Donut",
    formaCorazon: "Serce",
    sombreroNinguno: "Brak czapki",
    sombreroSanta: "Święty Mikołaj",
    leaderboard: "Tabela wyników",
    salir: "Wyjdź",
    leaderboardTitulo: "TABELA WYNIKÓW",
    volver: "Wróć",
    sinPuntuaciones: "Brak zapisanych wyników",
    anonimo: "Anonim",
    gpsActiva: "Aktywna",
    gpsPasiva: "Pasywna",
    gpsIra: "Furia",
    gpsCaza: "Polowanie",
    gpsProxima: "Następna za",
    gpsBuscando: "Szukanie...",
    cofreHud: "Skrzynia (5s)",
    cofreAbrirHint: "Stój w miejscu + [R] (5s)",
    cofreBotinDocs: "+3 Dokumenty (+30 pkt)",
    cofreBotinArmas: "+2 Pistolety (+20 naboi)",
    cofreBotinGps: "Zdobyto GPS!"
  },
  ru: {
    tituloPagina: "2D Исследователь",
    btnIdioma: "Язык: Русский",
    hudMover: "Движение",
    keyRaton: "Мышь",
    hudApuntar: "Прицел",
    hudPausa: "Пауза",
    hudLinterna: "Фонарик:",
    linternaApagada: "ВЫКЛ",
    linternaEncendida: "ВКЛ",
    keyClic: "Клик",
    hudPistola: "Пистолет:",
    hudBalas: "патр.",
    hudRalentizado: "ЗАМЕДЛЕНИЕ!",
    hudPuntuacion: "Счёт:",
    hudRecord: "Рекорд:",
    hudCreditos: "Кредиты:",
    gpsTitulo: "GPS РАДАР",
    muerteTitulo: "ВЫ ПОГИБЛИ",
    puntuacionFinal: "Итоговый счёт:",
    placeholderNombre: "Введите ваше имя...",
    guardar: "Сохранить рекорд",
    guardadoMsg: "Счёт сохранён!",
    verLeaderboard: "Таблица лидеров",
    volverJugar: "Играть снова",
    pausaTitulo: "ПАУЗА",
    continuar: "Продолжить",
    reiniciarPartida: "Перезапустить игру",
    sonidoAmbiente: "Атмосфера",
    sonidoPagina: "Звук страницы",
    libroEntidades: "Книга сущностей",
    libroPorRevelar: "(осталось: {n})",
    libroTitulo: "Книга сущностей",
    libroCerrar: "Закрыть",
    libroPaginaAnterior: "Предыдущая страница",
    libroPaginaSiguiente: "Следующая страница",
    libroParrafoCensurado: "Скрытый абзац",
    libroIndicadorPagina: "{actual} / {total} — {entidad}",
    mercado: "Магазин",
    mercadoTitulo: "МАГАЗИН",
    tabColores: "Цвета",
    tabFormas: "Формы",
    tabSombreros: "Шляпы",
    modoRelleno: "Заливка",
    modoContorno: "Контур",
    comprar: "Купить",
    equipar: "Надеть",
    equipado: "Надето",
    sinCreditos: "Недостаточно кредитов",
    formaCirculo: "Круг",
    formaCuadrado: "Квадрат",
    formaHexagono: "Шестиугольник",
    formaDonut: "Пончик",
    formaCorazon: "Сердце",
    sombreroNinguno: "Без шляпы",
    sombreroSanta: "Санта-Клаус",
    leaderboard: "Таблица лидеров",
    salir: "Выйти",
    leaderboardTitulo: "ТАБЛИЦА ЛИДЕРОВ",
    volver: "Назад",
    sinPuntuaciones: "Пока нет сохранённых рекордов",
    anonimo: "Аноним",
    gpsActiva: "Активна",
    gpsPasiva: "Пассивна",
    gpsIra: "Ярость",
    gpsCaza: "Охота",
    gpsProxima: "След. через",
    gpsBuscando: "Поиск...",
    cofreHud: "Сундук (5с)",
    cofreAbrirHint: "Стой на месте + [R] (5с)",
    cofreBotinDocs: "+3 Документа (+30 очк.)",
    cofreBotinArmas: "+2 Пистолета (+20 патр.)",
    cofreBotinGps: "Получен GPS!"
  },
  zh: {
    tituloPagina: "2D 探索者",
    btnIdioma: "语言：中文",
    hudMover: "移动",
    keyRaton: "鼠标",
    hudApuntar: "瞄准",
    hudPausa: "暂停",
    hudLinterna: "手电筒：",
    linternaApagada: "关闭",
    linternaEncendida: "开启",
    keyClic: "点击",
    hudPistola: "手枪：",
    hudBalas: "发子弹",
    hudRalentizado: "减速中！",
    hudPuntuacion: "得分：",
    hudRecord: "最高分：",
    hudCreditos: "积分：",
    gpsTitulo: "GPS 雷达",
    muerteTitulo: "你已死亡",
    puntuacionFinal: "最终得分：",
    placeholderNombre: "输入你的名字...",
    guardar: "保存到排行榜",
    guardadoMsg: "得分已保存！",
    verLeaderboard: "查看排行榜",
    volverJugar: "再玩一次",
    pausaTitulo: "暂停",
    continuar: "继续",
    reiniciarPartida: "重新开始",
    sonidoAmbiente: "环境音",
    sonidoPagina: "翻页音效",
    libroEntidades: "实体图鉴书",
    libroPorRevelar: "（待解锁：{n}）",
    libroTitulo: "实体图鉴书",
    libroCerrar: "关闭",
    libroPaginaAnterior: "上一页",
    libroPaginaSiguiente: "下一页",
    libroParrafoCensurado: "已涂黑段落",
    libroIndicadorPagina: "{actual} / {total} — {entidad}",
    mercado: "商店",
    mercadoTitulo: "商店",
    tabColores: "颜色",
    tabFormas: "形状",
    tabSombreros: "帽子",
    modoRelleno: "填充",
    modoContorno: "描边",
    comprar: "购买",
    equipar: "装备",
    equipado: "已装备",
    sinCreditos: "积分不足",
    formaCirculo: "圆形",
    formaCuadrado: "正方形",
    formaHexagono: "六边形",
    formaDonut: "圆环",
    formaCorazon: "爱心",
    sombreroNinguno: "无帽子",
    sombreroSanta: "圣诞老人",
    leaderboard: "排行榜",
    salir: "退出",
    leaderboardTitulo: "排行榜",
    volver: "返回",
    sinPuntuaciones: "暂无保存的得分",
    anonimo: "匿名",
    gpsActiva: "活跃",
    gpsPasiva: "游荡",
    gpsIra: "暴怒",
    gpsCaza: "狩猎",
    gpsProxima: "下一个：",
    gpsBuscando: "搜索中...",
    cofreHud: "宝箱 (5秒)",
    cofreAbrirHint: "站定 + [R] (5秒)",
    cofreBotinDocs: "+3 文件 (+30分)",
    cofreBotinArmas: "+2 手枪 (+20发子弹)",
    cofreBotinGps: "获得 GPS！"
  }
};

const VALORES_APAGADA = new Set(Object.values(TEXTOS).map(l => l.linternaApagada));
const VALORES_ENCENDIDA = new Set(Object.values(TEXTOS).map(l => l.linternaEncendida));

function t(clave) {
  return (TEXTOS[idiomaActual] && TEXTOS[idiomaActual][clave]) || TEXTOS.es[clave] || clave;
}

function formatearBotonLibro(cantidadPorRevelar) {
  const base = t("libroEntidades");
  if (typeof cantidadPorRevelar === "number") {
    const sufijo = t("libroPorRevelar").replace("{n}", String(cantidadPorRevelar));
    return `${base} ${sufijo}`.trim();
  }
  return base;
}

function refrescarBotonLibroDOM() {
  document.querySelectorAll("button, [role='button']").forEach(el => {
    const txt = (el.textContent || "").trim();
    const coincide =
      txt.includes("libroEntidades") ||
      /por revelar|to reveal|à révéler|do odkrycia|осталось:|待解锁/i.test(txt);
    if (!coincide) return;
    const matchNum = txt.match(/(\d+)/);
    const num = matchNum ? Number(matchNum[1]) : undefined;
    el.textContent = formatearBotonLibro(num);
  });
}

function refrescarLibroIdioma() {
  if (typeof window === "undefined") return;
  window.idiomaActual = idiomaActual;
  refrescarBotonLibroDOM();
  if (!window.libroSCP) return;
  const libro = window.libroSCP;
  if (typeof libro.renderizar === "function") {
    libro.renderizar();
  }
  const encuadernado = libro._overlay?.querySelector(".libro-scp-encuadernado");
  if (encuadernado) encuadernado.setAttribute("aria-label", t("libroTitulo"));
  const btnCerrar = libro._overlay?.querySelector("#libro-scp-btn-cerrar");
  if (btnCerrar) btnCerrar.setAttribute("aria-label", t("libroCerrar"));
  const btnIzq = libro._overlay?.querySelector("#libro-scp-btn-izq");
  if (btnIzq) btnIzq.setAttribute("aria-label", t("libroPaginaAnterior"));
  const btnDer = libro._overlay?.querySelector("#libro-scp-btn-der");
  if (btnDer) btnDer.setAttribute("aria-label", t("libroPaginaSiguiente"));
}

function aplicarIdiomaDOM() {
  if (typeof montarControlesMenuExtra === "function") montarControlesMenuExtra();
  if (typeof montarModalMercado === "function") montarModalMercado();
  document.documentElement.lang = idiomaActual;
  document.title = t("tituloPagina");

  const btnLang = document.getElementById("btn-lang");
  if (btnLang) btnLang.textContent = t("btnIdioma");

  const btnReiniciar = document.getElementById("btn-reiniciar-partida");
  if (btnReiniciar) btnReiniciar.textContent = t("reiniciarPartida");

  const btnMercado = document.getElementById("btn-abrir-mercado");
  if (btnMercado) btnMercado.textContent = t("mercado");

  if (typeof refrescarEtiquetaVolumenAmbiente === "function") {
    refrescarEtiquetaVolumenAmbiente();
  }
  if (typeof refrescarCreditosHUD === "function") {
    refrescarCreditosHUD();
  }
  if (typeof renderizarMercado === "function") {
    const mModal = document.getElementById("market-modal");
    if (mModal && mModal.style.display === "flex") renderizarMercado();
  }

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const clave = el.getAttribute("data-i18n");
    if (el.tagName === "INPUT") {
      el.placeholder = t(clave);
    } else {
      el.textContent = t(clave);
    }
  });

  const stEl = document.getElementById("st");
  if (stEl) {
    const estaEncendida = VALORES_ENCENDIDA.has(stEl.textContent);
    stEl.textContent = estaEncendida ? t("linternaEncendida") : t("linternaApagada");
  }

  const lbModal = document.getElementById("lb-modal");
  if (lbModal && lbModal.style.display === "flex" && typeof abrirLeaderboard === "function") {
    abrirLeaderboard(origenLeaderboard);
  }

  refrescarLibroIdioma();
}

function cambiarIdioma() {
  const idx = IDIOMAS.indexOf(idiomaActual);
  idiomaActual = IDIOMAS[(idx + 1) % IDIOMAS.length];
  if (typeof window !== "undefined") window.idiomaActual = idiomaActual;
  localStorage.setItem(LANG_KEY, idiomaActual);
  aplicarIdiomaDOM();
}

(function iniciarTraductoresDinamicos() {
  const stEl = document.getElementById("st");
  if (stEl) {
    const obsSt = new MutationObserver(() => {
      if (idiomaActual === "es") return;
      if (stEl.textContent === "APAGADA" || VALORES_APAGADA.has(stEl.textContent)) {
        if (stEl.textContent !== t("linternaApagada")) stEl.textContent = t("linternaApagada");
      } else if (stEl.textContent === "ENCENDIDA" || VALORES_ENCENDIDA.has(stEl.textContent)) {
        if (stEl.textContent !== t("linternaEncendida")) stEl.textContent = t("linternaEncendida");
      }
    });
    obsSt.observe(stEl, { childList: true, characterData: true, subtree: true });
  }

  const gpsList = document.getElementById("gps-list");
  if (gpsList) {
    const obsGps = new MutationObserver(() => {
      if (idiomaActual === "es") return;
      gpsList.querySelectorAll("span:last-child").forEach(sp => {
        const txt = sp.textContent;
        const nuevo = txt
          .replace("Activa", t("gpsActiva"))
          .replace("Pasiva", t("gpsPasiva"))
          .replace("Ira", t("gpsIra"))
          .replace("Caza", t("gpsCaza"))
          .replace("Próxima en", t("gpsProxima"))
          .replace("Buscando...", t("gpsBuscando"));
        if (nuevo !== txt) sp.textContent = nuevo;
      });
    });
    obsGps.observe(gpsList, { childList: true });
  }
})();