/**
 * Libro.js
 * Archivo de ficción / libro de entidades de ciencia ficción con marco blanco de cámara,
 * sonido al pasar página y traducción dinámica en es, en, fr, pt, pl, ru y zh.
 * Orden de revelación de párrafos: 3 -> 1 -> 2 -> 4.
 */

const ORDEN_REVELACION_LIBRO = [3, 1, 2, 4];
const STORAGE_KEY_LIBRO = "scp_libro_progreso_v1";

const TEXTOS_RESPALDO_LIBRO = {
  libroTitulo: "Libro de Entidades",
  libroCerrar: "Cerrar",
  libroPaginaAnterior: "Página anterior",
  libroPaginaSiguiente: "Página siguiente",
  libroParrafoCensurado: "Párrafo censurado",
  libroIndicadorPagina: "{actual} / {total} — {entidad}"
};

function _idiomaActualLibro() {
  if (typeof window !== "undefined" && typeof window.idiomaActual === "string") {
    return window.idiomaActual;
  }
  try {
    return localStorage.getItem("explorador2d_lang_v1") || "es";
  } catch (_) {
    return "es";
  }
}

function _tLibro(clave) {
  if (typeof window !== "undefined" && typeof window.t === "function") {
    const val = window.t(clave);
    if (val && val !== clave) return val;
  }
  return TEXTOS_RESPALDO_LIBRO[clave] || clave;
}

