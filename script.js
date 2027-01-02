// ==========================================
// CONFIGURACIÓN DE TU WEB (Cámbiala a tu gusto)
// ==========================================
const CONFIG = {
  watermark: "visteatrump.com", // Pon aquí tu dominio o @usuario
  baseImageSrc: "trump-base.webp",
  slapImageSrc: "trump-bofetada.webp", // Imagen de Trump recibiendo la bofetada
  slapDurationMs: 950 // Tiempo que dura la cara de golpeado (en milisegundos)
};

// Frases graciosas al recibir una bofetada
const SLAP_QUOTES = [
  "¡Auch! ¡Eso fue un golpe ilegal, y me dolió!",
  "¡Tremenda bofetada! ¡Voy a demandar a esa mano!",
  "¡Nadie aguanta una bofetada mejor que yo, créeme!",
  "¡PAF! ¡Eso dolió más que las encuestas!",
  "¡Oye! ¡Cuidado con el peinado, vale millones!",
  "¡Un golpe terrible, pegas como una niña!"
];

// ==========================================
// CATÁLOGO AMPLIADO DE PRENDAS, ACCESORIOS Y FONDOS
// Para usar tus imágenes con fondo transparente en cualquier prenda,
// borra su "svg" y pon: img: "ropa/archivo.webp", x: 50, y: 65, w: 60
// ==========================================
const CATALOG = {
  outfit: [
    { id: "none", name: "En Calzones", emoji: "🩳", quote: "¡Un físico tremendo, los doctores nunca vieron algo igual! 10/10" },
    {
      id: "princess",
      name: "Princesa Rosa",
      emoji: "👗",
      quote: "¡El vestido rosa más elegante de la historia! Disney me llamó, créeme. 10/10",
      // Ejemplo cuando subas tu imagen:
      img: "ropa/vestido-princesa.webp", x: 50, y: 49, w: 86,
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
      id: "bride",
      name: "Novia de Lujo",
      emoji: "👰",
      quote: "¡La boda del siglo! Nadie luce el blanco mejor que yo, todos lloraron. 10/10",
      img: "ropa/novia.webp", x: 50, y: 49, w: 88,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M375 520 Q435 555 500 520 Q565 555 625 520 L605 680 L395 680 Z" fill="#ffffff"/>
          <path d="M395 680 L605 680 L765 995 Q500 1055 235 995 Z" fill="#f8fafc"/>
          <path d="M395 680 Q500 725 605 680" fill="none" stroke="#ffd23f" stroke-width="14"/>
          <path d="M310 920 Q500 975 690 920" fill="none" stroke="#cbd5e1" stroke-width="8" stroke-dasharray="16 12"/>
        </g>
      </svg>`
    },
    {
      id: "tutu",
      name: "Bailarina",
      emoji: "🩰",
      quote: "¡Qué flexibilidad! Nadie baila el Lago de los Cisnes mejor que yo. 11/10",
      img: "ropa/bailarina.webp", x: 50, y: 49, w: 90,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M390 525 L610 525 L595 725 L405 725 Z" fill="#ff5d8f"/>
          <path d="M340 725 Q500 680 660 725 L750 845 Q650 890 570 855 Q500 895 430 855 Q350 890 250 845 Z" fill="#ffb3c6"/>
          <path d="M405 725 Q500 760 595 725" fill="none" stroke="#ffffff" stroke-width="14"/>
        </g>
      </svg>`
    },
    {
      id: "mermaid",
      name: "Sirena Glam",
      emoji: "🧜",
      quote: "¡Bajo el mar todo es enorme! Las escamas más brillantes del océano. 10/10",
      img: "ropa/sirena.webp", x: 50, y: 49, w: 96,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <ellipse cx="430" cy="595" rx="52" ry="42" fill="#c77dff"/>
          <ellipse cx="570" cy="595" rx="52" ry="42" fill="#c77dff"/>
          <line x1="482" y1="595" x2="518" y2="595" stroke="#c77dff" stroke-width="14"/>
          <path d="M365 740 Q500 715 635 740 L605 970 Q500 1015 395 970 Z" fill="#06d6a0"/>
          <path d="M415 965 Q300 1020 275 1110 Q410 1085 500 1015 Q590 1085 725 1110 Q700 1020 585 965 Z" fill="#118ab2"/>
          <path d="M410 810 Q455 835 500 810 Q545 835 590 810" fill="none" stroke="#049a73" stroke-width="8"/>
          <path d="M420 880 Q460 905 500 880 Q540 905 580 880" fill="none" stroke="#049a73" stroke-width="8"/>
        </g>
      </svg>`
    },
    {
      id: "bikini",
      name: "Bikini Tropical",
      emoji: "👙",
      quote: "¡Listo para Mar-a-Lago! El bronceado más envidiado del planeta. 10/10",
      img: "ropa/bikini.webp", x: 50, y: 50, w: 93,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="9" stroke-linejoin="round">
          <line x1="360" y1="600" x2="640" y2="600" stroke="#ff006e" stroke-width="12"/>
          <polygon points="375,620 435,540 485,620" fill="#ff006e"/>
          <polygon points="515,620 565,540 625,620" fill="#ff006e"/>
          <polygon points="355,755 645,755 545,895 455,895" fill="#ff006e"/>
          <circle cx="435" cy="595" r="10" fill="#ffd23f" stroke="none"/>
          <circle cx="565" cy="595" r="10" fill="#ffd23f" stroke="none"/>
        </g>
      </svg>`
    },
    {
      id: "superhero",
      name: "Súper Trump",
      emoji: "🦸",
      quote: "¡Voy a construir el mejor traje de superhéroe y los villanos lo van a pagar! 10/10",
      img: "ropa/super.webp", x: 50, y: 49, w: 94,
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
      id: "hotdog",
      name: "Disfraz Hot Dog",
      emoji: "🌭",
      quote: "¡El hot dog más grande y delicioso de Nueva York, garantizado! 10/10",
      img: "ropa/hot.webp", x: 50, y: 50, w: 92,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <rect x="315" y="490" width="370" height="460" rx="145" fill="#f4a261"/>
          <rect x="375" y="470" width="250" height="500" rx="110" fill="#d62828"/>
          <path d="M460 515 Q540 560 460 605 Q540 650 460 695 Q540 740 460 785 Q540 830 460 875 Q540 915 470 940" fill="none" stroke="#ffd23f" stroke-width="24" stroke-linecap="round"/>
        </g>
      </svg>`
    },
    {
      id: "banana",
      name: "Disfraz Banana",
      emoji: "🍌",
      quote: "¡Puro potasio de primera clase! Todo el mundo se vuelve loco con este look. 10/10",
      img: "ropa/banana.webp", x: 50, y: 50, w: 92,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M380 485 Q640 540 655 770 Q640 960 400 995 Q320 820 355 620 Z" fill="#ffe135"/>
          <path d="M415 510 Q560 600 540 945" fill="none" stroke="#f4c430" stroke-width="12"/>
          <rect x="365" y="465" width="46" height="32" rx="8" fill="#6b4226"/>
        </g>
      </svg>`
    },
    {
      id: "cheerleader",
      name: "Porrista",
      emoji: "📣",
      quote: "¡Dame una T! ¡Nadie anima una multitud mejor que yo! 10/10",
      img: "ropa/porrista.webp", x: 50, y: 50, w: 92,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M380 520 L620 520 L605 735 L395 735 Z" fill="#e63946"/>
          <polygon points="380,520 500,610 620,520" fill="#ffffff"/>
          <text x="500" y="695" text-anchor="middle" font-family="Bangers, sans-serif" font-size="78" fill="#ffffff" stroke="#1e1e24" stroke-width="4">USA</text>
          <path d="M395 735 L605 735 L685 900 L315 900 Z" fill="#1d3557"/>
          <line x1="455" y1="735" x2="425" y2="900" stroke="#ffffff" stroke-width="12"/>
          <line x1="545" y1="735" x2="575" y2="900" stroke="#ffffff" stroke-width="12"/>
        </g>
      </svg>`
    },
    {
      id: "astronaut",
      name: "Astronauta",
      emoji: "👩‍🚀",
      quote: "¡Vamos a Marte y será tremendo! La Fuerza Espacial luce increíble. 10/10",
      img: "ropa/astronauta.webp", x: 50, y: 50, w: 94,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M335 510 L665 510 L660 950 L535 950 L500 845 L465 950 L340 950 Z" fill="#f1f5f9"/>
          <rect x="425" y="575" width="150" height="105" rx="14" fill="#cbd5e1"/>
          <circle cx="465" cy="625" r="16" fill="#e63946"/>
          <circle cx="510" cy="625" r="16" fill="#06d6a0"/>
          <circle cx="550" cy="625" r="12" fill="#ffd23f"/>
          <rect x="345" y="750" width="310" height="40" fill="#1d3557"/>
        </g>
      </svg>`
    },
    {
      id: "hawaiian",
      name: "Camisa Hawaiana",
      emoji: "🌺",
      quote: "¡Vacaciones de lujo! Las flores más tropicales que hayas visto. 9.8/10",
      img: "ropa/hawaiana.webp", x: 50, y: 49, w: 91,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M345 515 L655 515 L645 815 L355 815 Z" fill="#00b4d8"/>
          <line x1="500" y1="515" x2="500" y2="815" stroke="#1e1e24" stroke-width="8"/>
          <circle cx="420" cy="610" r="28" fill="#ff006e"/>
          <circle cx="420" cy="610" r="10" fill="#ffd23f"/>
          <circle cx="580" cy="650" r="30" fill="#ffbe0b"/>
          <circle cx="580" cy="650" r="10" fill="#ff006e"/>
          <circle cx="430" cy="740" r="26" fill="#06d6a0"/>
          <circle cx="575" cy="755" r="24" fill="#ff006e"/>
        </g>
      </svg>`
    },
    {
      id: "pajama",
      name: "Pijama Pollitos",
      emoji: "🐤",
      quote: "¡Duermo tremendo, mejor que nadie! Estos patitos son de primera clase. 9.5/10",
      img: "ropa/patitos.webp", x: 50, y: 49, w: 91,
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
      img: "ropa/tunica.webp", x: 50, y: 49, w: 86,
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
    },
    {
      id: "toga",
      name: "Emperador Romano",
      emoji: "🏛️",
      quote: "¡Julio César era bueno, pero mi toga es mucho más grande! 10/10",
      img: "ropa/emperador.webp", x: 50, y: 49, w: 86,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M365 515 L635 590 L660 955 L340 955 Z" fill="#ffffff"/>
          <path d="M365 515 L445 515 L645 775 L585 835 Z" fill="#d90429"/>
          <line x1="355" y1="910" x2="645" y2="910" stroke="#ffd23f" stroke-width="18"/>
        </g>
      </svg>`
    },
    {
      id: "disco",
      name: "Fiebre Disco",
      emoji: "🕺",
      quote: "¡Nadie baila YMCA con más ritmo que yo! Puro brillo setentero. 10/10",
      img: "ropa/discoteca.webp", x: 50, y: 49, w: 91,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M355 515 L645 515 L630 820 L370 820 Z" fill="#9b5de5"/>
          <polygon points="420,515 500,645 580,515" fill="#ffd23f"/>
          <path d="M370 800 L630 800 L685 985 L520 985 L500 875 L480 985 L315 985 Z" fill="#f15bb5"/>
          <rect x="370" y="775" width="260" height="36" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "prison",
      name: "Traje de Prisión",
      emoji: "💣",
      quote: "¡Las rayas verticales estilizan muchísimo! Fake News dicen otra cosa. 9/10",
      img: "ropa/prision.webp", x: 50, y: 50, w: 91,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M350 515 L650 515 L640 940 L520 940 L500 845 L480 940 L360 940 Z" fill="#ffffff"/>
          <rect x="355" y="555" width="290" height="36" fill="#1e1e24"/>
          <rect x="355" y="635" width="290" height="36" fill="#1e1e24"/>
          <rect x="355" y="715" width="290" height="36" fill="#1e1e24"/>
          <rect x="355" y="795" width="290" height="36" fill="#1e1e24"/>
          <rect x="360" y="875" width="120" height="34" fill="#1e1e24"/>
          <rect x="520" y="875" width="120" height="34" fill="#1e1e24"/>
        </g>
      </svg>`
    },
    {
      id: "cowboy_suit",
      name: "Chaleco Vaquero",
      emoji: "🤠",
      quote: "¡El sheriff más elegante del Oeste! Puro cuero de primera. 10/10",
      img: "ropa/chaleco.webp", x: 50, y: 50, w: 91,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M360 515 L640 515 L630 780 L370 780 Z" fill="#e63946"/>
          <path d="M360 515 L455 515 L455 780 L370 780 Z" fill="#8d5524"/>
          <path d="M545 515 L640 515 L630 780 L545 780 Z" fill="#8d5524"/>
          <polygon points="415,595 424,615 445,615 428,628 434,648 415,636 396,648 402,628 385,615 406,615" fill="#ffd23f"/>
          <path d="M370 780 L630 780 L620 945 L515 945 L500 855 L485 945 L380 945 Z" fill="#1d3557"/>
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
      img: "cabeza/corona.webp", x: 50, y: 38, w: 75,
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
      id: "tiara",
      name: "Tiara Princesa",
      emoji: "💎",
      quote: "¡Diamantes enormes! La tiara más brillante del palacio.",
      img: "cabeza/tiara.webp", x: 50, y: 38, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="9" stroke-linejoin="round">
          <path d="M360 250 Q500 120 640 250 Q500 220 360 250 Z" fill="#e0fbfc"/>
          <polygon points="500,125 535,190 500,225 465,190" fill="#ff70a6"/>
          <circle cx="420" cy="215" r="14" fill="#90e0ef"/>
          <circle cx="580" cy="215" r="14" fill="#90e0ef"/>
        </g>
      </svg>`
    },
    {
      id: "mariachi",
      name: "Sombrero Charro",
      emoji: "🇲🇽",
      quote: "¡Ándale! Un sombrero enorme, tremendo, el mejor de Guadalajara.",
      img: "cabeza/charro.webp", x: 50, y: 41, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M375 230 Q500 50 625 230 Z" fill="#1e1e24"/>
          <path d="M165 215 Q500 320 835 215 Q790 290 500 300 Q210 290 165 215 Z" fill="#d90429"/>
          <path d="M220 245 Q500 300 780 245" fill="none" stroke="#ffd23f" stroke-width="16" stroke-dasharray="18 14"/>
        </g>
      </svg>`
    },
    {
      id: "cowboy",
      name: "Vaquero",
      emoji: "🤠",
      quote: "¡Yeehaw! Texas me ama, nadie lleva un sombrero así.",
      img: "cabeza/vaquero1.webp", x: 50, y: 42, w: 78,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M360 225 Q395 110 500 140 Q605 110 640 225 Z" fill="#b5651d"/>
          <path d="M235 215 Q500 285 765 215 Q740 275 500 285 Q260 275 235 215 Z" fill="#9c4a1a"/>
          <rect x="368" y="205" width="264" height="24" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "pirate",
      name: "Pirata",
      emoji: "🏴‍☠️",
      quote: "¡Arrr! El capitán más rico de los siete mares.",
      img: "cabeza/pirata.webp", x: 50, y: 40, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M240 245 Q500 60 760 245 Q610 275 500 250 Q390 275 240 245 Z" fill="#2b2d42"/>
          <circle cx="500" cy="185" r="30" fill="#ffffff"/>
          <circle cx="489" cy="180" r="6" fill="#1e1e24" stroke="none"/>
          <circle cx="511" cy="180" r="6" fill="#1e1e24" stroke="none"/>
          <line x1="455" y1="225" x2="545" y2="200" stroke="#ffffff" stroke-width="10"/>
          <line x1="455" y1="200" x2="545" y2="225" stroke="#ffffff" stroke-width="10"/>
        </g>
      </svg>`
    },
    {
      id: "chef",
      name: "Gorro de Chef",
      emoji: "👨‍🍳",
      quote: "¡Cocino las mejores hamburguesas! Michelin me rogó por cinco estrellas.",
      img: "cabeza/chef.webp", x: 50, y: 38, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M365 245 L365 185 Q310 140 365 95 Q425 45 500 85 Q575 45 635 95 Q690 140 635 185 L635 245 Z" fill="#ffffff"/>
          <rect x="365" y="215" width="270" height="36" fill="#f1f5f9"/>
        </g>
      </svg>`
    },
    {
      id: "viking",
      name: "Casco Vikingo",
      emoji: "⚔️",
      quote: "¡Valhalla va a ser increíble! Los cuernos más fuertes del norte.",
      img: "cabeza/vikingo.webp", x: 50, y: 39, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M355 245 Q355 110 500 110 Q645 110 645 245 Z" fill="#94a3b8"/>
          <path d="M365 205 Q250 180 230 95 Q295 140 375 160 Z" fill="#fef3c7"/>
          <path d="M635 205 Q750 180 770 95 Q705 140 625 160 Z" fill="#fef3c7"/>
          <rect x="350" y="220" width="300" height="30" rx="8" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "bow",
      name: "Moño Gigante",
      emoji: "🎀",
      quote: "¡Coqueto, fabuloso y absolutamente enorme! Fake News dirán que es falso.",
      img: "cabeza/lazo.webp", x: 50, y: 38, w: 75,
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
      img: "cabeza/conejo.webp", x: 50, y: 38, w: 75,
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
      id: "halo",
      name: "Chavo del 8",
      emoji: "🎱",
      quote: "¡Soy literalmente un santo! Nadie ha sido más inocente que yo.",
      img: "cabeza/chavo.webp", x: 50, y: 42, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="500" cy="135" rx="135" ry="34" fill="none" stroke="#ffd23f" stroke-width="26"/>
        <ellipse cx="500" cy="135" rx="135" ry="34" fill="none" stroke="#1e1e24" stroke-width="6"/>
      </svg>`
    },
    {
      id: "jester",
      name: "Gorro Bufón",
      emoji: "🃏",
      quote: "¡El rey de la comedia! Nadie hace reír al público como yo.",
      img: "cabeza/bufon.webp", x: 50, y: 38, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M365 245 Q290 120 245 170 Q340 160 450 245 Z" fill="#e63946"/>
          <path d="M635 245 Q710 120 755 170 Q660 160 550 245 Z" fill="#00b4d8"/>
          <path d="M435 245 Q500 75 565 245 Z" fill="#8338ec"/>
          <circle cx="245" cy="170" r="20" fill="#ffd23f"/>
          <circle cx="755" cy="170" r="20" fill="#ffd23f"/>
          <circle cx="500" cy="105" r="20" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "flower_crown",
      name: "Corona Flores",
      emoji: "🌸",
      quote: "¡Paz, amor y ratings altísimos! Coachella me está llamando.",
      img: "cabeza/flores.webp", x: 50, y: 38, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="7">
          <circle cx="375" cy="235" r="28" fill="#ff70a6"/><circle cx="375" cy="235" r="10" fill="#ffd23f"/>
          <circle cx="435" cy="215" r="30" fill="#ffd23f"/><circle cx="435" cy="215" r="10" fill="#ff4d6d"/>
          <circle cx="500" cy="208" r="32" fill="#06d6a0"/><circle cx="500" cy="208" r="11" fill="#ffffff"/>
          <circle cx="565" cy="215" r="30" fill="#c77dff"/><circle cx="565" cy="215" r="10" fill="#ffd23f"/>
          <circle cx="625" cy="235" r="28" fill="#ff70a6"/><circle cx="625" cy="235" r="10" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "tinfoil",
      name: "Trenzas largas",
      emoji: "💇🏻‍♀️",
      quote: "¡Nadie puede leer mis pensamientos brillantes con esto puesto!",
      img: "cabeza/trenzas.webp", x: 50, y: 43, w: 75,
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <polygon points="350,245 485,65 515,65 650,245" fill="#cbd5e1"/>
          <polyline points="420,240 470,160 520,210 560,145" fill="none" stroke="#94a3b8" stroke-width="8"/>
        </g>
      </svg>`
    },
    {
      id: "party",
      name: "Gorro Fiesta",
      emoji: "🥳",
      quote: "¡Esta fiesta va a ser histórica, la más grande jamás vista!",
      img: "cabeza/fiesta.webp", x: 50, y: 30, w: 75,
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
      id: "heart_glasses",
      name: "Gafas Corazón",
      emoji: "😍",
      quote: "¡Puro amor y glamour! Todo el mundo me adora con estas gafas.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="8" fill="#ff006e">
          <path d="M440 365 C440 340 400 340 400 365 C400 390 440 410 440 410 C440 410 480 390 480 365 C480 340 440 340 440 365 Z"/>
          <path d="M560 365 C560 340 520 340 520 365 C520 390 560 410 560 410 C560 410 600 390 600 365 C600 340 560 340 560 365 Z"/>
          <line x1="480" y1="365" x2="520" y2="365" stroke="#1e1e24" stroke-width="8"/>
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
      id: "cape",
      name: "Capa Roja",
      emoji: "🦸‍♂️",
      target: "back",
      quote: "¡Con esta capa vuelo más rápido que el Air Force One!",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <path d="M350 515 L650 515 L810 1015 Q500 1075 190 1015 Z" fill="#d90429" stroke="#1e1e24" stroke-width="10" stroke-linejoin="round"/>
      </svg>`
    },
    {
      id: "devil_wings",
      name: "Alas Diablito",
      emoji: "😈",
      target: "back",
      quote: "¡Un poco travieso, pero siempre cerrando los mejores tratos!",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g fill="#9d0208" stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <path d="M440 590 L165 445 L210 680 Q290 640 345 700 Q395 655 440 680 Z"/>
          <path d="M560 590 L835 445 L790 680 Q710 640 655 700 Q605 655 560 680 Z"/>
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
      id: "boa",
      name: "Boa de Plumas",
      emoji: "🧣",
      quote: "¡Fabuloso! Puro glamour de Las Vegas en los hombros.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g fill="#ff70a6" stroke="#1e1e24" stroke-width="8">
          <circle cx="380" cy="520" r="34"/><circle cx="430" cy="545" r="36"/>
          <circle cx="500" cy="555" r="38"/><circle cx="570" cy="545" r="36"/>
          <circle cx="620" cy="520" r="34"/><circle cx="355" cy="585" r="32"/>
          <circle cx="645" cy="585" r="32"/><circle cx="345" cy="645" r="30"/>
          <circle cx="655" cy="645" r="30"/>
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
      id: "clown_nose",
      name: "Nariz Payaso",
      emoji: "🤡",
      quote: "¡El show más grande del planeta! ¡Honk, honk!",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <circle cx="500" cy="395" r="30" fill="#e63946" stroke="#1e1e24" stroke-width="8"/>
        <circle cx="490" cy="385" r="8" fill="#ffffff"/>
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
    },
    {
      id: "golf",
      name: "Palo de Golf",
      emoji: "⛳",
      quote: "¡Hoyo en uno otra vez! Soy el mejor golfista de la historia.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="10" stroke-linejoin="round">
          <line x1="780" y1="815" x2="865" y2="1125" stroke="#94a3b8" stroke-width="14" stroke-linecap="round"/>
          <path d="M860 1110 L930 1100 Q945 1135 895 1145 L855 1135 Z" fill="#cbd5e1"/>
        </g>
      </svg>`
    },
    {
      id: "burger",
      name: "Hamburguesa",
      emoji: "🍔",
      quote: "¡Comida de campeones! Nada supera una buena hamburguesa.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="8" stroke-linejoin="round">
          <path d="M125 785 Q200 715 275 785 Z" fill="#f4a261"/>
          <rect x="120" y="785" width="160" height="22" rx="8" fill="#06d6a0"/>
          <rect x="120" y="805" width="160" height="28" rx="10" fill="#6b4226"/>
          <rect x="125" y="833" width="150" height="26" rx="10" fill="#f4a261"/>
        </g>
      </svg>`
    },
    {
      id: "purse",
      name: "Bolso de Lujo",
      emoji: "👜",
      quote: "¡Edición limitada! Nadie lleva un bolso con más clase.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="9" stroke-linejoin="round">
          <path d="M755 835 Q815 745 875 835" fill="none" stroke="#ffd23f" stroke-width="14"/>
          <rect x="725" y="835" width="180" height="140" rx="22" fill="#ff006e"/>
          <rect x="795" y="885" width="40" height="30" rx="6" fill="#ffd23f"/>
        </g>
      </svg>`
    },
    {
      id: "money_bag",
      name: "Bolsa de Dinero",
      emoji: "💰",
      quote: "¡Billones y billones! El mejor negocio de todos los tiempos.",
      svg: `<svg viewBox="0 0 1000 1250" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#1e1e24" stroke-width="9" stroke-linejoin="round">
          <path d="M165 780 L235 780 L265 835 Q300 975 200 985 Q100 975 135 835 Z" fill="#e9c46a"/>
          <line x1="155" y1="815" x2="245" y2="815" stroke="#d90429" stroke-width="14"/>
          <text x="200" y="935" text-anchor="middle" font-family="Bangers, sans-serif" font-size="82" fill="#2a9d8f">$</text>
        </g>
      </svg>`
    }
  ],

  // ==========================================
  // FONDOS (Tus imágenes ya configuradas)
  // ==========================================
  bg: [
    {
      id: "bg-grid",
      name: "Cuadrícula",
      emoji: "📐",
      canvasBg: "#d9f0ee",
      cssBg: "linear-gradient(#b4dcd8 1.5px, transparent 1.5px), linear-gradient(90deg, #b4dcd8 1.5px, transparent 1.5px), #d9f0ee",
      bgSize: "24px 24px"
    },
    {
      id: "bg-oval",
      name: "Oficina Oval",
      emoji: "🏛️",
      img: "oficina-oval.jpg",
      canvasBg: "#f4e4c1"
    },
    {
      id: "bg-pink",
      name: "Pasarela Rosa",
      emoji: "💖",
      img: "fashion.jpg",
      canvasBg: "#ff99cc",
      cssBg: "radial-gradient(circle at 50% 35%, #ffe0f0 0%, #ff8cc6 100%)"
    },
    {
      id: "bg-stage",
      name: "Show TV",
      emoji: "🌟",
      img: "show.jpg",
      canvasBg: "#ffbe0b",
      cssBg: "repeating-conic-gradient(from 0deg at 50% 50%, #ffbe0b 0deg 15deg, #fb5607 15deg 30deg)"
    },
    {
      id: "bg-space",
      name: "Espacio",
      emoji: "🚀",
      img: "marte.jpg",
      canvasBg: "#1b0b3b",
      cssBg: "radial-gradient(circle at 30% 25%, #3a0ca3 0%, #10002b 75%)"
    },
    {
      id: "bg-beach",
      name: "Playa",
      emoji: "🏖️",
      img: "playa.jpg",
      canvasBg: "#4cc9f0",
      cssBg: "linear-gradient(180deg, #4cc9f0 0%, #90e0ef 58%, #ffd166 58%, #f4a261 100%)"
    },
    {
      id: "bg-gold",
      name: "Oro Puro",
      emoji: "🏆",
      img: "oro.jpg",
      canvasBg: "#ffd23f",
      cssBg: "radial-gradient(circle at 50% 30%, #fff3b0 0%, #ffd23f 55%, #e09f3e 100%)"
    },
    {
      id: "bg-disco",
      name: "Discoteca",
      emoji: "🪩",
      img: "discoteca.jpg",
      canvasBg: "#5a189a",
      cssBg: "radial-gradient(circle at 50% 20%, #ff006e 0%, #8338ec 50%, #10002b 100%)"
    },
    {
      id: "bg-golf",
      name: "Campo Golf",
      emoji: "⛳",
      img: "golf.jpg",
      canvasBg: "#52b788",
      cssBg: "linear-gradient(180deg, #8ecae6 0%, #8ecae6 55%, #52b788 55%, #2d6a4f 100%)"
    },
    {
      id: "bg-redcarpet",
      name: "Alfombra Roja",
      emoji: "🎬",
      img: "alfombra.jpg",
      canvasBg: "#9d0208",
      cssBg: "linear-gradient(180deg, #1e1e24 0%, #370617 58%, #d00000 58%, #9d0208 100%)"
    },
    {
      id: "bg-rainbow",
      name: "Arcoíris",
      emoji: "🌈",
      canvasBg: "#ff70a6",
      cssBg: "linear-gradient(135deg, #ff595e 0%, #ffca3a 25%, #8ac926 50%, #1982c4 75%, #6a4c93 100%)"
    },
    {
      id: "bg-jail",
      name: "Rejas",
      emoji: "⛓️",
      img: "carcel.jpg",
      canvasBg: "#64748b",
      cssBg: "repeating-linear-gradient(90deg, #334155 0px, #334155 16px, #cbd5e1 16px, #cbd5e1 72px)"
    },
    {
      id: "bg-jungle",
      name: "Selva",
      emoji: "🌴",
      img: "selva.jpg",
      canvasBg: "#2d6a4f",
      cssBg: "radial-gradient(circle at 50% 40%, #95d5b2 0%, #40916c 55%, #1b4332 100%)"
    }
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
  soundOn: true,
  slapCount: 0,
  isSlapped: false
};

let currentBaseSrc = CONFIG.baseImageSrc;
let slapImageAvailable = false;
let slapTimer = null;

// Referencias DOM
const itemsGrid = document.getElementById("itemsGrid");
const stageCard = document.getElementById("stageCard");
const dollViewport = document.getElementById("dollViewport");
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
// SONIDOS SINTETIZADOS (Web Audio API)
// ==========================================
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playPop(freq = 520) {
  if (!state.soundOn) return;
  try {
    const ctxAudio = getAudioCtx();
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, ctxAudio.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, ctxAudio.currentTime + 0.09);
    gain.gain.setValueAtTime(0.14, ctxAudio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 0.11);
    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start();
    osc.stop(ctxAudio.currentTime + 0.11);
  } catch (_) {}
}

function playSlapSound() {
  if (!state.soundOn) return;
  try {
    const ctxAudio = getAudioCtx();
    const now = ctxAudio.currentTime;

    // 1. Chasquido agudo de bofetada (ruido blanco filtrado)
    const bufferSize = Math.floor(ctxAudio.sampleRate * 0.16);
    const buffer = ctxAudio.createBuffer(1, bufferSize, ctxAudio.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctxAudio.sampleRate * 0.032));
    }
    const noise = ctxAudio.createBufferSource();
    noise.buffer = buffer;

    const filter = ctxAudio.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1400, now);
    filter.Q.setValueAtTime(0.9, now);

    const noiseGain = ctxAudio.createGain();
    noiseGain.gain.setValueAtTime(0.85, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctxAudio.destination);
    noise.start(now);

    // 2. Golpe grave de impacto
    const osc = ctxAudio.createOscillator();
    const punchGain = ctxAudio.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.11);
    punchGain.gain.setValueAtTime(0.45, now);
    punchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(punchGain);
    punchGain.connect(ctxAudio.destination);
    osc.start(now);
    osc.stop(now + 0.12);
  } catch (_) {}
}

// ==========================================
// BOTÓN FLOTANTE DE BOFETADA Y CONTADOR
// (Inyectado automáticamente sin tocar HTML/CSS)
// ==========================================
function injectSlapUI() {
  const style = document.createElement("style");
  style.textContent = `
    .slap-floating-btn {
      position: absolute;
      bottom: 14px;
      left: 14px;
      z-index: 25;
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 8px 13px;
      background: #ff4d4d;
      color: #ffffff;
      border: 3px solid #1e1e24;
      border-radius: 999px;
      box-shadow: 4px 4px 0 #1e1e24;
      font-family: 'Fredoka', sans-serif;
      font-weight: 700;
      font-size: 0.95rem;
      cursor: pointer;
      user-select: none;
      transition: transform 0.08s, box-shadow 0.08s;
    }
    .slap-floating-btn:active {
      transform: translate(3px, 3px) scale(0.95);
      box-shadow: 1px 1px 0 #1e1e24;
    }
    .slap-counter-badge {
      background: #ffd23f;
      color: #1e1e24;
      border: 2px solid #1e1e24;
      border-radius: 999px;
      padding: 1px 8px;
      font-size: 0.85rem;
      min-width: 26px;
      text-align: center;
    }
    .slap-impact-fx {
      position: absolute;
      top: 32%;
      left: 55%;
      transform: translate(-50%, -50%) scale(0.3) rotate(-12deg);
      z-index: 26;
      font-family: 'Bangers', cursive;
      font-size: 2.8rem;
      letter-spacing: 2px;
      color: #ffd23f;
      -webkit-text-stroke: 2px #1e1e24;
      text-shadow: 4px 4px 0 #ff4d4d;
      pointer-events: none;
      opacity: 0;
    }
    .slap-impact-fx.show {
      animation: slapSplash 0.65s ease-out forwards;
    }
    @keyframes slapSplash {
      0% { opacity: 1; transform: translate(-50%, -50%) scale(0.4) rotate(-18deg); }
      25% { opacity: 1; transform: translate(-50%, -55%) scale(1.2) rotate(8deg); }
      100% { opacity: 0; transform: translate(-50%, -75%) scale(1.05) rotate(12deg); }
    }
    .doll-shake {
      animation: dollSlapShake 0.42s cubic-bezier(0.36, 0.07, 0.19, 0.97);
    }
    @keyframes dollSlapShake {
      0% { transform: translate(0, 0) rotate(0deg); }
      15% { transform: translate(18px, -6px) rotate(7deg); }
      35% { transform: translate(-14px, 4px) rotate(-6deg); }
      55% { transform: translate(10px, -2px) rotate(4deg); }
      75% { transform: translate(-6px, 2px) rotate(-2deg); }
      100% { transform: translate(0, 0) rotate(0deg); }
    }
  `;
  document.head.appendChild(style);

  const slapBtn = document.createElement("button");
  slapBtn.id = "btnSlap";
  slapBtn.className = "slap-floating-btn";
  slapBtn.title = "¡Darle una bofetada!";
  slapBtn.innerHTML = `👋 Bofetada <span id="slapCounter" class="slap-counter-badge">0</span>`;
  stageCard.appendChild(slapBtn);

  const impactFx = document.createElement("div");
  impactFx.id = "slapImpactFx";
  impactFx.className = "slap-impact-fx";
  impactFx.textContent = "💥";
  stageCard.appendChild(impactFx);

  slapBtn.addEventListener("click", triggerSlap);
}

function triggerSlap() {
  state.slapCount++;
  const counterEl = document.getElementById("slapCounter");
  if (counterEl) counterEl.textContent = state.slapCount;

  playSlapSound();

  // Cambiar SOLO el personaje (el fondo NO se toca)
  if (slapImageAvailable) {
    state.isSlapped = true;
    baseDollImg.src = CONFIG.slapImageSrc;
  }

  // Sacudida del muñeco
  dollViewport.classList.remove("doll-shake");
  void dollViewport.offsetWidth;
  dollViewport.classList.add("doll-shake");

  

  // Frase de reacción
  const randomSlapQuote = SLAP_QUOTES[Math.floor(Math.random() * SLAP_QUOTES.length)];
  quoteBubble.textContent = `"${randomSlapQuote}"`;
  quoteBubble.classList.remove("pop");
  void quoteBubble.offsetWidth;
  quoteBubble.classList.add("pop");

  // Volver a la cara normal tras el impacto
  clearTimeout(slapTimer);
  slapTimer = setTimeout(() => {
    state.isSlapped = false;
    baseDollImg.src = currentBaseSrc;
  }, CONFIG.slapDurationMs);
}

// ==========================================
// CARGA DE IMAGEN BASE Y FALLBACK
// ==========================================
baseDollImg.src = currentBaseSrc;
baseDollImg.onerror = () => {
  if (state.isSlapped) {
    state.isSlapped = false;
    slapImageAvailable = false;
    baseDollImg.src = currentBaseSrc;
  } else {
    missingImgBanner.classList.remove("hidden");
  }
};
baseDollImg.onload = () => {
  if (!state.isSlapped) {
    missingImgBanner.classList.add("hidden");
  }
};

localImgInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    currentBaseSrc = ev.target.result;
    baseDollImg.src = currentBaseSrc;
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

// Soporta imágenes PNG/WebP transparentes con posición (x, y) y tamaño (w)
function renderLayerContent(container, item) {
  container.innerHTML = "";
  if (!item || item.id === "none") return;
  if (item.img) {
    const wrap = document.createElement("div");
    wrap.style.position = "absolute";
    wrap.style.left = `${item.x ?? 50}%`;
    wrap.style.top = `${item.y ?? 50}%`;
    wrap.style.width = `${item.w ?? 100}%`;
    wrap.style.transform = "translate(-50%, -50%)";

    const img = document.createElement("img");
    img.src = item.img;
    img.className = "item-png";
    img.style.width = "100%";
    img.style.height = "auto";
    img.style.display = "block";

    wrap.appendChild(img);
    container.appendChild(wrap);
  } else if (item.svg) {
    container.innerHTML = item.svg;
  }
}

function applyStageBackground(bgObj) {
  stageCard.className = "stage-card";
  stageCard.style.background = "";
  stageCard.style.backgroundSize = "";
  stageCard.style.backgroundPosition = "";
  stageCard.style.backgroundRepeat = "";

  if (!bgObj) return;

  if (bgObj.img) {
    stageCard.style.backgroundColor = bgObj.canvasBg || "#d9f0ee";
    stageCard.style.backgroundImage = `url('${bgObj.img}')`;
    stageCard.style.backgroundSize = "cover";
    stageCard.style.backgroundPosition = "center";
    stageCard.style.backgroundRepeat = "no-repeat";
  } else {
    stageCard.style.background = bgObj.cssBg;
    stageCard.style.backgroundSize = bgObj.bgSize || "auto";
  }
}

function updateStage(lastSelectedItem) {
  // Fondo dinámico (soporta imagen PNG/JPG o CSS)
  applyStageBackground(getItem("bg", state.bg));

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
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

// Dibuja una imagen cubriendo todo el canvas sin deformarla (efecto CSS cover)
function drawImageCover(img, W, H) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = W / H;
  let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;

  if (imgRatio > canvasRatio) {
    sw = img.naturalHeight * canvasRatio;
    sx = (img.naturalWidth - sw) / 2;
  } else {
    sh = img.naturalWidth / canvasRatio;
    sy = (img.naturalHeight - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, 0, 0, W, H);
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

  if (item.img) {
    const cx = ((item.x ?? 50) / 100) * canvas.width;
    const cy = ((item.y ?? 50) / 100) * canvas.height;
    const dw = ((item.w ?? 100) / 100) * canvas.width;
    const dh = dw * (img.naturalHeight / img.naturalWidth);
    ctx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  } else {
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
  }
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

  // 1. Fondo (imagen PNG/JPG si existe, o color/patrón de respaldo)
  ctx.fillStyle = bgObj ? bgObj.canvasBg : "#d9f0ee";
  ctx.fillRect(0, 0, W, H);

  if (bgObj && bgObj.img) {
    try {
      const bgImg = await loadImage(bgObj.img);
      drawImageCover(bgImg, W, H);
    } catch (_) {}
  } else if (state.bg === "bg-grid") {
    ctx.strokeStyle = "#b4dcd8";
    ctx.lineWidth = 3;
    for (let x = 0; x < W; x += 54) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += 54) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
  } else if (state.bg === "bg-jail") {
    ctx.fillStyle = "#334155";
    for (let x = 0; x < W; x += 108) {
      ctx.fillRect(x, 0, 24, H);
    }
  }

  // 2. Accesorios traseros (alas, capa)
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

// ==========================================
// PRECARGA SILENCIOSA (Fondos, ropa e imagen de bofetada)
// ==========================================
window.addEventListener("load", () => {
  const slapPreload = new Image();
  slapPreload.onload = () => { slapImageAvailable = true; };
  slapPreload.onerror = () => { slapImageAvailable = false; };
  slapPreload.src = CONFIG.slapImageSrc;

  ["bg", "outfit", "head", "acc"].forEach((cat) => {
    CATALOG[cat].forEach((item) => {
      if (item.img) {
        const preload = new Image();
        preload.src = item.img;
      }
    });
  });
});

// Inicialización
injectSlapUI();
renderItems();
updateStage(getItem("outfit", "none"));
