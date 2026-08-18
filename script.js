// =========================================
// 1. BASE DE DATOS DE PERSONAJES
// =========================================
const characters = [
  // --- EQUIPO DE INVESTIGACIÓN ---
  {
    id: "yu",
    category: "investigation",
    name: "Yu Narukami",
    arcana: "0 - The Fool",
    persona: "Izanagi",
    birthday: "12 de abril",
    weapon: "Espada a dos manos / Katana",
    bio: "El carismático líder del Equipo de Investigación. Tras mudarse a Inaba para vivir con su tío Dojima, descubre el Midnight Channel y despierta la habilidad 'Wild Card', permitiéndole portar y fusionar múltiples Personas en su búsqueda de la verdad.",
    image: "assets/char/yu.png",
    tarot: "assets/arcana/fool.jpg",
  },
  {
    id: "yosuke",
    category: "investigation",
    name: "Yosuke Hanamura",
    arcana: "I - The Magician",
    persona: "Jiraiya",
    birthday: "22 de junio",
    weapon: "Dagas dobles / Cuchillos",
    bio: "Hijo del gerente de Junes Inaba. Pese a ser torpe en el amor y el alivio cómico del grupo, es la mano derecha de Yu, un estratega brillante en batalla y el motor emocional que mantiene unida la amistad del equipo.",
    image: "assets/char/yosuke.png",
    tarot: "assets/arcana/magician.jpg",
  },
  {
    id: "yukiko",
    category: "investigation",
    name: "Yukiko Amagi",
    arcana: "II - The Priestess",
    persona: "Konohana Sakuya",
    birthday: "8 de diciembre",
    weapon: "Abanicos",
    bio: "La refinada heredera de la posada tradicional Amagi Inn. Tras su apariencia dulce y estudiosos modales, esconde un intenso deseo de libertad y un sentido del humor contagioso que la hace estallar en risa en los momentos menos esperados.",
    image: "assets/char/yukiko.png",
    tarot: "assets/arcana/priestess.jpg",
  },
  {
    id: "chie",
    category: "investigation",
    name: "Chie Satonaka",
    arcana: "VII - The Chariot",
    persona: "Tomoe",
    birthday: "30 de julio",
    weapon: "Calzado de combate (Grebas)",
    bio: "Fanática de las películas de artes marciales y devoradora insaciable de carne. Su carácter directo, protector e impulsivo la convierte en el escudo frontal del grupo, dispuesta a patear a cualquier Shadow que amenace a sus amigos.",
    image: "assets/char/chie.png",
    tarot: "assets/arcana/chariot.jpg",
  },
  {
    id: "kanji",
    category: "investigation",
    name: "Kanji Tatsumi",
    arcana: "IV - The Emperor",
    persona: "Take-Mikazuchi",
    birthday: "19 de enero",
    weapon: "Sillas / Escudos / Objetos pesados",
    bio: "Parece un delincuente temible y problemático, pero oculta un corazón bondadoso, un talento excepcional para la costura y un amor profundo por las cosas adorables. Lucha por aceptar su verdadera sensibilidad.",
    image: "assets/char/kanji.png",
    tarot: "assets/arcana/emperor.jpg",
  },
  {
    id: "rise",
    category: "investigation",
    name: "Rise Kujikawa",
    arcana: "VI - The Lovers",
    persona: "Himiko",
    birthday: "1 de junio",
    weapon: "Micrófono (Soporte táctico)",
    bio: "La célebre idol 'Risette'. Regresa a Inaba buscando un respiro de los focos y descubrir quién es más allá de su imagen pública. Se convierte en la navegante y soporte táctico esencial del grupo.",
    image: "assets/char/rise.png",
    tarot: "assets/arcana/lovers.jpg",
  },
  {
    id: "teddie",
    category: "investigation",
    name: "Teddie",
    arcana: "XVII - The Star",
    persona: "Kintoki-Douji",
    birthday: "Desconocido",
    weapon: "Garras / Guanteletes",
    bio: "Un misterioso ser con apariencia de disfraz de oso que habita el TV World. Desesperado por encontrar su propia identidad y propósito, ayuda al equipo fabricando las gafas especiales y luchando a su lado.",
    image: "assets/char/teddie.png",
    tarot: "assets/arcana/star.jpg",
  },
  {
    id: "naoto",
    category: "investigation",
    name: "Naoto Shirogane",
    arcana: "X - The Fortune",
    persona: "Sukuna-Hikona",
    birthday: "27 de abril",
    weapon: "Pistola / Revólver",
    bio: "Conocida como el 'Príncipe Detective', pertenece a una legendaria estirpe de investigadores. Llega a Inaba para resolver la racha de asesinatos, enfrentándose no solo al caso, sino a las barreras de género en su profesión.",
    image: "assets/char/naoto.png",
    tarot: "assets/arcana/fortune.jpg",
  },

  // --- COMPAÑEROS DE CLASE ---
  {
    id: "strength",
    category: "school",
    name: "Kou & Daisuke",
    arcana: "XI - The Strength",
    birthday: "Desconocido",
    weapon: "Ninguna",
    image: "assets/char/daisuke.png",
    tarot: "assets/arcana/strength.jpg",
    subCharacters: [
      {
        name: "Kou Ichijo",
        persona: "Ninguna",
        birthday: "18 de febrero",
        weapon: "Balón de baloncesto",
        bio: "Miembro del club de baloncesto. Pertenece a una familia tradicional acomodada y enfrenta la presión de sus responsabilidades familiares.",
        image: "assets/char/kou.png",
      },
      {
        name: "Daisuke Nagano",
        persona: "Ninguna",
        birthday: "21 de agosto",
        weapon: "Balón de fútbol",
        bio: "Jugador estrella del equipo de fútbol. A pesar de su actitud relajada, le cuesta lidiar con el desamor y expresar lo que siente.",
        image: "assets/char/daisuke.png",
      },
    ],
  },
  {
    id: "naoki",
    category: "school",
    name: "Naoki Konishi",
    arcana: "XII - The Hanged Man",
    persona: "Ninguna",
    birthday: "Desconocido",
    weapon: "Ninguna",
    bio: "El hermano menor de Saki Konishi. Lidia con el dolor de la pérdida de su hermana y el constante escrutinio y lástima de los habitantes del pueblo.",
    image: "assets/char/naoki.png",
    tarot: "assets/arcana/hanged_man.jpg",
  },
  {
    id: "ai",
    category: "school",
    name: "Ai Ebihara",
    arcana: "XVIII - The Moon",
    persona: "Ninguna",
    birthday: "Desconocido",
    weapon: "Ninguna",
    bio: "Manager deportiva autoproclamada. Oculta profundas inseguridades sobre su aspecto físico detrás de una actitud arrogante y consumista.",
    image: "assets/char/ai.png",
    tarot: "assets/arcana/moon.jpg",
  },
  {
    id: "sun",
    category: "school",
    name: "Yumi / Ayane",
    arcana: "XIX - The Sun",
    birthday: "Desconocido",
    weapon: "Ninguna",
    image: "assets/char/yumi.png",
    tarot: "assets/arcana/sun.jpg",
    subCharacters: [
      {
        name: "Yumi Ozawa",
        persona: "Ninguna",
        birthday: "Desconocido",
        weapon: "Ninguna",
        bio: "Miembro del club de teatro. Apasionada y dramática, debe lidiar con la repentina reaparición de su padre enfermo.",
        image: "assets/char/yumi.png",
      },
      {
        name: "Ayane Matsunaga",
        persona: "Ninguna",
        birthday: "Desconocido",
        weapon: "Trombón",
        bio: "Tímida trombonista del club de banda musical. Lucha con la falta de confianza en sí misma frente a sus compañeros.",
        image: "assets/char/ayane.png",
      },
    ],
  },

  // --- FAMILIA Y HABITANTES DE INABA ---
  {
    id: "dojima",
    category: "town",
    name: "Ryotaro Dojima",
    arcana: "V - The Hierophant",
    persona: "Ninguna",
    birthday: "16 de mayo",
    weapon: "Pistola de servicio",
    bio: "Tío de Yu y detective veterano. Intenta equilibrar su obsesión por el trabajo y su investigación con ser un buen padre para Nanako.",
    image: "assets/char/dojima.png",
    tarot: "assets/arcana/hierophant.jpg",
  },
  {
    id: "nanako",
    category: "town",
    name: "Nanako Dojima",
    arcana: "VIII - The Justice",
    persona: "Ninguna",
    birthday: "4 de octubre",
    weapon: "Ninguna",
    bio: "La adorable prima de Yu. Demuestra una madurez entrañable cuidando del hogar. Fan número uno del famoso jingle de Junes.",
    image: "assets/char/nanako.png",
    tarot: "assets/arcana/justice.jpg",
  },
  {
    id: "fox",
    category: "town",
    name: "Zorro",
    arcana: "IX - The Hermit",
    persona: "Ninguna",
    birthday: "Desconocido",
    weapon: "Garras / Ninguna",
    bio: "Un zorro muy peculiar e inteligente que vive en el Santuario Tatsuhime. Ayuda al grupo recuperando su SP a cambio de... sumas considerables de dinero.",
    image: "assets/char/fox.png",
    tarot: "assets/arcana/hermit.jpg",
  },
  {
    id: "hisano",
    category: "town",
    name: "Hisano Kuroda",
    arcana: "XIII - The Death",
    persona: "Ninguna",
    birthday: "Desconocido",
    weapon: "Ninguna",
    bio: "Una anciana vestida de luto que pasa sus días a orillas del río Samegawa. Se llama a sí misma 'la Muerte' y lucha con los recuerdos de su difunto esposo.",
    image: "assets/char/hisano.png",
    tarot: "assets/arcana/death.jpg",
  },
  {
    id: "eri",
    category: "town",
    name: "Eri Minami",
    arcana: "XIV - The Temperance",
    persona: "Ninguna",
    birthday: "Desconocido",
    weapon: "Ninguna",
    bio: "Una joven madrastra que asiste a la guardería. Lucha por conectar emocionalmente con su hijastro tras el viaje de negocios de su marido.",
    image: "assets/char/eri.png",
    tarot: "assets/arcana/temperance.jpg",
  },
  {
    id: "sayoko",
    category: "town",
    name: "Sayoko Uehara",
    arcana: "XV - The Devil",
    persona: "Ninguna",
    birthday: "Desconocido",
    weapon: "Ninguna",
    bio: "Una enfermera del hospital local. Su actitud coqueta enmascara una profunda crisis vocacional y existencial sobre salvar vidas.",
    image: "assets/char/sayoko.png",
    tarot: "assets/arcana/devil.jpg",
  },
  {
    id: "shu",
    category: "town",
    name: "Shu Nakajima",
    arcana: "XVI - The Tower",
    persona: "Ninguna",
    birthday: "20 de agosto",
    weapon: "Ninguna",
    bio: "Un estudiante de secundaria brillante al que Yu da clases particulares. Sufre una presión inmensa para ser el mejor en todo.",
    image: "assets/char/shu.png",
    tarot: "assets/arcana/tower.jpg",
  },
  {
    id: "adachi",
    category: "town",
    name: "Tohru Adachi",
    arcana: "0 - The Jester",
    persona: "Magatsu-Izanagi",
    birthday: "1 de febrero",
    weapon: "Pistola / Revólver",
    bio: "El inexperto compañero detective de Dojima. Suele quejarse de la aburrida vida de pueblo y desvelar detalles confidenciales sin querer.",
    image: "assets/char/adachi.png",
    tarot: "assets/arcana/fool.jpg",
  },

  // --- VELVET ROOM ---
  {
    id: "margaret",
    category: "velvet",
    name: "Margaret",
    arcana: "III - The Empress",
    persona: "Yoshitsune",
    birthday: "Desconocido",
    weapon: "Grimorio de la Velvet Room",
    bio: "La misteriosa y elegante asistente de Igor en la Velvet Room. Guía a Yu en el dominio de la fusión de Personas.",
    image: "assets/char/margaret.png",
    tarot: "assets/arcana/empress.jpg",
  },
  {
    id: "marie",
    category: "velvet",
    name: "Marie",
    arcana: "XX - The Aeon",
    persona: "Kaguya",
    birthday: "Desconocido",
    weapon: "Bolso / Ninguna",
    bio: "Una chica tsundere, amnésica y poeta que reside en la Velvet Room. Explora Inaba para descubrir quién es realmente.",
    image: "assets/char/marie.png",
    tarot: "assets/arcana/aeon.jpg",
  },
  {
    id: "igor",
    category: "velvet",
    name: "Igor",
    arcana: "XX - The Judgement",
    persona: "Ninguna",
    birthday: "Desconocido",
    weapon: "Ninguna",
    bio: "El maestro de la Velvet Room. Observa el destino del 'Buscador de la Verdad'.",
    image: "assets/char/igor.png",
    tarot: "assets/arcana/judgement.jpg",
  },
];

