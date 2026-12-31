// ==========================================
// CONFIGURACIÓN DE TU WEB (Cámbiala a tu gusto)
// ==========================================
const CONFIG = {
  watermark: "VisteATrump.com", // Pon aquí tu dominio o @usuario
  baseImageSrc: "trump-base.png"
};

// ==========================================
// CATÁLOGO DE PRENDAS Y FONDOS
// Puedes reemplazar el "svg" de cualquier prenda por:
// img: "img/vestido-rosa.png" (PNG transparente 1000x1250)
// ==========================================
const CATALOG = {
  outfit: [
    { id: "none", name: "En Calzones", emoji: "🩳", quote: "¡Un físico tremendo, los doctores nunca vieron algo igual! 10/10" },
    {
      id: "princess",
      name: "Princesa Rosa",
      emoji: "👗",
      quote: "¡El vestido rosa más elegante de la historia! Disney me llamó, créeme. 10/10",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M375 510 Q500 560 625 510 L610 660 L390 660 Z" fill="#ff70a6"/>
          <path d="M390 655 L610 655 L735 955 Q500 1010 265 955 Z" fill="#ff8cc6"/>
          <path d="M390 655 Q500 715 610 655" fill="none" stroke="#ffd23f" stroke-width="16"/>
          <circle cx="500" cy="685" r="26" fill="#ffd23f"/>
          <path d="M365 515 Q325 545 350 585 Q385 575 395 540 Z" fill="#ff99cc"/>
          <path d="M635 515 Q675 545 650 585 Q615 575 605 540 Z" fill="#ff99cc"/>
        </g>
        <path d="M350 510 L650 510 L755 970 Q500 1030 245 970 Z" fill="none" stroke="#ffffff" stroke-width="6" stroke-dasharray="16 12"/>
      </svg>`
    },
    {
      id: "tutu",
      name: "Bailarina",
      emoji: "🩰",
      quote: "¡Qué flexibilidad! Nadie baila el Lago de los Cisnes mejor que yo. 11/10",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M390 525 L610 525 L595 725 L405 725 Z" fill="#ff5d8f"/>
          <path d="M340 725 Q500 680 660 725 L750 845 Q650 890 570 855 Q500 895 430 855 Q350 890 250 845 Z" fill="#ffb3c6"/>
          <path d="M405 725 Q500 760 595 725" fill="none" stroke="#ffffff" stroke-width="14"/>
        </g>
      </svg>`
    },
    {
      id: "superhero",
      name: "Súper Trump",
      emoji: "🦸",
      quote: "¡Voy a construir el mejor traje de superhéroe y los villanos lo van a pagar! 10/10",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M360 520 L640 520 L625 835 L375 835 Z" fill="#0077b6"/>
          <polygon points="500,565 570,615 540,685 460,685 430,615" fill="#ffd23f"/>
          <text x="500" y="655" text-anchor="middle" font-family="Bangers, sans-serif" font-size="80" fill="#e63946" stroke="#1e1e24" stroke-width="4">T</text>
          <rect x="370" y="750" width="260" height="45" rx="10" fill="#ffd23f"/>
          <path d="M372 795 L628 795 L615 885 L500 915 L385 885 Z" fill="#e63946"/>
        </g>
      </svg>`
    },
    {
      id: "pajama",
      name: "Pijama Patitos",
      emoji: "🐤",
      quote: "¡Duermo tremendo, mejor que nadie! Estos patitos son de primera clase. 9.5/10",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M350 515 L650 515 L640 940 L520 940 L500 845 L480 940 L360 940 Z" fill="#a2d2ff"/>
          <line x1="500" y1="515" x2="500" y2="845" stroke="#1e1e24" stroke-width="8"/>
          <circle cx="430" cy="620" r="22" fill="#ffd23f"/>
          <circle cx="570" cy="670" r="22" fill="#ffd23f"/>
          <circle cx="435" cy="770" r="22" fill="#ffd23f"/>
          <circle cx="565" cy="830" r="22" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "king",
      name: "Túnica Real",
      emoji: "👑",
      quote: "¡Mucha gente dice que debería usar esta túnica todos los días! 10/10",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M335 510 L665 510 L700 960 L300 960 Z" fill="#d90429"/>
          <rect x="455" y="510" width="90" height="450" fill="#ffffff"/>
          <circle cx="500" cy="590" r="10" fill="#1e1e24"/>
          <circle cx="500" cy="690" r="10" fill="#1e1e24"/>
          <circle cx="500" cy="790" r="10" fill="#1e1e24"/>
          <circle cx="500" cy="890" r="10" fill="#1e1e24"/>
          <path d="M325 510 Q500 570 675 510 L655 570 Q500 620 345 570 Z" fill="#ffffff"/>
        </g>
      </svg>`
    }
  ],

  head: [
    { id: "none", name: "Sin Sombrero", emoji: "🚫" },
    {
      id: "crown",
      name: "Corona de Oro",
      emoji: "👑",
      quote: "¡Oro puro de 24 quilates! La corona más brillante que hayas visto.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <polygon points="365,255 340,125 435,185 500,95 565,185 660,125 635,255" fill="#ffd23f"/>
          <rect x="360" y="240" width="280" height="32" rx="10" fill="#f4a261"/>
          <circle cx="500" cy="195" r="16" fill="#e63946"/>
          <circle cx="420" cy="215" r="13" fill="#00b4d8"/>
          <circle cx="580" cy="215" r="13" fill="#00b4d8"/>
        </g>
      </svg>`
    },
    {
      id: "cowboy",
      name: "Vaquero",
      emoji: "🤠",
      quote: "¡Yeehaw! Texas me ama, nadie lleva un sombrero así.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M360 225 Q395 110 500 140 Q605 110 640 225 Z" fill="#b5651d"/>
          <path d="M235 215 Q500 285 765 215 Q740 275 500 285 Q260 275 235 215 Z" fill="#9c4a1a"/>
          <rect x="368" y="205" width="264" height="24" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "bow",
      name: "Moño Gigante",
      emoji: "🎀",
      quote: "¡Coqueto, fabuloso y absolutamente enorme! Fake News dirán que es falso.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M500 195 L340 110 Q310 195 345 265 Z" fill="#ff4d6d"/>
          <path d="M500 195 L660 110 Q690 195 655 265 Z" fill="#ff4d6d"/>
          <circle cx="500" cy="195" r="36" fill="#ff758f"/>
        </g>
      </svg>`
    },
    {
      id: "bunny",
      name: "Orejas Conejo",
      emoji: "🐰",
      quote: "¡Las orejas más suaves de Pascua! Todos están hablando de ellas.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <ellipse cx="425" cy="135" rx="38" ry="105" transform="rotate(-14 425 135)" fill="#ffffff"/>
          <ellipse cx="425" cy="140" rx="18" ry="70" transform="rotate(-14 425 140)" fill="#ffb3c6"/>
          <ellipse cx="575" cy="135" rx="38" ry="105" transform="rotate(14 575 135)" fill="#ffffff"/>
          <ellipse cx="575" cy="140" rx="18" ry="70" transform="rotate(14 575 140)" fill="#ffb3c6"/>
        </g>
      </svg>`
    },
    {
      id: "party",
      name: "Gorro Fiesta",
      emoji: "🥳",
      quote: "¡Esta fiesta va a ser histórica, la más grande jamás vista!",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <polygon points="410,230 500,60 590,230" fill="#8338ec"/>
          <circle cx="500" cy="58" r="24" fill="#ffd23f"/>
          <circle cx="480" cy="150" r="14" fill="#ff006e"/>
          <circle cx="530" cy="185" r="14" fill="#3a86ff"/>
          <circle cx="460" cy="200" r="12" fill="#ffd23f"/>
        </g>
      </svg>`
    }
  ],

  acc: [
    { id: "none", name: "Sin Extras", emoji: "🚫" },
    {
      id: "thug",
      name: "Gafas Thug Life",
      emoji: "🕶️",
      quote: "¡Demasiado estilo para los medios! Un trato cerrado con gafas puestas.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g fill="#111111">
          <rect x="378" y="340" width="244" height="22"/>
          <rect x="394" y="362" width="90" height="40"/>
          <rect x="516" y="362" width="90" height="40"/>
          <rect x="410" y="368" width="16" height="10" fill="#ffffff"/>
          <rect x="432" y="378" width="16" height="10" fill="#ffffff"/>
          <rect x="532" y="368" width="16" height="10" fill="#ffffff"/>
          <rect x="554" y="378" width="16" height="10" fill="#ffffff"/>
        </g>
      </svg>`
    },
    {
      id: "wings",
      name: "Alas de Hada",
      emoji: "🧚",
      target: "back",
      quote: "¡Soy el hada madrina más exitosa de todos los tiempos!",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round" opacity="0.92">
          <path d="M460 600 Q150 380 140 590 Q140 730 430 690 Z" fill="#bde0fe"/>
          <path d="M540 600 Q850 380 860 590 Q860 730 570 690 Z" fill="#bde0fe"/>
          <path d="M450 690 Q210 730 230 860 Q320 910 460 750 Z" fill="#ffc8dd"/>
          <path d="M550 690 Q790 730 770 860 Q680 910 540 750 Z" fill="#ffc8dd"/>
        </g>
      </svg>`
    },
    {
      id: "bling",
      name: "Cadena de Oro",
      emoji: "⛓️",
      quote: "¡Puro lujo! Millones y millones en estilo.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="8" stroke-linejoin="round">
          <path d="M415 510 Q500 660 585 510" fill="none" stroke="#ffd23f" stroke-width="22" stroke-dasharray="18 10"/>
          <circle cx="500" cy="615" r="42" fill="#ffd23f"/>
          <text x="500" y="636" text-anchor="middle" font-family="Bangers, sans-serif" font-size="60" fill="#1e1e24">$</text>
        </g>
      </svg>`
    },
    {
      id: "mustache",
      name: "Bigote Villano",
      emoji: "🥸",
      quote: "¡Con este bigote nadie me reconoce en la cumbre!",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <path d="M500 422 Q455 395 405 425 Q380 440 370 415 Q385 462 435 450 Q475 445 500 436 Q525 445 565 450 Q615 462 630 415 Q620 440 595 425 Q545 395 500 422 Z" fill="#2b2d42" stroke="#1e1e24" stroke-width="6"/>
      </svg>`
    },
    {
      id: "wand",
      name: "Varita Mágica",
      emoji: "🪄",
      quote: "¡Bibidi-babidi-boom! Acabo de hacer magia con la economía.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="9" stroke-linejoin="round">
          <line x1="760" y1="870" x2="875" y2="610" stroke="#ff70a6" stroke-width="18" stroke-linecap="round"/>
          <polygon points="880,550 898,595 945,595 908,625 922,670 880,642 838,670 852,625 815,595 862,595" fill="#ffd23f"/>
        </g>
      </svg>`
    }
  ],

  bg: [
    { id: "bg-grid", name: "Cuadrícula", emoji: "📐", canvasBg: "#d9f0ee" },
    { id: "bg-pink", name: "Pasarela Rosa", emoji: "💖", canvasBg: "#ff99cc" },
    { id: "bg-stage", name: "Show TV", emoji: "🌟", canvasBg: "#ffbe0b" },
    { id: "bg-space", name: "Espacio", emoji: "🚀", canvasBg: "#1b0b3b" },
    { id: "bg-beach", name: "Playa", emoji: "🏖️", canvasBg: "#4cc9f0" }
  ]
};

// ==========================================
// ESTADO DEL JUEGO
// ==========================================
const state = {
  cat: "outfit",
  outfit: "none",
  head: "none",
  acc: "none",
  bg: "bg-grid",
  soundOn: true
};

// Referencias DOM
const itemsGrid = document.getElementById("itemsGrid");
const stageCard = document.getElementById("stageCard");
const quoteBubble = document.getElementById("quoteBubble");
const baseDollImg = document.getElementById("baseDollImg");
const missingImgBanner = document.getElementById("missingImgBanner");
const localImgInput = document.getElementById("localImgInput");

const layers = {
  back: document.getElementById("layerBack"),
  outfit: document.getElementById("layerOutfit"),
  head: document.getElementById("layerHead"),
  acc: document.getElementById("layerAcc")
};

// ==========================================
// SONIDO SINTETIZADO (Web Audio API)
// ==========================================
let audioCtx = null;
function playPop(freq = 520) {
  if (!state.soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, audioCtx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.11);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.11);
  } catch (_) {}
}

// ==========================================
// CARGA DE IMAGEN BASE Y FALLBACK
// ==========================================
baseDollImg.src = CONFIG.baseImageSrc;
baseDollImg.onerror = () => {
  missingImgBanner.classList.remove("hidden");
};
baseDollImg.onload = () => {
  missingImgBanner.classList.add("hidden");
};

localImgInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    baseDollImg.src = ev.target.result;
  };
  reader.readAsDataURL(file);
});

// ==========================================
// RENDERIZADO DEL ARMARIO Y CAPAS
// ==========================================
function renderItems() {
  const list = CATALOG[state.cat];
  itemsGrid.innerHTML = "";

  list.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "item-card" + (state[state.cat] === item.id ? " selected" : "");
    btn.innerHTML = `
      <span class="item-emoji">${item.emoji}</span>
      <span class="item-name">${item.name}</span>
    `;
    btn.addEventListener("click", () => selectItem(state.cat, item.id));
    itemsGrid.appendChild(btn);
  });
}

function getItem(cat, id) {
  return CATALOG[cat].find((x) => x.id === id);
}

function renderLayerContent(container, item) {
  container.innerHTML = "";
  if (!item || item.id === "none") return;
  if (item.img) {
    const img = document.createElement("img");
    img.src = item.img;
    img.className = "item-png";
    container.appendChild(img);
  } else if (item.svg) {
    container.innerHTML = item.svg;
  }
}

function updateStage(lastSelectedItem) {
  // Fondo
  stageCard.className = `stage-card ${state.bg}`;

  // Limpiar capas
  layers.back.innerHTML = "";
  layers.outfit.innerHTML = "";
  layers.head.innerHTML = "";
  layers.acc.innerHTML = "";

  const outfitItem = getItem("outfit", state.outfit);
  const headItem = getItem("head", state.head);
  const accItem = getItem("acc", state.acc);

  renderLayerContent(layers.outfit, outfitItem);
  renderLayerContent(layers.head, headItem);
  if (accItem && accItem.target === "back") {
    renderLayerContent(layers.back, accItem);
  } else {
    renderLayerContent(layers.acc, accItem);
  }

  // Frase graciosa
  const quote =
    (lastSelectedItem && lastSelectedItem.quote) ||
    (outfitItem && outfitItem.quote) ||
    "¡Un look tremendo, el mejor de toda la historia! 10/10";
  quoteBubble.textContent = `"${quote}"`;
  quoteBubble.classList.remove("pop");
  void quoteBubble.offsetWidth;
  quoteBubble.classList.add("pop");
}

function selectItem(cat, id) {
  state[cat] = id;
  playPop(cat === "bg" ? 420 : 560);
  renderItems();
  updateStage(getItem(cat, id));
}

// Pestañas
document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    state.cat = tab.dataset.cat;
    playPop(460);
    renderItems();
  });
});

// Botón Sorpréndeme
document.getElementById("btnRandom").addEventListener("click", () => {
  const pick = (arr, skipFirst = false) => {
    const start = skipFirst ? 1 : 0;
    return arr[start + Math.floor(Math.random() * (arr.length - start))].id;
  };
  state.outfit = pick(CATALOG.outfit, true);
  state.head = pick(CATALOG.head, false);
  state.acc = pick(CATALOG.acc, false);
  state.bg = pick(CATALOG.bg, false);
  playPop(680);
  renderItems();
  updateStage(getItem("outfit", state.outfit));
});

// Botón Limpiar
document.getElementById("btnReset").addEventListener("click", () => {
  state.outfit = "none";
  state.head = "none";
  state.acc = "none";
  state.bg = "bg-grid";
  playPop(340);
  renderItems();
  updateStage(getItem("outfit", "none"));
});

// Sonido On/Off
const btnSound = document.getElementById("btnSound");
btnSound.addEventListener("click", () => {
  state.soundOn = !state.soundOn;
  btnSound.textContent = state.soundOn ? "🔊" : "🔇";
});

// ==========================================
// EXPORTACIÓN A PNG CON MARCA DE AGUA
// ==========================================
const exportModal = document.getElementById("exportModal");
const exportPreview = document.getElementById("exportPreview");
const btnDownload = document.getElementById("btnDownload");
const btnNativeShare = document.getElementById("btnNativeShare");
const canvas = document.getElementById("exportCanvas");
const ctx = canvas.getContext("2d");

let lastBlob = null;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function drawSvgOrImg(item) {
  if (!item || item.id === "none") return;
  let src = item.img;
  if (!src && item.svg) {
    const encoded = encodeURIComponent(item.svg);
    src = `data:image/svg+xml;charset=utf-8,${encoded}`;
  }
  if (!src) return;
  const img = await loadImage(src);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
}

function drawRoundedRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.closePath();
}

function wrapText(text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  let cy = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, cy);
      line = words[n] + " ";
      cy += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, cy);
}

async function generateExportImage() {
  const W = canvas.width;
  const H = canvas.height;
  const bgObj = getItem("bg", state.bg);

  // 1. Fondo
  ctx.fillStyle = bgObj ? bgObj.canvasBg : "#d9f0ee";
  ctx.fillRect(0, 0, W, H);

  if (state.bg === "bg-grid") {
    ctx.strokeStyle = "#b4dcd8";
    ctx.lineWidth = 3;
    for (let x = 0; x < W; x += 54) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 54) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  }

  // 2. Accesorios traseros (ej. alas)
  const accItem = getItem("acc", state.acc);
  if (accItem && accItem.target === "back") {
    await drawSvgOrImg(accItem);
  }

  // 3. Personaje base
  if (baseDollImg.complete && baseDollImg.naturalWidth > 0) {
    const ratio = Math.min(W / baseDollImg.naturalWidth, H / baseDollImg.naturalHeight);
    const dw = baseDollImg.naturalWidth * ratio;
    const dh = baseDollImg.naturalHeight * ratio;
    ctx.drawImage(baseDollImg, (W - dw) / 2, (H - dh) / 2, dw, dh);
  }

  // 4. Ropa, cabeza y accesorios frontales
  await drawSvgOrImg(getItem("outfit", state.outfit));
  await drawSvgOrImg(getItem("head", state.head));
  if (accItem && accItem.target !== "back") {
    await drawSvgOrImg(accItem);
  }

  // 5. Globo de frase arriba
  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#1e1e24";
  ctx.lineWidth = 8;
  drawRoundedRect(70, 36, W - 140, 128, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#1e1e24";
  ctx.font = "bold 32px Fredoka, sans-serif";
  ctx.textAlign = "center";
  wrapText(quoteBubble.textContent, W / 2, 86, W - 200, 42);

  // 6. Marca de agua en esquina inferior
  ctx.fillStyle = "#ffd23f";
  ctx.strokeStyle = "#1e1e24";
  ctx.lineWidth = 6;
  drawRoundedRect(W - 390, H - 92, 354, 62, 16);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#1e1e24";
  ctx.font = "bold 30px Fredoka, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`★ ${CONFIG.watermark}`, W - 213, H - 51);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}

document.getElementById("btnShare").addEventListener("click", async () => {
  playPop(620);
  try {
    lastBlob = await generateExportImage();
    const url = URL.createObjectURL(lastBlob);
    exportPreview.src = url;
    btnDownload.href = url;
    exportModal.classList.remove("hidden");
  } catch (err) {
    alert("Para exportar la imagen sin restricciones del navegador, abre la web desde GitHub Pages (https://).");
  }
});

btnNativeShare.addEventListener("click", async () => {
  if (!lastBlob) return;
  const file = new File([lastBlob], "viste-a-trump.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: "¡Viste a Trump!",
        text: "Mira el atuendo que le puse 😂 Pruébalo tú también:",
        files: [file]
      });
    } catch (_) {}
  } else {
    btnDownload.click();
  }
});

document.getElementById("closeModal").addEventListener("click", () => {
  exportModal.classList.add("hidden");
});

exportModal.addEventListener("click", (e) => {
  if (e.target === exportModal) exportModal.classList.add("hidden");
});

// Inicialización
renderItems();
updateStage(getItem("outfit", "none"));