const ENTIDADES_LIBRO = [
  {
    id: "scp-106",
    nombre: "SCP-106",
    clase: "Keter",
    imagen: "IMG_0726.png",
    escalaImagen: 1.08,
    colorAcento: "#3b2f2f",
    parrafos: {
      1: "SCP-106 es una entidad humanoide antigua que se asemeja a un cadáver humano. Es completamente oscura y está compuesta principalmente por una sustancia negra capaz de corroer cualquier pared que toque. Puede atravesar cualquier material excepto el granito, motivo por el cual su celda está construida únicamente con ese material.",
      2: "SCP-106 susurra palabras, aunque cuesta distinguir lo que dice porque su voz es muy grave. Se han descifrado algunas palabras como \"Pavor\", \"Abandono\", \"Patético\" y \"Sin esperanza\". También se ha observado que disfruta torturando a seres vivos, lo que se nota en una risa profunda y antigua casi audible cuando alguien sufre cerca.",
      3: "SCP-106 puede atravesar cualquier muro y, por donde pasa, deja un rastro de esa sustancia corrosiva. Aunque es muy lento, resulta de los más peligrosos por su persecución persistente, imparable e incansable. Además, es invulnerable a cualquier tipo de daño, lo que demuestra su gran poder.",
      4: "Cuando el sitio colapsó, SCP-106 comenzó a llevar personas a su \"dimensión de bolsillo\" para torturarlas por diversión. Esto provocó la desaparición de muchos miembros del personal, dejando solo restos como dedos, globos oculares u órganos como corazones y pulmones por las instalaciones. Un miembro del personal declaró: \"Aunque no esté aquí, todavía se escuchan los gritos agudos de los hombres torturados dentro de la oscuridad de este monstruo\"."
    },
    traducciones: {
      en: {
        1: "SCP-106 is an old humanoid entity resembling a human corpse. It is completely dark and mainly composed of a black substance that can corrode any wall it touches. It is capable of moving through any material except granite, which is why its cell is composed solely of that material.",
        2: "SCP-106 whispers words, although it is hard to tell what it says since its voice is very deep. A few words have been deciphered, such as \"Dread,\" \"Abandonment,\" \"Pathetic,\" and \"Hopeless.\" It has also been observed to enjoy the torture of living things, shown by its almost audible, deep, old laugh whenever somebody is suffering next to it.",
        3: "SCP-106 can move through any wall, and everywhere it goes it leaves a path of this corrosive substance behind. While it is a very slow SCP, it is one of the most dangerous because of its persistent, unstoppable, relentless chasing. It is also invulnerable to any sort of damage, showing how powerful it is.",
        4: "When the site went down, SCP-106 started taking people to its \"pocket dimension,\" where it would torture them for the fun of it. This caused many bodies of personnel to go missing, only leaving a few leftovers such as fingers, eyeballs, and/or organs like hearts and lungs around the facility. One personnel member stated: \"Even if it's not here, you can still hear the screeching screams of the tortured men inside the darkness of this monster.\""
      },
      fr: {
        1: "SCP-106 est une entité humanoïde ancienne ressemblant à un cadavre humain. Elle est entièrement sombre et composée principalement d'une substance noire capable de corroder tout mur qu'elle touche. Elle peut traverser n'importe quel matériau sauf le granit, raison pour laquelle sa cellule est uniquement constituée de ce matériau.",
        2: "SCP-106 chuchote des mots, bien qu'il soit difficile de distinguer ce qu'il dit car sa voix est très grave. Quelques mots ont été déchiffrés, comme \"Effroi\", \"Abandon\", \"Pathétique\" et \"Sans espoir\". Il semble aussi aimer torturer les êtres vivants, comme le montre un rire ancien et grave presque audible lorsqu'une personne souffre à proximité.",
        3: "SCP-106 peut traverser n'importe quel mur et laisse derrière lui une trace de cette substance corrosive. Bien qu'il soit très lent, il fait partie des plus dangereux en raison de sa poursuite persistante, implacable et incessante. Il est également invulnérable à tout type de dommage.",
        4: "Lorsque le site s'est effondré, SCP-106 a commencé à emmener des personnes dans sa \"dimension de poche\" pour les torturer par plaisir. Cela a provoqué la disparition de nombreux membres du personnel, ne laissant que des restes comme des doigts, des globes oculaires ou des organes. Un membre du personnel a déclaré : \"Même s'il n'est pas là, on entend encore les cris perçants des hommes torturés dans l'obscurité de ce monstre.\""
      },
      pt: {
        1: "SCP-106 é uma entidade humanoide antiga semelhante a um cadáver humano. É completamente escura e composta principalmente por uma substância preta capaz de corroer qualquer parede que toque. Pode atravessar qualquer material, exceto granito, motivo pelo qual sua cela é feita apenas desse material.",
        2: "SCP-106 sussurra palavras, embora seja difícil entender o que diz porque sua voz é muito grave. Algumas palavras foram decifradas, como \"Pavor\", \"Abandono\", \"Patético\" e \"Sem esperança\". Também foi observado que gosta de torturar seres vivos, com uma risada grave e antiga quase audível quando alguém sofre por perto.",
        3: "SCP-106 pode atravessar qualquer parede e deixa um rastro dessa substância corrosiva por onde passa. Embora seja muito lento, é um dos mais perigosos pela perseguição persistente e implacável, além de ser invulnerável a qualquer dano.",
        4: "Quando o local entrou em colapso, SCP-106 começou a levar pessoas para sua \"dimensão de bolso\" para torturá-las por diversão. Muitos funcionários desapareceram, deixando apenas restos como dedos, globos oculares ou órgãos pelas instalações."
      },
      pl: {
        1: "SCP-106 to stara humanoidalna istota przypominająca ludzkie zwłoki. Jest całkowicie ciemna i składa się głównie z czarnej substancji żrącej każdą ścianę, której dotknie. Potrafi przenikać przez każdy materiał poza granitem, dlatego jej cela jest wykonana wyłącznie z niego.",
        2: "SCP-106 szepcze słowa, choć trudno je zrozumieć ze względu na bardzo niski głos. Odszyfrowano niektóre słowa, takie jak „Groza”, „Porzucenie”, „Żałosny” czy „Beznadziejny”. Lubi też zadawać ból żywym istotom, co słychać w głębokim, starym śmiechu.",
        3: "SCP-106 przenika przez ściany i wszędzie zostawia ślad żrącej substancji. Choć jest bardzo wolny, należy do najgroźniejszych przez nieustępliwy pościg i odporność na wszelkie obrażenia.",
        4: "Gdy placówka upadła, SCP-106 zaczął zabierać ludzi do swojego „kieszonkowego wymiaru”, by ich torturować dla zabawy. Wielu pracowników zaginęło, a w placówce znajdowano jedynie pojedyncze szczątki."
      },
      ru: {
        1: "SCP-106 — древнее гуманоидное существо, похожее на человеческий труп. Оно полностью тёмное и состоит в основном из чёрного вещества, разъедающего любую стену. Способно проходить сквозь любые материалы, кроме гранита, поэтому камера сделана только из него.",
        2: "SCP-106 шепчет слова, но разобрать их трудно из-за очень низкого голоса. Расшифрованы слова «Ужас», «Забвение», «Жалкий» и «Безнадёжный». Существо явно получает удовольствие от мучений живых существ.",
        3: "SCP-106 проходит сквозь стены и оставляет след едкого вещества. Хоть он и очень медленный, он крайне опасен из-за неустанного преследования и неуязвимости к любым повреждениям.",
        4: "Когда комплекс рухнул, SCP-106 начал утаскивать людей в своё «карманное измерение» ради развлечения. Многие сотрудники пропали без вести, оставив после себя лишь фрагменты."
      },
      zh: {
        1: "SCP-106 是一种形似人类尸体的古老类人实体。它通体漆黑，主要由一种能腐蚀所触及墙壁的黑色物质构成。它可以穿过除花岗岩外的任何材料，因此其收容间完全由花岗岩建造。",
        2: "SCP-106 会低语，但由于声音极其低沉而难以辨认。目前已辨认出“恐惧”、“遗弃”、“可悲”和“绝望”等词。当附近有人受苦时，它还会发出古老低沉的笑声。",
        3: "SCP-106 可以穿墙而过，并在所经之处留下腐蚀性物质。虽然行动缓慢，但由于执着且无休止的追猎以及对任何伤害的免疫，它极其危险。",
        4: "设施失陷后，SCP-106 开始把人员带入它的“口袋维度”折磨取乐。许多人员失踪，设施内只留下手指、眼球或器官等残骸。"
      }
    }
  },
  {
    id: "scp-173",
    nombre: "SCP-173",
    clase: "Euclid",
    imagen: "IMG_0725.png",
    escalaImagen: 1.0,
    colorAcento: "#786c5a",
    parrafos: {
      1: "SCP-173 es una escultura humanoide alta compuesta de granito, tungsteno y acero. Tiene un rostro pintado que recuerda al de un niño. Se sabe que se mueve a velocidades extremas, alcanzando los 50 m/s en ciertos casos, aunque mantiene un ritmo constante de 5 m/s.",
      2: "Se sabe que SCP-173 está vivo a pesar de estar formado por materiales rocosos. Esto se aprecia porque excreta una sustancia similar a las heces humanas. También parece disfrutar retorciendo el cuello de las personas, algo que se manifiesta con un zumbido parecido al ronroneo de un gato.",
      3: "SCP-173 solo se mueve cuando no se le observa —lo que incluye parpadear o estar a oscuras—, por lo que es uno de los más peligrosos, ya que aprovecha las zonas oscuras para desplazarse rápido y rodear a sus víctimas por detrás. También muestra cierta inteligencia en su forma de avanzar por rutas alternativas para sorprender a su presa.",
      4: "El día en que el sitio colapsó, SCP-173 se desató y empezó a retorcer el cuello a la mayor cantidad de personal posible, aprovechando la oscuridad de las instalaciones para acercarse sin ser visto. También es evidente que ha escapado, no solo por los cadáveres hallados en el sitio, sino por el olor a heces y las manchas marrones en el suelo."
    },
    traducciones: {
      en: {
        1: "SCP-173 is a tall humanoid sculpture composed of granite, tungsten, and steel. It has a painted face resembling a child's face. It is known to move at extreme speeds, reaching 50 m/s in certain cases, but maintains a steady 5 m/s.",
        2: "SCP-173 is known to be alive even though it is composed of rocky materials. This is visible due to the fact that it excretes a substance similar to human feces. It also seems to enjoy the feeling of twisting people's necks, shown by a rumbling similar to a cat's purr.",
        3: "SCP-173 only moves when not looked at—this also includes blinking or being in the dark—which is why it is one of the most dangerous SCPs, as it will use this to move fast around dark areas to flank victims from behind. It also shows a sort of intelligence based on its way of movement when approaching its prey from another path to surprise them.",
        4: "The day the site went down, SCP-173 went on a rampage and started twisting as many personnel's necks as possible, using the darkness of the facility to its advantage to approach its prey with ease. It is also apparent that it has escaped, not only because of the corpses found around the site, but also because of the smell of feces and brown stains found around the site's floor."
      },
      fr: {
        1: "SCP-173 est une grande sculpture humanoïde composée de granit, de tungstène et d'acier. Son visage peint rappelle celui d'un enfant. Elle peut se déplacer à des vitesses extrêmes, atteignant 50 m/s dans certains cas, tout en gardant un rythme régulier de 5 m/s.",
        2: "SCP-173 est vivant malgré sa composition minérale. Cela se voit car il excrète une substance semblable à des excréments humains. Il semble aussi apprécier de briser la nuque des personnes, accompagné d'un grondement proche d'un ronronnement de chat.",
        3: "SCP-173 ne bouge que lorsqu'il n'est pas observé — y compris en clignant des yeux ou dans le noir —, ce qui le rend très dangereux dans les zones sombres pour contourner ses victimes par derrière.",
        4: "Le jour de la chute du site, SCP-173 s'est déchaîné et a brisé la nuque d'un maximum de membres du personnel en profitant de l'obscurité pour approcher sans être vu."
      },
      pt: {
        1: "SCP-173 é uma escultura humanoide alta feita de granito, tungstênio e aço, com um rosto pintado semelhante ao de uma criança. Pode atingir velocidades extremas de até 50 m/s em certos casos, mantendo um ritmo constante de 5 m/s.",
        2: "Apesar de ser composto por materiais rochosos, SCP-173 é vivo, excretando uma substância semelhante a fezes humanas e demonstrando prazer ao quebrar pescoços com um som parecido com um ronronar.",
        3: "SCP-173 só se move quando não está sendo observado — o que inclui piscar ou estar no escuro —, usando áreas escuras para flanquear vítimas por trás.",
        4: "No dia em que o local entrou em colapso, SCP-173 saiu no escuro atacando funcionários e deixando rastros pelo chão das instalações."
      },
      pl: {
        1: "SCP-173 to wysoka humanoidalna rzeźba z granitu, wolframu i stali z pomalowaną twarzą przypominającą dziecięcą. Potrafi osiągać ogromne prędkości do 50 m/s, utrzymując zwykle stałe 5 m/s.",
        2: "Choć jest z kamienia i metalu, SCP-173 żyje — wydziela substancję przypominającą ludzkie odchody i wydaje dźwięk przypominający kocie mruczenie.",
        3: "SCP-173 porusza się tylko wtedy, gdy nikt na niego nie patrzy — w tym podczas mrugania lub w ciemności — zachodząc ofiary od tyłu.",
        4: "Gdy placówka upadła, SCP-173 wykorzystał ciemność i brak nadzoru, by atakować personel w całym obiekcie."
      },
      ru: {
        1: "SCP-173 — высокая гуманоидная статуя из гранита, вольфрама и стали с нарисованным лицом, похожим на детское. Может двигаться со скоростью до 50 м/с, обычно держа около 5 м/с.",
        2: "Несмотря на каменную природу, SCP-173 жив: выделяет вещество, похожее на экскременты, и издаёт звук, напоминающий кошачье урчание.",
        3: "SCP-173 двигается только тогда, когда на него не смотрят — включая моргание и темноту — заходя жертвам за спину.",
        4: "В день падения комплекса SCP-173 воспользовался темнотой и атаковал множество сотрудников по всему объекту."
      },
      zh: {
        1: "SCP-173 是一座由花岗岩、钨和钢制成的类人雕塑，脸上画着类似儿童的面孔。它在某些情况下速度可达 50 米/秒，通常保持 5 米/秒的稳定速度。",
        2: "尽管由岩石和金属构成，SCP-173 却是活物，会排出类似人类粪便的物质，并在扭断颈部时发出类似猫呼噜的声音。",
        3: "SCP-173 只在视线未注视时移动——包括眨眼或处于黑暗中——常借黑暗绕到目标身后突袭。",
        4: "设施失陷当天，SCP-173 趁着黑暗大肆行动，在设施内袭击了大量人员。"
      }
    }
  },
  {
    id: "scp-096",
    nombre: "SCP-096",
    clase: "Euclid",
    imagen: "IMG_0727.png",
    escalaImagen: 1.06,
    colorAcento: "#9ca3af",
    parrafos: {
      1: "SCP-096 es una criatura humanoide alta de aspecto frágil y casi moribundo, con brazos largos y garras largas. Es completamente blanca y parece no tener vello ni órganos reproductores. Aunque gran parte de su apariencia se conoce, su rostro sigue siendo un misterio, ya que quien lo ve termina gravemente mutilado por sus propias manos (o por SCP-096).",
      2: "SCP-096 permanece en un llanto constante; su llanto puede oírse a kilómetros de distancia y suena como el de un ser humano común. Nadie sabe por qué llora; algunos afirman que se debe a la culpa por matar a sus víctimas a sangre fría.",
      3: "SCP-096 ataca a cualquiera después de que mire su rostro. Entra en un estado de furia tal que atraviesa cualquier pared y alcanza velocidades máximas de hasta 100 km/h. Luego procede a mutilar y desmembrar a la víctima hasta no dejar nada, y después vuelve a su estado de llanto. Esto incluye linternas, y dispararle provoca la misma reacción de ira que mirar su rostro.",
      4: "Cuando el sitio colapsó, los últimos supervivientes murieron a manos de SCP-096. Al confundirlo con un ser humano normal por su llanto, muchos le apuntaron con una linterna y miraron su rostro, enfureciéndolo y desatando su estado de rabia. Ahora camina por las instalaciones cubriéndose la cara con las manos, y su presencia —junto con la de la escultura— no facilita las cosas."
    },
    traducciones: {
      en: {
        1: "SCP-096 is a tall humanoid creature with a fragile, almost moribund appearance, with long arms and long claws. It is completely white and seems to have no hair or reproductive organs. While most of its appearance is known, the only thing still a mystery is its own face, as anyone who has seen it ends up completely mutilated by their own hands (or by SCP-096).",
        2: "SCP-096 is in a constant state of weeping; its crying can be heard for miles and sounds like the weeping of a normal human being. Nobody knows why it is crying—some people claim it is because it feels guilty for killing its victims in cold blood.",
        3: "SCP-096 will attack anyone after they look at its face. It will get into such a state of anger that it will break through any wall and reach top speeds of up to 100 km/h. It will then proceed to mutilate and dismember the victim into a pile of flesh and bone until there's nothing left, and afterward it will return to its weeping state. This also includes flashlights, and shooting it causes the same reaction of anger as looking at its face.",
        4: "When the site went down, the last surviving members died at the hands of SCP-096. Mistaking it for a normal human being because of its weeping, many of them pointed a flashlight at it and looked at its face, angering it and triggering its state of rage. Now it is walking around the site with its hands covering its face, and its presence—along with the statue—doesn't make things any easier."
      },
      fr: {
        1: "SCP-096 est une grande créature humanoïde à l'apparence fragile et presque moribonde, dotée de longs bras et de longues griffes. Elle est entièrement blanche et semble dépourvue de poils. Son visage reste un mystère, car quiconque le regarde subit sa furie.",
        2: "SCP-096 pleure en permanence ; ses sanglots s'entendent à des kilomètres et ressemblent à ceux d'un être humain ordinaire.",
        3: "SCP-096 attaque quiconque regarde son visage. Il entre dans une rage telle qu'il traverse les murs et atteint jusqu'à 100 km/h avant de revenir à ses pleurs.",
        4: "Lors de la chute du site, les derniers survivants ont péri après l'avoir éclairé et regardé son visage. Il erre désormais dans les couloirs en se couvrant le visage."
      },
      pt: {
        1: "SCP-096 é uma criatura humanoide alta, de aparência frágil, braços longos e garras compridas, completamente branca e sem pelos. Seu rosto é um mistério letal para quem o vê.",
        2: "SCP-096 chora constantemente, com um choro que pode ser ouvido à distância e soa como o de uma pessoa comum.",
        3: "SCP-096 ataca quem olha para o seu rosto, entrando em fúria, atravessando paredes e atingindo até 100 km/h antes de voltar a chorar.",
        4: "Quando o local entrou em colapso, sobreviventes que apontaram lanternas e olharam seu rosto desencadearam sua fúria nas instalações."
      },
      pl: {
        1: "SCP-096 to wysoka, wychudzona istota humanoidalna o długich rękach i pazurach, całkowicie biała i pozbawiona owłosienia. Spojrzenie na jej twarz wywołuje natychmiastowy atak.",
        2: "SCP-096 nieustannie płacze, a jego szloch słychać z daleka i brzmi jak ludzki płacz.",
        3: "SCP-096 atakuje każdego, kto zobaczy jego twarz, przebijając ściany i osiągając do 100 km/h, po czym wraca do płaczu.",
        4: "Podczas upadku placówki ocalali, którzy skierowali na niego latarki i spojrzeli w twarz, wywołali jego furię."
      },
      ru: {
        1: "SCP-096 — высокое худое гуманоидное существо с длинными руками и когтями, полностью белое и без волос. Взгляд на его лицо вызывает мгновенную атаку.",
        2: "SCP-096 постоянно плачет; его рыдания слышны издалека и похожи на человеческий плач.",
        3: "SCP-096 нападает на любого, кто увидит его лицо, проламывая стены и разгоняясь до 100 км/ч, после чего снова начинает плакать.",
        4: "При падении комплекса выжившие, посветившие фонариком и увидевшие его лицо, спровоцировали его ярость."
      },
      zh: {
        1: "SCP-096 是一种高大瘦削的类人生物，四肢修长、利爪锋利，通体雪白且无毛发。看到它的面容会触发致命袭击。",
        2: "SCP-096 持续哭泣，哭声宛如普通人类，隔着很远也能听见。",
        3: "任何人看到它的脸都会招致攻击，它会进入狂暴状态撞穿墙壁，最高时速可达 100 公里，随后恢复哭泣。",
        4: "设施失陷时，部分幸存者用手电照射并直视其面部而引发狂暴，如今它仍在设施内双手掩面游荡。"
      }
    }
  },
  {
    id: "scp-049",
    nombre: "SCP-049",
    clase: "Euclid",
    imagen: "IMG_0730.png",
    escalaImagen: 1.0,
    colorAcento: "#4b5563",
    parrafos: {
      1: "SCP-049 es un humanoide con apariencia de médico de la peste, vestido con túnicas negras y una máscara blanca de cuervo. También lleva guantes negros y siempre carga una pequeña mochila con instrumentos quirúrgicos. La mayor parte del tiempo es pasivo y puede mantener una conversación normal, actuando siempre como un doctor e intentando revisar a sus \"pacientes\". Sin embargo, menciona algo llamado la \"pestilencia\". Qué es exactamente aún no se ha descubierto, pero si la detecta en alguien, conviene huir y evitarlo a toda costa.",
      2: "SCP-049 aplica sus técnicas quirúrgicas a cualquier ser vivo, incluidos mamíferos como ciervos, vacas, perros, conejos y, en ocasiones, humanos. Aunque la mayoría de las veces no parece hacer gran cosa, se ha demostrado que puede devolverlos a la vida como versiones zombificadas de lo que fueron, algo confirmado por su tendencia a morder y devorar a otros de su misma especie.",
      3: "El tacto de SCP-049 es mortal y mata al instante a quien toca, tras lo cual reanima a sus víctimas como zombis hasta formar un ejército. Además, se vuelve más motivado cuantos más \"pacientes curados\" reúne; estos zombis se denominan SCP-049-B.",
      4: "En cuanto el sitio colapsó, SCP-049 salió de su celda y empezó a reanimar cadáveres. Algunos fueron fáciles de devolver a la vida, mientras que los mutilados por SCP-096 no sirvieron porque estaban casi hechos pedazos. Ahora deambula por las instalaciones buscando más cadáveres para \"curar\" y salvar de la pestilencia antes de que sea demasiado tarde."
    },
    traducciones: {
      en: {
        1: "SCP-049 is a humanoid appearing like a plague doctor, wearing black robes and a white crow mask. It also wears black gloves and always carries a small backpack with surgery tools. It is passive most of the time and can handle a normal conversation, always acting like a doctor and trying to do checkups with its \"patients.\" However, it mentions something called the \"pestilence.\" What this pestilence is has yet to be uncovered, but if it senses it on someone, you had better start running and avoid it at all costs.",
        2: "SCP-049 will perform its surgery techniques on any living thing, including mammals like deer, cows, dogs, rabbits, and sometimes humans. Although most of the time it doesn't seem to do much, it has been proven capable of bringing them back to life as zombified versions of what they once were, confirmed by their nature of biting and eating the flesh of others of the same species.",
        3: "SCP-049's touch is deadly and will instantly kill anyone touched by it, after which it will proceed to resuscitate its victims as zombies until it creates an army of them. It also becomes more motivated the more \"cured patients\" it gets; these zombies are referred to as SCP-049-B.",
        4: "As soon as the site went down, SCP-049 got out of its cell and started reviving the corpses of dead people. Some were easy to bring back from the dead, while the mutilated ones from SCP-096 weren't useful since they were mostly torn into pieces. Now it wanders around the facility in search of more corpses to \"cure\" and save from the pestilence before it's too late."
      },
      fr: {
        1: "SCP-049 est un humanoïde ressemblant à un médecin de peste, vêtu d'une robe noire et d'un masque blanc en forme de corbeau, avec des gants noirs et une sacoche d'instruments chirurgicaux. Il évoque souvent la \"pestilence\".",
        2: "SCP-049 pratique des interventions sur des êtres vivants et peut ramener des individus sous une forme zombifiée.",
        3: "Le contact de SCP-049 est mortel sur le coup et il peut réanimer ses victimes sous forme de créatures appelées SCP-049-B.",
        4: "Dès la chute du site, SCP-049 est sorti de sa cellule pour réanimer des corps dans les installations."
      },
      pt: {
        1: "SCP-049 é um humanoide semelhante a um médico da peste, usando vestes negras, máscara branca de bico, luvas pretas e uma mochila com instrumentos cirúrgicos, falando sobre a \"pestilência\".",
        2: "SCP-049 realiza procedimentos em seres vivos e pode trazê-los de volta em versões zumbificadas.",
        3: "O toque de SCP-049 é fatal de imediato e ele reanima vítimas como criaturas chamadas SCP-049-B.",
        4: "Assim que o local entrou em colapso, SCP-049 saiu de sua cela e passou a reanimar corpos pelas instalações."
      },
      pl: {
        1: "SCP-049 to humanoidalna postać przypominająca lekarza zarazy w czarnej szacie i białej masce, z czarnymi rękawicami i torbą z narzędziami chirurgicznymi, wspominająca o „zarazie”.",
        2: "SCP-049 przeprowadza zabiegi na żywych istotach i potrafi przywracać je w formie przypominającej zombie.",
        3: "Dotyk SCP-049 jest natychmiast śmiertelny, po czym ożywia ofiary jako istoty określane jako SCP-049-B.",
        4: "Po upadku placówki SCP-049 opuścił celę i zaczął ożywiać ciała w obiekcie."
      },
      ru: {
        1: "SCP-049 — гуманоид в одежде чумного доктора, белой маске, чёрных перчатках и с сумкой хирургических инструментов, говорящий о «поветрии».",
        2: "SCP-049 проводит операции над живыми существами и способен возвращать их в зомбифицированном виде.",
        3: "Прикосновение SCP-049 мгновенно смертельно, после чего он оживляет жертв в виде существ SCP-049-B.",
        4: "После падения комплекса SCP-049 вышел из камеры и начал оживлять тела в помещениях."
      },
      zh: {
        1: "SCP-049 是一种形似瘟疫医生的类人实体，身穿黑袍、戴着白色鸟嘴面具和黑手套，随身携带手术器械包，常提及所谓的“瘟疫”。",
        2: "SCP-049 会对活物进行手术操作，并能将其复活为丧尸化的形态。",
        3: "SCP-049 的触碰会立即致命，随后将受害者复活为被称为 SCP-049-B 的个体。",
        4: "设施失陷后，SCP-049 离开收容间，开始在设施内复活尸体。"
      }
    }
  },
  {
    id: "scp-457",
    nombre: "SCP-457",
    clase: "Euclid",
    imagen: "IMG_0729.png",
    escalaImagen: 1.08,
    colorAcento: "#dc2626",
    parrafos: {
      1: "SCP-457 es una entidad humanoide que se asemeja a un hombre en llamas. Esta criatura está formada puramente por fuego, y no está claro si ese fuego es consciente o no, ya que puede manipularlo y hace difícil detenerlo antes de que sea demasiado tarde.",
      2: "SCP-457 es una entidad especial que requiere un método de contención particular. Como es puro fuego, las balas no le hacen nada, y cualquier llama o combustible que consuma solo lo vuelve más fuerte y letal. Para frenarlo, se colocaron numerosos extintores por las instalaciones con el fin de apagarlo o debilitarlo lo antes posible y evitar que el sitio ardiera por completo.",
      3: "SCP-457 es muy rápido y puede colarse por cualquier rendija de todas las instalaciones sin problema. Quema todo a su paso, incluidos suelos y paredes, dejando solo un desastre incendiario irreparable si no se extingue a tiempo. Como siempre busca combustible, a menudo usa a seres vivos como fuente para alimentarse.",
      4: "Cuando el sitio colapsó, esta entidad era la única que emitía luz en las instalaciones y aprovechó eso haciendo creer al personal que era solo un fuego común antes de reducirlos a cenizas al revelar su forma humanoide e incendiar todo a su alrededor. Es muy peligrosa cuando se trata de sobrevivir a incendios."
    },
    traducciones: {
      en: {
        1: "SCP-457 is a humanoid entity resembling a burning man. This creature is made purely of fire, and it is unsure whether this fire is sentient or not, since it is capable of manipulating its fire and making it complicated to stop it before it's too late.",
        2: "SCP-457 is a special SCP that requires a special containment method. Since it is purely fire, bullets won't do anything, and any flame or fuel it consumes will only make it stronger and deadlier. To stop it, the SCP Foundation placed many fire extinguishers around the facility to put it out or weaken it as quickly as possible in order to prevent the facility from going up in flames.",
        3: "SCP-457 is very fast and can go through any gap in the entire facility without any problem. It burns through anything, including the floor and walls, leaving nothing but a burning mess that is irreparable unless put out in time. Since it is always in search of fuel, it often finds living things as a source of fuel for its own gain.",
        4: "When the site went down, this SCP was the only one emitting light in the facility, and it used this to its advantage by making personnel believe it was nothing more than a fire before burning them into ash as it revealed its humanoid form and burned everything around them. It is a very dangerous SCP when it comes to surviving fires."
      },
      fr: {
        1: "SCP-457 est une entité humanoïde semblable à un homme en flammes, composée uniquement de feu et capable de le manipuler.",
        2: "Entièrement composé de feu, SCP-457 ne craint pas les balles et se renforce avec le carburant ou les flammes ; des extincteurs ont été installés pour le contenir.",
        3: "Très rapide, SCP-457 se faufile par les moindres ouvertures, brûle sols et murs et cherche constamment du combustible.",
        4: "Lors de la chute du site, il était la seule source de lumière dans l'obscurité avant de révéler sa forme humanoïde et d'embraser les alentours."
      },
      pt: {
        1: "SCP-457 é uma entidade humanoide semelhante a um homem em chamas, formada inteiramente por fogo e capaz de manipulá-lo.",
        2: "Feito apenas de fogo, SCP-457 não sofre efeito de balas e fica mais forte com combustível e chamas, exigindo extintores pelo local.",
        3: "Muito rápido, SCP-457 passa por frestas, queima pisos e paredes e busca combustível constantemente.",
        4: "Quando o local entrou em colapso, era a única fonte de luz no escuro antes de revelar sua forma humanoide e espalhar fogo."
      },
      pl: {
        1: "SCP-457 to humanoidalna istota przypominająca płonącego człowieka, złożona wyłącznie z ognia i potrafiąca nim manipulować.",
        2: "Ponieważ składa się z samego ognia, kule mu nie szkodzą, a paliwo i płomienie wzmacniają go — w obiekcie rozmieszczono gaśnice.",
        3: "Bardzo szybki SCP-457 przenika przez szczeliny, przepala podłogi i ściany oraz stale szuka paliwa.",
        4: "Podczas upadku placówki był jedynym źródłem światła w ciemności, po czym ujawnił humanoidalny kształt i wywołał pożary."
      },
      ru: {
        1: "SCP-457 — гуманоидное существо, похожее на горящего человека, состоящее целиком из огня и способное им управлять.",
        2: "Состоящий из чистого огня SCP-457 невосприимчив к пулям и усиливается от топлива и пламени, поэтому в комплексе расставлены огнетушители.",
        3: "Очень быстрый SCP-457 проходит через щели, прожигает пол и стены и постоянно ищет топливо.",
        4: "При падении комплекса он был единственным источником света в темноте, прежде чем проявил гуманоидную форму и вызвал пожары."
      },
      zh: {
        1: "SCP-457 是一种形似燃烧男子的类人实体，完全由火焰构成并能操控火焰。",
        2: "由于通体为火，子弹对其无效，燃料和火焰反而会使其变强，因此设施内放置了大量灭火器。",
        3: "SCP-457 移动极快，可穿过缝隙，烧穿地面与墙壁，并不断寻找燃料。",
        4: "设施失陷时，它是黑暗中唯一的光源，随后显露类人形态并在周围引发大火。"
      }
    }
  }
];