// DICCIONARIO DE CATEGORÍAS PARA LOS TÍTULOS
const categories = {
  investigation: "EQUIPO DE INVESTIGACIÓN",
  school: "COMPAÑEROS DE CLASE",
  town: "FAMILIA Y HABITANTES DE INABA",
  velvet: "VELVET ROOM",
};

// =========================================
// 2. SELECCIÓN DE ELEMENTOS DEL DOM
// =========================================
const gridContainer = document.getElementById("character-grid");
const mainView = document.getElementById("main-view");
const detailView = document.getElementById("detail-view");
const profileContainer = document.getElementById("character-profile");
const backBtn = document.getElementById("back-btn");
const tvOverlay = document.querySelector(".tv-static-overlay");

// =========================================
// 3. EFECTOS DE SONIDO (SFX)
// =========================================
const sfxHover = new Audio("assets/sfx/hover.mp3");
const sfxSelect = new Audio("assets/sfx/select.mp3");
const sfxBack = new Audio("assets/sfx/back.mp3");

sfxHover.volume = 0.4;
sfxSelect.volume = 0.6;
sfxBack.volume = 0.6;

function playSFX(audio) {
  if (!audio) return;
  audio.currentTime = 0;
  audio.play().catch(() => {});
}

// =========================================
// 4. TRANSICIÓN "CAMBIO DE CANAL"
// =========================================
function switchView(actionCallback) {
  if (tvOverlay) {
    tvOverlay.classList.add("flash");
    setTimeout(() => {
      actionCallback();
    }, 100);
    setTimeout(() => {
      tvOverlay.classList.remove("flash");
    }, 200);
  } else {
    actionCallback();
  }
}

// =========================================
// 5. RENDERIZADO POR CATEGORÍAS
// =========================================
function renderGrid() {
  if (!gridContainer) return;
  gridContainer.innerHTML = "";

  for (const [catKey, catTitle] of Object.entries(categories)) {
    const catCharacters = characters.filter((c) => c.category === catKey);

    if (catCharacters.length === 0) continue;

    const section = document.createElement("section");
    section.classList.add("category-section");

    section.innerHTML = `<h2 class="category-title">${catTitle}</h2>`;

    const grid = document.createElement("div");
    grid.classList.add("grid");

    catCharacters.forEach((char) => {
      const card = document.createElement("div");
      card.classList.add("character-card");
      card.dataset.id = char.id;

      card.innerHTML = `
        <div class="card-image-container">
            <img src="${char.image}" alt="Imagen de ${char.name}" class="grid-img" onerror="this.src='https://via.placeholder.com/250x300/1A1A1A/FBD913?text=${char.name.split(" ")[0]}'">
        </div>
        <div class="card-content">
            <h3 class="char-name">${char.name}</h3>
            <span class="char-arcana">${char.arcana}</span>
        </div>
      `;

      card.addEventListener("mouseenter", () => playSFX(sfxHover));
      card.addEventListener("click", () => {
        playSFX(sfxSelect);
        switchView(() => showDetails(char));
      });

      grid.appendChild(card);
    });

    section.appendChild(grid);
    gridContainer.appendChild(section);
  }
}