function normalizarIdEntidadLibro(entidadId) {
  if (!entidadId) return null;
  const limpio = String(entidadId).toLowerCase().trim();
  if (ENTIDADES_LIBRO.some(e => e.id === limpio)) return limpio;
  const digitos = limpio.replace(/[^0-9]/g, "");
  if (digitos === "106") return "scp-106";
  if (digitos === "173") return "scp-173";
  if (digitos === "096" || digitos === "96") return "scp-096";
  if (digitos === "049" || digitos === "49") return "scp-049";
  if (digitos === "457") return "scp-457";
  return limpio;
}

class LibroSCP {
  constructor(opciones = {}) {
    this.entidades = ENTIDADES_LIBRO;
    this.ordenRevelacion = ORDEN_REVELACION_LIBRO;
    this.storageKey = opciones.storageKey || STORAGE_KEY_LIBRO;
    this.indiceSeleccionado = 0;
    this.abierto = false;
    this.girando = false;
    this.ultimoRevelado = null;
    this.estado = this._cargarEstado();
    this._audioCtx = null;
    this._inyectarEstilos();
    this._enlazarTeclado();
  }

  _reproducirSonidoPagina() {
    if (typeof window === "undefined") return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;

      if (!this._audioCtx) {
        this._audioCtx = new AudioContextClass();
      }
      if (this._audioCtx.state === "suspended") {
        this._audioCtx.resume();
      }

      const ctx = this._audioCtx;
      const ahora = ctx.currentTime;
      const duracion = 0.14;
      const bufferSize = Math.floor(ctx.sampleRate * duracion);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const datos = buffer.getChannelData(0);

      for (let i = 0; i < bufferSize; i++) {
        const progreso = i / bufferSize;
        const envolvente = Math.sin(progreso * Math.PI) * Math.pow(1 - progreso, 1.4);
        datos[i] = (Math.random() * 2 - 1) * envolvente;
      }

      const ruido = ctx.createBufferSource();
      ruido.buffer = buffer;

      const filtro = ctx.createBiquadFilter();
      filtro.type = "bandpass";
      filtro.frequency.setValueAtTime(1350, ahora);
      filtro.frequency.exponentialRampToValueAtTime(620, ahora + duracion);
      filtro.Q.setValueAtTime(1.1, ahora);

      const ganancia = ctx.createGain();
      ganancia.gain.setValueAtTime(0.001, ahora);
      ganancia.gain.linearRampToValueAtTime(0.22, ahora + 0.02);
      ganancia.gain.exponentialRampToValueAtTime(0.001, ahora + duracion);

      ruido.connect(filtro);
      filtro.connect(ganancia);
      ganancia.connect(ctx.destination);

      ruido.start(ahora);
      ruido.stop(ahora + duracion);
    } catch (_) {}
  }

  _estadoInicial() {
    const reveladosPorEntidad = {};
    for (const ent of this.entidades) {
      reveladosPorEntidad[ent.id] = [];
    }
    return {
      muertes: 0,
      reveladosPorEntidad
    };
  }

  _cargarEstado() {
    try {
      const raw = localStorage.getItem(this.storageKey);
      if (!raw) return this._estadoInicial();
      const parsed = JSON.parse(raw);
      const base = this._estadoInicial();
      base.muertes = typeof parsed.muertes === "number" ? parsed.muertes : 0;
      for (const ent of this.entidades) {
        const lista = parsed.reveladosPorEntidad?.[ent.id];
        if (Array.isArray(lista)) {
          base.reveladosPorEntidad[ent.id] = lista.filter(n => [1, 2, 3, 4].includes(n));
        }
      }
      return base;
    } catch (_) {
      return this._estadoInicial();
    }
  }

  _guardarEstado() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.estado));
    } catch (_) {}
  }

  _enlazarTeclado() {
    if (typeof document === "undefined" || window._libroSCPTecladoListo) return;
    window._libroSCPTecladoListo = true;
    document.addEventListener("keydown", (e) => {
      if (!this.abierto) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        this.paginaSiguiente();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        this.paginaAnterior();
      }
    });
  }

  registrarMuerte(entidadId = null) {
    this.estado.muertes += 1;
    const reveladosAhora = [];
    const idNormalizado = normalizarIdEntidadLibro(entidadId);

    const objetivos = idNormalizado
      ? this.entidades.filter(e => e.id === idNormalizado)
      : this.entidades;

    for (const ent of objetivos) {
      const yaRevelados = this.estado.reveladosPorEntidad[ent.id];
      const siguienteParrafo = this.ordenRevelacion.find(num => !yaRevelados.includes(num));
      if (siguienteParrafo) {
        yaRevelados.push(siguienteParrafo);
        reveladosAhora.push({ entidadId: ent.id, parrafo: siguienteParrafo });
      }
    }

    if (idNormalizado) {
      const idx = this.entidades.findIndex(e => e.id === idNormalizado);
      if (idx !== -1) this.indiceSeleccionado = idx;
    }

    this.ultimoRevelado = reveladosAhora;
    this._guardarEstado();
    this.renderizar();
    return reveladosAhora;
  }

  estaRevelado(entidadId, numeroParrafo) {
    const idNormalizado = normalizarIdEntidadLibro(entidadId) || entidadId;
    const lista = this.estado.reveladosPorEntidad[idNormalizado] || [];
    return lista.includes(numeroParrafo);
  }

  paginaSiguiente() {
    if (this.girando) return;
    const siguiente = (this.indiceSeleccionado + 1) % this.entidades.length;
    this.irAPagina(siguiente, "adelante");
  }

  paginaAnterior() {
    if (this.girando) return;
    const anterior = (this.indiceSeleccionado - 1 + this.entidades.length) % this.entidades.length;
    this.irAPagina(anterior, "atras");
  }

  irAPagina(nuevoIndice, direccion = "adelante") {
    if (nuevoIndice < 0 || nuevoIndice >= this.entidades.length || this.girando) return;
    if (nuevoIndice === this.indiceSeleccionado) {
      this.renderizar();
      return;
    }

    this._reproducirSonidoPagina();
    this.girando = true;
    const pagIzq = this._overlay?.querySelector("#libro-scp-pagina-izq");
    const pagDer = this._overlay?.querySelector("#libro-scp-pagina-der");
    const hojaMovil = direccion === "adelante" ? pagDer : pagIzq;

    if (!hojaMovil) {
      this.indiceSeleccionado = nuevoIndice;
      this.girando = false;
      this.renderizar();
      return;
    }

    const claseSalida = direccion === "adelante" ? "hoja-salir-der" : "hoja-salir-izq";
    const claseEntrada = direccion === "adelante" ? "hoja-entrar-der" : "hoja-entrar-izq";

    hojaMovil.classList.remove("hoja-salir-der", "hoja-salir-izq", "hoja-entrar-der", "hoja-entrar-izq");
    hojaMovil.classList.add(claseSalida);

    setTimeout(() => {
      this.indiceSeleccionado = nuevoIndice;
      this.renderizar();

      const nuevaIzq = this._overlay?.querySelector("#libro-scp-pagina-izq");
      const nuevaDer = this._overlay?.querySelector("#libro-scp-pagina-der");
      const nuevaHojaMovil = direccion === "adelante" ? nuevaDer : nuevaIzq;

      if (nuevaHojaMovil) {
        nuevaHojaMovil.classList.add(claseEntrada);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            nuevaHojaMovil.classList.remove(claseEntrada);
          });
        });
      }

      setTimeout(() => {
        this.girando = false;
      }, 240);
    }, 185);
  }

  abrir(entidadId = null) {
    const idNormalizado = normalizarIdEntidadLibro(entidadId);
    if (idNormalizado) {
      const idx = this.entidades.findIndex(e => e.id === idNormalizado);
      if (idx !== -1) this.indiceSeleccionado = idx;
    }
    this.abierto = true;
    this.renderizar();
    if (this._overlay) {
      this._overlay.classList.add("libro-visible");
    }
  }

  cerrar() {
    this.abierto = false;
    if (this._overlay) {
      this._overlay.classList.remove("libro-visible");
    }
  }

  alternar(entidadId = null) {
    if (this.abierto) {
      this.cerrar();
    } else {
      this.abrir(entidadId);
    }
  }

  _inyectarEstilos() {
    if (document.getElementById("libro-scp-estilos")) return;
    const style = document.createElement("style");
    style.id = "libro-scp-estilos";
    style.textContent = `
      #libro-scp-overlay, #libro-scp-overlay * {
        box-sizing: border-box;
      }
      #libro-scp-overlay {
        position: fixed;
        inset: 0;
        background: rgba(5, 8, 12, 0.72);
        backdrop-filter: blur(3px);
        display: none;
        align-items: center;
        justify-content: center;
        z-index: 9999;
        padding: 16px;
        font-family: Georgia, "Times New Roman", serif;
      }
      #libro-scp-overlay.libro-visible {
        display: flex;
      }
      .libro-scp-encuadernado {
        width: min(1080px, 100%);
        max-height: 92vh;
        background:
          radial-gradient(circle at 20% 20%, rgba(255, 140, 140, 0.08), transparent 55%),
          linear-gradient(145deg, #6b1620 0%, #4d0e16 55%, #37080e 100%);
        color: #211a13;
        border: 3px solid #2b060a;
        border-radius: 12px 16px 16px 12px;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.82), inset 0 0 0 2px rgba(255, 200, 200, 0.12);
        padding: 14px;
        display: flex;
        flex-direction: column;
        position: relative;
        overflow: hidden;
      }
      .libro-scp-btn-cerrar-x {
        position: absolute;
        top: 10px;
        right: 10px;
        width: 34px;
        height: 34px;
        background: #dc2626;
        color: #ffffff;
        border: 2px solid #ffffff;
        border-radius: 7px;
        font-size: 17px;
        font-weight: 800;
        line-height: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        z-index: 10;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
        transition: background 0.15s, transform 0.12s;
        font-family: system-ui, sans-serif;
      }
      .libro-scp-btn-cerrar-x:hover {
        background: #b91c1c;
        transform: scale(1.05);
      }
      .libro-scp-btn-cerrar-x:active {
        transform: scale(0.96);
      }
      .libro-scp-escena-pagina {
        flex: 1;
        overflow-y: auto;
        overflow-x: hidden;
        padding: 2px;
        perspective: 1600px;
      }
      .libro-scp-hoja {
        background: transparent;
        max-width: 100%;
      }
      .libro-scp-doble-pagina {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0;
        background: linear-gradient(90deg, #e5d5b5 0%, #f3e8d2 46%, #dfd0b0 50%, #f3e8d2 54%, #e5d5b5 100%);
        border: 2px solid #8c704a;
        border-radius: 8px;
        box-shadow: inset 0 0 24px rgba(110, 82, 46, 0.28), 0 10px 24px rgba(0, 0, 0, 0.45);
        overflow: hidden;
        position: relative;
        transform-style: preserve-3d;
      }
      .libro-scp-doble-pagina::after {
        content: "";
        position: absolute;
        top: 0;
        bottom: 0;
        left: 50%;
        width: 16px;
        transform: translateX(-50%);
        background: linear-gradient(90deg, rgba(60, 42, 20, 0.12), rgba(45, 30, 12, 0.45) 50%, rgba(60, 42, 20, 0.12));
        pointer-events: none;
        z-index: 3;
      }
      @media (max-width: 780px) {
        .libro-scp-doble-pagina {
          grid-template-columns: 1fr;
        }
        .libro-scp-doble-pagina::after {
          display: none;
        }
      }
      .libro-scp-pagina-izq {
        padding: 20px 24px 20px 20px;
        border-right: 1px solid rgba(120, 92, 54, 0.28);
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 14px;
        cursor: pointer;
        min-width: 0;
        transform-origin: right center;
        transition: transform 0.22s ease, opacity 0.22s ease, filter 0.15s ease;
        backface-visibility: hidden;
        z-index: 1;
      }
      .libro-scp-pagina-izq:hover {
        filter: brightness(0.985);
      }
      .libro-scp-pagina-der {
        padding: 20px 20px 20px 24px;
        display: flex;
        flex-direction: column;
        justify-content: flex-start;
        gap: 12px;
        cursor: pointer;
        min-width: 0;
        transform-origin: left center;
        transition: transform 0.22s ease, opacity 0.22s ease, filter 0.15s ease;
        backface-visibility: hidden;
        z-index: 1;
      }
      .libro-scp-pagina-der:hover {
        filter: brightness(0.985);
      }
      .libro-scp-pagina-izq.hoja-salir-izq {
        transform: rotateY(52deg) scale(0.98);
        opacity: 0.2;
        z-index: 2;
      }
      .libro-scp-pagina-izq.hoja-entrar-izq {
        transform: rotateY(-38deg);
        opacity: 0.35;
        transition: none;
        z-index: 2;
      }
      .libro-scp-pagina-der.hoja-salir-der {
        transform: rotateY(-52deg) scale(0.98);
        opacity: 0.2;
        z-index: 2;
      }
      .libro-scp-pagina-der.hoja-entrar-der {
        transform: rotateY(38deg);
        opacity: 0.35;
        transition: none;
        z-index: 2;
      }
      @media (max-width: 780px) {
        .libro-scp-pagina-izq {
          border-right: none;
          border-bottom: 1px solid rgba(120, 92, 54, 0.28);
          padding: 18px;
          transform-origin: center center;
        }
        .libro-scp-pagina-der {
          padding: 18px;
          transform-origin: center center;
        }
      }

      .libro-scp-marco-camara {
        display: inline-flex;
        flex-direction: column;
        width: fit-content;
        max-width: 100%;
        align-self: center;
        background: #ffffff;
        border: 1px solid #c9bea8;
        border-radius: 3px;
        padding: 7px 7px 6px 7px;
        box-shadow: 0 8px 18px rgba(32, 22, 10, 0.28);
      }
      .libro-scp-visor-camara {
        position: relative;
        display: block;
        width: fit-content;
        max-width: 100%;
        line-height: 0;
        border: 1px solid #261e16;
        border-radius: 1px;
        overflow: hidden;
        background: #ffffff;
      }
      .libro-scp-visor-camara img {
        display: block;
        width: auto;
        height: auto;
        max-width: 100%;
        max-height: 360px;
      }
      .libro-scp-esquina-cam {
        position: absolute;
        width: 11px;
        height: 11px;
        pointer-events: none;
        z-index: 2;
        border-color: rgba(255, 255, 255, 0.9);
        filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.7));
      }
      .libro-scp-esquina-tl {
        top: 5px;
        left: 5px;
        border-top: 2px solid;
        border-left: 2px solid;
      }
      .libro-scp-esquina-br {
        bottom: 5px;
        right: 5px;
        border-bottom: 2px solid;
        border-right: 2px solid;
      }
      .libro-scp-pie-foto {
        margin-top: 5px;
        padding: 0 2px;
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 10px;
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
        font-size: 10px;
        letter-spacing: 0.06em;
        color: #4a3d2f;
        text-transform: uppercase;
      }

      .libro-scp-identidad {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        padding: 8px 12px;
        background: rgba(255, 250, 240, 0.58);
        border: 1px solid rgba(120, 92, 54, 0.32);
        border-radius: 6px;
        font-family: system-ui, sans-serif;
      }
      .libro-scp-nombre-entidad {
        font-size: 18px;
        font-weight: 700;
        color: #1f1912;
      }
      .libro-scp-clase-entidad {
        font-size: 13px;
        font-weight: 700;
        color: #991b1b;
        text-transform: uppercase;
        letter-spacing: 0.04em;
      }
      .libro-scp-parrafo {
        margin: 0;
        padding: 12px 14px;
        border-radius: 6px;
        background: rgba(255, 251, 242, 0.62);
        border: 1px solid rgba(120, 92, 54, 0.28);
        color: #241c14;
        font-size: 14px;
        line-height: 1.62;
        overflow-wrap: break-word;
        word-break: break-word;
        max-width: 100%;
      }
      .libro-scp-num {
        font-weight: 700;
        color: #991b1b;
        margin-right: 6px;
        font-family: system-ui, sans-serif;
      }
      .libro-scp-censurado {
        display: inline-block;
        max-width: 100%;
        min-height: 22px;
        background: #261e16;
        color: #261e16;
        border-radius: 3px;
        user-select: none;
        padding: 2px 6px;
        overflow: hidden;
      }
      .libro-scp-footer-nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 10px 6px 2px 6px;
        font-family: system-ui, sans-serif;
      }
      .libro-scp-btn-pagina {
        background: rgba(255, 248, 234, 0.9);
        color: #3b0b12;
        border: 2px solid #2b060a;
        border-radius: 7px;
        padding: 6px 16px;
        font-size: 15px;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.15s, transform 0.12s;
      }
      .libro-scp-btn-pagina:hover {
        background: #ffffff;
      }
      .libro-scp-btn-pagina:active {
        transform: scale(0.97);
      }
      .libro-scp-indicador-pagina {
        font-size: 13px;
        font-weight: 700;
        color: #fce7e9;
        text-align: center;
      }
    `;
    document.head.appendChild(style);
  }

  _asegurarContenedor() {
    if (this._overlay) return;
    const overlay = document.createElement("div");
    overlay.id = "libro-scp-overlay";
    overlay.innerHTML = `
      <div class="libro-scp-encuadernado" role="dialog" aria-modal="true" aria-label="${_tLibro("libroTitulo")}">
        <button type="button" class="libro-scp-btn-cerrar-x" id="libro-scp-btn-cerrar" aria-label="${_tLibro("libroCerrar")}">✕</button>
        <div class="libro-scp-escena-pagina">
          <div class="libro-scp-hoja" id="libro-scp-hoja">
            <div class="libro-scp-doble-pagina" id="libro-scp-cuerpo"></div>
          </div>
        </div>
        <div class="libro-scp-footer-nav">
          <button type="button" class="libro-scp-btn-pagina" id="libro-scp-btn-izq" aria-label="${_tLibro("libroPaginaAnterior")}">←</button>
          <div class="libro-scp-indicador-pagina" id="libro-scp-indicador-pagina"></div>
          <button type="button" class="libro-scp-btn-pagina" id="libro-scp-btn-der" aria-label="${_tLibro("libroPaginaSiguiente")}">→</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    this._overlay = overlay;

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) this.cerrar();
    });
    overlay.querySelector("#libro-scp-btn-cerrar").addEventListener("click", () => this.cerrar());
    overlay.querySelector("#libro-scp-btn-izq").addEventListener("click", () => this.paginaAnterior());
    overlay.querySelector("#libro-scp-btn-der").addEventListener("click", () => this.paginaSiguiente());
  }

  _crearFallbackDataURL(entidad) {
    const c = document.createElement("canvas");
    c.width = 320;
    c.height = 240;
    const g = c.getContext("2d");
    g.fillStyle = "#efe4ce";
    g.fillRect(0, 0, c.width, c.height);
    g.strokeStyle = "#8c7352";
    g.lineWidth = 3;
    g.strokeRect(10, 10, c.width - 20, c.height - 20);
    g.fillStyle = "#241c14";
    g.font = "bold 26px Georgia, serif";
    g.textAlign = "center";
    g.fillText(entidad.nombre, c.width / 2, c.height / 2 - 6);
    g.fillStyle = "#991b1b";
    g.font = "bold 15px sans-serif";
    g.fillText(entidad.clase, c.width / 2, c.height / 2 + 22);
    return c.toDataURL("image/png");
  }

  _ajustarMarcoAImagen(imgEl, marcoEl) {
    if (!imgEl || !marcoEl || !imgEl.naturalWidth || !imgEl.naturalHeight) return;
    const pagIzq = marcoEl.closest(".libro-scp-pagina-izq");
    const anchoDisponible = pagIzq ? Math.max(160, pagIzq.clientWidth - 48) : 340;
    const ratio = imgEl.naturalWidth / imgEl.naturalHeight;
    const altoDeseado = Math.min(360, Math.round(anchoDisponible / ratio));
    const anchoAjustado = Math.min(anchoDisponible, Math.round(altoDeseado * ratio));
    marcoEl.style.width = `${anchoAjustado}px`;
    imgEl.style.maxHeight = `${altoDeseado}px`;
  }

  _textoParrafo(entidad, num) {
    const lang = _idiomaActualLibro();
    if (entidad.traducciones && entidad.traducciones[lang] && entidad.traducciones[lang][num]) {
      return entidad.traducciones[lang][num];
    }
    return entidad.parrafos[num];
  }

  _renderParrafoHTML(entidad, revelados, num) {
    const revelado = revelados.includes(num);
    const texto = this._textoParrafo(entidad, num);
    const etiquetaCensura = _tLibro("libroParrafoCensurado");
    if (revelado) {
      return `<p class="libro-scp-parrafo"><span class="libro-scp-num">${num}.</span>${texto}</p>`;
    }
    const barraCensura = "█".repeat(Math.max(18, Math.min(72, Math.round(texto.length * 0.35))));
    return `
      <p class="libro-scp-parrafo">
        <span class="libro-scp-num">${num}.</span>
        <span class="libro-scp-censurado" aria-label="${etiquetaCensura}">${barraCensura}</span>
      </p>
    `;
  }

  _formatearIndicadorPagina(entidad) {
    const plantilla = _tLibro("libroIndicadorPagina");
    return plantilla
      .replace("{actual}", String(this.indiceSeleccionado + 1))
      .replace("{total}", String(this.entidades.length))
      .replace("{entidad}", entidad.nombre);
  }

  renderizar() {
    this._asegurarContenedor();

    const entidad = this.entidades[this.indiceSeleccionado] || this.entidades[0];
    const revelados = this.estado.reveladosPorEntidad[entidad.id] || [];

    const encuadernado = this._overlay.querySelector(".libro-scp-encuadernado");
    if (encuadernado) encuadernado.setAttribute("aria-label", _tLibro("libroTitulo"));
    const btnCerrar = this._overlay.querySelector("#libro-scp-btn-cerrar");
    if (btnCerrar) btnCerrar.setAttribute("aria-label", _tLibro("libroCerrar"));
    const btnIzq = this._overlay.querySelector("#libro-scp-btn-izq");
    if (btnIzq) btnIzq.setAttribute("aria-label", _tLibro("libroPaginaAnterior"));
    const btnDer = this._overlay.querySelector("#libro-scp-btn-der");
    if (btnDer) btnDer.setAttribute("aria-label", _tLibro("libroPaginaSiguiente"));

    const indicadorEl = this._overlay.querySelector("#libro-scp-indicador-pagina");
    indicadorEl.textContent = this._formatearIndicadorPagina(entidad);

    const cuerpoEl = this._overlay.querySelector("#libro-scp-cuerpo");
    const fallbackSrc = this._crearFallbackDataURL(entidad);
    const escala = typeof entidad.escalaImagen === "number" ? entidad.escalaImagen : 1;
    const anchoMax = Math.min(420, Math.round(350 * escala));

    const parrafo1HTML = this._renderParrafoHTML(entidad, revelados, 1);
    const parrafosDerechaHTML = [2, 3, 4]
      .map((num) => this._renderParrafoHTML(entidad, revelados, num))
      .join("");

    cuerpoEl.innerHTML = `
      <div class="libro-scp-pagina-izq" id="libro-scp-pagina-izq">
        <div class="libro-scp-marco-camara" id="libro-scp-marco-camara" style="max-width: ${anchoMax}px;">
          <div class="libro-scp-visor-camara">
            <span class="libro-scp-esquina-cam libro-scp-esquina-tl"></span>
            <img src="${entidad.imagen}" alt="${entidad.nombre}">
            <span class="libro-scp-esquina-cam libro-scp-esquina-br"></span>
          </div>
          <div class="libro-scp-pie-foto">
            <span>CAM-04</span>
            <span>${entidad.nombre}</span>
          </div>
        </div>
        <div class="libro-scp-identidad">
          <span class="libro-scp-nombre-entidad">${entidad.nombre}</span>
          <span class="libro-scp-clase-entidad">${entidad.clase}</span>
        </div>
        <div>
          ${parrafo1HTML}
        </div>
      </div>
      <div class="libro-scp-pagina-der" id="libro-scp-pagina-der">
        ${parrafosDerechaHTML}
      </div>
    `;

    const marcoEl = cuerpoEl.querySelector("#libro-scp-marco-camara");
    const imgEl = cuerpoEl.querySelector("img");
    if (imgEl) {
      if (imgEl.complete && imgEl.naturalWidth) {
        this._ajustarMarcoAImagen(imgEl, marcoEl);
      }
      imgEl.addEventListener("load", () => {
        this._ajustarMarcoAImagen(imgEl, marcoEl);
      });
      imgEl.addEventListener("error", () => {
        if (imgEl.src !== fallbackSrc) {
          imgEl.src = fallbackSrc;
        }
      }, { once: true });
    }

    const pagIzq = cuerpoEl.querySelector("#libro-scp-pagina-izq");
    const pagDer = cuerpoEl.querySelector("#libro-scp-pagina-der");

    if (pagIzq) {
      pagIzq.addEventListener("click", () => this.paginaAnterior());
    }
    if (pagDer) {
      pagDer.addEventListener("click", () => this.paginaSiguiente());
    }
  }
}

const libroSCP = new LibroSCP();

if (typeof window !== "undefined") {
  window.LibroSCP = LibroSCP;
  window.libroSCP = libroSCP;
}