// =========================================
// 6. MOSTRAR DETALLES CON ESTADÍSTICAS AMPLIADAS
// =========================================
function showDetails(char) {
  if (!profileContainer) return;
  const isDual = char.subCharacters && char.subCharacters.length > 0;
  const initialData = isDual ? char.subCharacters[0] : char;

  profileContainer.innerHTML = `
    <div class="profile-layout">
        <div class="profile-visuals">
            <img src="${char.tarot}" alt="Arcano ${char.arcana}" class="tarot-card-img" onerror="this.src='https://via.placeholder.com/200x350/D4B000/1A1A1A?text=TAROT'">
            <img id="detail-char-img" src="${initialData.image}" alt="${initialData.name}" class="character-img" onerror="this.src='https://via.placeholder.com/300x500/1A1A1A/F4F4F4?text=${initialData.name}'">
        </div>

        <div class="profile-data">
            ${
              isDual
                ? `
                <div class="subchar-tabs">
                    ${char.subCharacters
                      .map(
                        (sub, index) => `
                        <button class="tab-btn ${index === 0 ? "active" : ""}" data-index="${index}">
                            ${sub.name.toUpperCase()}
                        </button>
                    `
                      )
                      .join("")}
                </div>
            `
                : ""
            }

            <div class="profile-header">
                <h2 id="detail-char-name">${initialData.name}</h2>
                <div class="arcana-tag">${char.arcana}</div>
            </div>

            <!-- FICHA TÉCNICA EN BADGES -->
            <div class="p4-stats-grid">
                ${initialData.birthday ? `<div class="stat-badge"><span>Cumpleaños:</span> <strong><span id="detail-char-birthday">${initialData.birthday}</span></strong></div>` : ''}
                ${initialData.weapon ? `<div class="stat-badge"><span>Arma:</span> <strong><span id="detail-char-weapon">${initialData.weapon}</span></strong></div>` : ''}
                <div class="stat-badge"><span>Persona:</span> <strong><span id="detail-char-persona">${initialData.persona || "Ninguna"}</span></strong></div>
            </div>

            <div class="profile-info">
                <strong>BIOGRAFÍA Y PERFIL</strong>
                <p id="detail-char-bio" class="bio-text">${initialData.bio}</p>
            </div>
        </div>
    </div>
  `;

  if (isDual) {
    const tabs = profileContainer.querySelectorAll(".tab-btn");
    tabs.forEach((tab) => {
      tab.addEventListener("click", (e) => {
        playSFX(sfxHover);
        const btn = e.currentTarget;

        tabs.forEach((t) => t.classList.remove("active"));
        btn.classList.add("active");

        const selected = char.subCharacters[btn.dataset.index];
        document.getElementById("detail-char-img").src = selected.image;
        document.getElementById("detail-char-name").textContent = selected.name;
        
        if(document.getElementById("detail-char-persona")) document.getElementById("detail-char-persona").textContent = selected.persona || "Ninguna";
        if(document.getElementById("detail-char-birthday")) document.getElementById("detail-char-birthday").textContent = selected.birthday || "Desconocido";
        if(document.getElementById("detail-char-weapon")) document.getElementById("detail-char-weapon").textContent = selected.weapon || "Ninguna";
        
        document.getElementById("detail-char-bio").textContent = selected.bio;
      });
    });
  }

  mainView.classList.add("hidden");
  detailView.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================
// 7. EVENTO BOTÓN VOLVER
// =========================================
if (backBtn) {
  backBtn.addEventListener("mouseenter", () => playSFX(sfxHover));
  backBtn.addEventListener("click", () => {
    playSFX(sfxBack);
    switchView(() => {
      detailView.classList.add("hidden");
      mainView.classList.remove("hidden");
    });
  });
}

// =========================================
// 8. REPRODUCTOR MINI TV BGM Y MODO TV WORLD
// =========================================
const playlist = [
  { title: "Shadow World", src: "assets/audio/shadow_world.mp3" },
  { title: "Your Affection", src: "assets/audio/your_affection.mp3" },
  { title: "Heartbeat, Heartbreak", src: "assets/audio/heartbeat_heartbreak.mp3" },
  { title: "Signs of Love", src: "assets/audio/signs_of_love.mp3" },
  { title: "Heaven", src: "assets/audio/heaven.mp3" },
];

let currentTrack = 0;
const bgm = new Audio(playlist[currentTrack].src);
bgm.volume = 0.3;

const bgmPlayBtn = document.getElementById("bgm-play-btn");
const bgmPrevBtn = document.getElementById("bgm-prev-btn");
const bgmNextBtn = document.getElementById("bgm-next-btn");
const tvTrackTitle = document.getElementById("tv-track-title");
const tvChannel = document.getElementById("tv-channel");
const tvStatus = document.getElementById("tv-status");

function updateTVScreen() {
  if (!tvTrackTitle || !tvChannel || !tvStatus || !bgmPlayBtn) return;
  tvTrackTitle.textContent = playlist[currentTrack].title;
  tvChannel.textContent = `CH.0${currentTrack + 1}`;

  if (bgm.paused) {
    tvStatus.textContent = "PAUSED";
    tvStatus.classList.remove("playing");
    bgmPlayBtn.textContent = "▶ PLAY";
  } else {
    tvStatus.textContent = "PLAYING";
    tvStatus.classList.add("playing");
    bgmPlayBtn.textContent = "⏸ PAUSE";
  }
}

function loadTrack(index, autoPlay = true) {
  currentTrack = index;
  bgm.src = playlist[currentTrack].src;

  if (autoPlay) {
    bgm
      .play()
      .then(() => updateTVScreen())
      .catch(() => updateTVScreen());
  } else {
    updateTVScreen();
  }
}

if (bgmPlayBtn) {
  bgmPlayBtn.addEventListener("click", () => {
    playSFX(sfxSelect);
    if (bgm.paused) {
      bgm.play().then(() => updateTVScreen());
    } else {
      bgm.pause();
      updateTVScreen();
    }
  });
}

if (bgmNextBtn) {
  bgmNextBtn.addEventListener("click", () => {
    playSFX(sfxHover);
    const nextTrack = (currentTrack + 1) % playlist.length;
    loadTrack(nextTrack, true);
  });
}

if (bgmPrevBtn) {
  bgmPrevBtn.addEventListener("click", () => {
    playSFX(sfxHover);
    const prevTrack = (currentTrack - 1 + playlist.length) % playlist.length;
    loadTrack(prevTrack, true);
  });
}

bgm.addEventListener("ended", () => {
  const nextTrack = (currentTrack + 1) % playlist.length;
  loadTrack(nextTrack, true);
});

// LÓGICA DEL MODO TV WORLD
const tvModeBtn = document.getElementById("tv-mode-btn");

if (tvModeBtn) {
  tvModeBtn.addEventListener("mouseenter", () => playSFX(sfxHover));
  tvModeBtn.addEventListener("click", () => {
    playSFX(sfxSelect);

    switchView(() => {
      document.body.classList.toggle("tv-world-mode");

      if (document.body.classList.contains("tv-world-mode")) {
        tvModeBtn.textContent = "REAL WORLD";
      } else {
        tvModeBtn.textContent = "TV WORLD";
      }
    });
  });
}

// =========================================
// 9. INICIALIZACIÓN
// =========================================
document.addEventListener("DOMContentLoaded", () => {
  renderGrid();
  updateTVScreen();
});