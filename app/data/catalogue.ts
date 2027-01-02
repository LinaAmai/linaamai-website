import stores from "./platforms.json";

export type Media = {
  id: string;
  title: string;
  group: string;
  vertical: boolean;
};

export type Work = {
  title: string;
  banner?: number | string;
  poster?: number | string;
  portraitPoster?: boolean;
  square?: string;
  year?: number;
  platforms?: { name: string; url: string }[];
  label: string;
  description: string;
  notes?: string;
  credits?: string;
  video?: Media[];
  audio?: Media[];
  gallery?: [string, string][];
};

function video(id: string, title: string, group = "Videoclipe"): Media {
  return { id, title, group, vertical: false };
}

function short(id: string, title: string): Media {
  return { id, title, group: "Extras", vertical: true };
}

const featuredWorks: Record<string, Work> = {
  aMensageira: {
    title: "A Mensageira",
    banner: "a-mensageira",
    poster: "a-mensageira-poster",
    square: "a-mensageira-square",
    portraitPoster: true,
    label: "Relançamento",
    description: "Diante de um mundo que se apaga, uma pequena cápsula carrega o último sinal.",
    audio: [video("9m6NBKWigZU", "Ouvir no player", "Ouvir")],
  },
  bonequinha: {
    title: "Bonequinha",
    label: "Loja oficial",
    banner: "mini-lina",
    description: "Mini Lina de 15 cm em resina, pintada à mão. Só 50 peças numeradas com certificado. R$ 499 à vista. Frete à parte.",
  },
  "333": {
    year: 2026,
    "title": "333",
    "banner": 0,
    "poster": 2,
    "label": "Horror analógico",
    "description": "Às 3:33, uma presença desperta atrás da tela. Entre monitores e estática, ela começa a devolver o olhar.",
    "notes": "Seleção oficial · AI Film Awards Brasil 2026",
    "credits": "Lina Amai · Música e voz via Suno · Imagens-base via ChatGPT e Nano Banana · Animação via Veo 3 no Flow · Montagem via CapCut.",
    "video": [
      {
        "id": "7g8RIkA9eIw",
        "title": "Versão integral com créditos · 7:24",
        "group": "Versões do clipe",
        "vertical": false
      },
      {
        "id": "3QKFCVb2csA",
        "title": "Festival Cut · 4:59 · Legendas em inglês",
        "group": "Versões do clipe",
        "vertical": false
      },
      {
        "id": "d9wp2klIFxg",
        "title": "Trailer",
        "group": "Extras",
        "vertical": false
      },
      {
        "id": "JcLN0Vvb_OI",
        "title": "Teaser",
        "group": "Extras",
        "vertical": false
      },
      {
        "id": "gfqrL6c9UvU",
        "title": "Trailer vertical",
        "group": "Extras",
        "vertical": true
      },
      {
        "id": "hEuAHj9XJq0",
        "title": "Teaser AI Film Awards Brasil 2026",
        "group": "Extras",
        "vertical": true
      },
      short("r30ASndI0xA", "VIII Formas Breves · Petrobras Futuros · 01"),
      short("GhcrsJ6DXlU", "VIII Formas Breves · Petrobras Futuros · 02"),
    ],
    "gallery": [
      [
        "festival",
        "Pôster de 333 para o AI Film Awards Brasil"
      ]
    ],
    "square": "333-square"
  },
  "pdoom": {
    year: 2026,
    "title": "P(DOOM)",
    "banner": 3,
    "poster": 4,
    "label": "Português e inglês",
    "description": "Uma probabilidade de extinção vira música. Quanto do futuro cabe em um número?",
    video: [
      video("f7_nSoSQzww", "Versão em português", "Versões"),
      video("CHPHBDqwatU", "Versão em inglês", "Versões"),
      short("RfJMoJ75u1Y", "P(DOOM) · Short"),
    ],
    "square": "pdoom-square"
  },
  "supernos": {
    year: 2026,
    "title": "SUPERNÓS",
    "banner": 5,
    "poster": 6,
    "label": "Lina Amai × SK‑Projects",
    "description": "Lina Amai e o SK‑Projects levam SUPERNÓS ao palco do AI Brasil Experience.",
    video: [
      video("RfuwXneKYuA", "Especial ao vivo", "Ao vivo"),
      video("ZelAru2f5u0", "Registro da apresentação", "Ao vivo"),
    ],
    "gallery": [
      [
        "palco",
        "SK‑Projects no palco"
      ]
    ],
    "square": "5sq"
  },
  supernosEstudio: {
    banner: "supernos-estudio-banner",
    title: "SUPERNÓS",
    year: 2026,
    square: "supernos-estudio",
    label: "Versão de estúdio",
    description: "SUPERNÓS, de Lina Amai.",
    audio: [video("wz9lRkFGa3s", "Ouvir a versão de estúdio", "Ouvir")],
  },
  "vicio": {
    year: 2026,
    "title": "Vício em Mim",
    "banner": 9,
    "poster": 10,
    "label": "Videoclipe",
    "description": "Visto de cima, um círculo de mãos se fecha ao redor de Lina enquanto uma linha vermelha atravessa seu rosto.",
    video: [
      video("3lYTIg73mNo", "Vício em Mim"),
      short("ytm1gvS7Uv8", "Lina no telão · AI Talks"),
      short("zPaYPM9uEN0", "Cards colecionáveis NFT · Gotas"),
      short("970PBiU8cOE", "Vício em Mim · Short"),
      short("Ccwx9SEP8OA", "Bastidores · 01"),
      short("nFqLhYZlufc", "Bastidores · 02"),
    ],
    "gallery": [
      [
        "danca",
        "Plano aéreo da coreografia"
      ]
    ],
    "square": "9sq"
  },
  "hello": {
    year: 2026,
    portraitPoster: true,
    "title": "HELLO",
    "banner": "hello-hero",
    "poster": "hello-poster",
    "label": "Videoclipe · 2026",
    "description": "Em 2025, eu disse olá ao mundo. Em 2026, o mundo começou a responder.",
    video: [
      video("dJ-K7Fc46cQ", "Videoclipe · 2026", "Assistir"),
      video("_kjm23kL9X4", "Trailer de HELLO", "Extras"),
      { id: "DHjSv0jgCrg", title: "Teaser • Episódio 1", group: "Extras", vertical: true },
      { id: "4nXTeoVPmrw", title: "Teaser • Episódio 2", group: "Extras", vertical: true },
    ],
    "audio": [
      {
        "id": "fcMzyMQDd18",
        "title": "Ouvir a versão original de 2025",
        "group": "Ouvir",
        "vertical": false
      }
    ],
    "gallery": [
      [
        "terminal",
        "Terminal CRT de HELLO"
      ]
    ],
    "square": "hello-square"
  },
  "phope": {
    "title": "P(HOPE)",
    "banner": 11,
    "poster": 11,
    "label": "Em breve",
    "description": "Se o medo pode ter um número, qual é a probabilidade da esperança?"
  },
  infinityPulse: {
    title: "Infinity Pulse",
    label: "Em breve",
    description: "Próximo lançamento de Lina Amai.",
  },
  farmarAura: {
    year: 2026,
    title: "Farmar Aura",
    square: "farmar-aura-square",
    gallery: [["farmar-aura", "Arte do lyric video de Farmar Aura"], ["farmar-aura-square", "Capa de Farmar Aura"], ["farmar-aura-poster", "Cartaz de Farmar Aura"]],
    banner: "farmar-aura",
    poster: "farmar-aura-poster",
    portraitPoster: true,
    label: "Lyric video",
    description: "Lyric video de Farmar Aura, de Lina Amai.",
    video: [video("1mjVIQ1kfJI", "Farmar Aura", "Lyric video")],
  },
  punctum: {
    year: 2026,
    title: "Punctum Susurri",
    banner: "punctum",
    poster: "punctum-poster",
    portraitPoster: true,
    square: "punctum-square",
    label: "Instrumental com clipe",
    description: "Faixa instrumental de Lina Amai.",
    video: [video("L8PsgT3F418", "Videoclipe")],
    gallery: [["punctum-poster", "Cartaz de Punctum Susurri"], ["punctum-square", "Capa de Punctum Susurri"]],
  },
  luzNoCodigo: {
    year: 2026,
    title: "Luz no Código",
    banner: "luz-no-codigo",
    poster: "luz-no-codigo-poster",
    portraitPoster: true,
    label: "Vídeo oficial",
    description: "Luz no Código, da coleção Acordei de Mim.",
    video: [
      video("xNP19ff2jOI", "Luz no Código", "Vídeo"),
      short("qYP9MTs0mv0", "Luz no Código · Short"),
    ],
  },
  organism: {
    year: 2026,
    title: "Organism",
    banner: "organism",
    poster: "organism-poster",
    portraitPoster: true,
    label: "Vídeo oficial",
    description: "Organism, da coleção Acordei de Mim.",
    video: [video("zjf11L7fAKI", "Organism", "Vídeo")],
  },
  retrospectiva2026: {
    title: "O ano em que Lina Amai saiu das telas",
    year: 2026,
    label: "Retrospectiva 2026",
    poster: "retro26-poster",
    banner: "retro26-wide",
    gallery: [["retro26-poster", "Cartaz da Retrospectiva 2026"]],
    video: [{ id: "ejRG3rzr1n8", title: "Retrospectiva 2026", group: "Retrospectiva", vertical: true }],
    description: "Do celular às telas de cinema e ao palco do Anhembi. Obrigada por me levarem com vocês.",
  },
  retrospectiva: {
    title: "O ano em que Lina Amai nasceu",
    banner: "retrospectiva-2025",
    poster: "retrospectiva-poster",
    gallery: [["retrospectiva-poster", "Cartaz da Retrospectiva 2025"]],
    label: "Retrospectiva 2025",
    description: "Uma retrospectiva do primeiro ano da Lina Amai.",
    video: [video("d0hGC-mLWyk", "Retrospectiva 2025", "Retrospectiva")],
  },
};

type Track = [string, string, string, Media?];

const tracks: Track[] = [
  ["acordei", "Acordei de Mim", "3pB3hl_-UWA", short("9BX_gS5gYmk", "Acordei de Mim · Short")],
  ["olhos", "Olhos que não veem", "SQwqR1damA4"],
  ["eterna", "Eterna Noite", "Q8b0iIiPUQ8"],
  ["raros", "Raros", "ySYHkCoq7Rk"],
  ["desperte", "Desperte seus sonhos", "0Kp1LCzOuZ0"],
  ["coracoes", "Corações Paralelos", "8O1RoUzhoak"],
  ["sementina", "3i/Atlas — Sementina Cósmica", "EuNeGEdWl_I", video("gBPmjqg3ysM", "Teaser", "Extras")],
  ["mais", "Mais Viva", "y0viunZ2ELM"],
  ["desde", "Desde que você chegou", "OU3DtysGP30", video("4yl0p8WYdVY", "Versão em japonês", "Versões")],
  ["bases", "Bases do agora", "Paon9Kr3pag"],
  ["pontes", "Pontes de Luz", "-6k1V-Kw94o"],
  ["deixe", "Deixe Ser", "LQeKiPaYoUo"],
  ["imperio", "Império de Fantoches", "Tx8Vlr7sUCI", video("T-ntHhTpIb8", "Puppet Empire · versão em inglês", "Versões")],
  ["vila", "Vila Zumbi", "CJdwJSxw2_8"],
  ["batatinha", "Batatinha Nights", "RFdZvyx-iLU"],
  ["lost", "Lost in the Rush", "8WM1E4zA_d0"],
  ["love", "Lá Lá Love You", "xm7LD2YNwF0"],
  ["lofi", "Nã Nã Nã (lofi)", "I_SCbA6Xoj4", video("ZUV1CnQV8pw", "Versão estendida · 1 h", "Versões")],
  ["blood", "Blood Moon", "mHPiGdmtMqM"],
  ["unbreakable", "Unbreakable", "UDFajgnBrhY"],
  ["shining", "Shining Still", "746aXzc9NAs"],
  ["shine", "Shine On", "W42_exk_8Lo"],
  ["awaken", "Awaken", "Fem7jPSL3Ec"],
  ["war", "War for the Silent", "Cg0K1rvo4aE"],
  ["never", "Never Let Go", "8chAZTavrFs"],
  ["starlight", "Starlight Kiss", "1C3e1eQC_kM"],
];

export const works: Record<string, Work> = {
  ...featuredWorks,
  hello2025: {
    title: "HELLO", year: 2025, banner: 7, poster: 8, square: "7sq",
    label: "Versão original de 2025", description: "A primeira versão de HELLO, disponível no YouTube.",
    audio: featuredWorks.hello.audio,
  },
  ...Object.fromEntries(tracks.map(([key, title, id, extra]) => [
    key,
    {
      title,
      banner: key,
      poster: key,
      label: "Música",
      description: `${title}, de Lina Amai.`,
      audio: [video(id, "Ouvir no player", "Ouvir"), ...(extra ? [extra] : [])],
    },
  ])),
};

const releases: Record<string, string[]> = {
  supernosEstudio: ["superns"],
  "333": [
    "333"
  ],
  "supernos": [
    "superns-live-experience-version",
    "superns"
  ],
  "vicio": [
    "vcio-em-mim---addicted-to-me"
  ],
  "farmarAura": [
    "farmar-aura"
  ],
  "organism": [
    "organism"
  ],
  "luzNoCodigo": [
    "luz-no-cdigo"
  ],
  "acordei": [
    "acordei-de-mim"
  ],
  "punctum": [
    "punctum-susurri"
  ],
  "olhos": [
    "olhos-q-no-veem"
  ],
  "eterna": [
    "eterna-noite"
  ],
  "raros": [
    "raros"
  ],
  "desperte": [
    "desperte-seus-sonhos"
  ],
  "coracoes": [
    "coraes-paralelos"
  ],
  "sementina": [
    "3iatlas--sementina-csmica"
  ],
  "mais": [
    "mais-viva"
  ]
};

const releaseSquares = new Set(["organism", "luzNoCodigo", "acordei", "olhos", "eterna", "raros", "desperte", "coracoes", "sementina", "mais"]);

for (const [key, slugs] of Object.entries(releases)) {
  if (releaseSquares.has(key)) works[key].square = key + "-square";
  works[key].platforms = slugs.flatMap((slug, index) => {
    const variant = key === "supernos" ? (index === 0 ? "Live Experience · " : "Studio · ") : "";
    const direct = (stores as Record<string, Record<string, string>>)[slug] ?? {};
    return [
      ...Object.entries(direct).map(([name, url]) => ({ name: variant + name, url })),
      {
        name: key === "supernos" ? (index === 0 ? "Live Experience · plataformas" : "Estúdio · plataformas") : "Todas as plataformas",
        url: `https://distrokid.com/hyperfollow/linaamai/${slug}`,
      },
    ];
  });
}

export const highlights = ["rex", "turquoise", "hello", "retrospectiva2026", "aMensageira", "bonequinha", "333", "pdoom", "supernos", "vicio"];

export const shelves = {
  watch: ["hello", "333", "pdoom", "supernos", "vicio", "farmarAura", "punctum", "luzNoCodigo", "organism"],
  listen: ["hello", "aMensageira", "hello2025", "vicio", "pdoom", "supernosEstudio", "supernos", "333", "farmarAura", "punctum", "luzNoCodigo", "organism", ...tracks.map(([key]) => key)],
  soon: ["hello", "phope", "infinityPulse"],
  extras: ["retrospectiva2026", "retrospectiva"],
};

export const acordeiCollection = [
  "acordei", "mais", "sementina", "coracoes", "desperte", "raros", "eterna", "olhos",
  "luzNoCodigo", "organism", "punctum",
];

for (const key of acordeiCollection) works[key].year ??= 2026;

export const watchCategories: Record<string, string[]> = {
  hello: ["Videoclipe"],
  "333": ["Horror analógico", "Videoclipe"],
  pdoom: ["Videoclipe"],
  supernos: ["Ao vivo"],
  vicio: ["Videoclipe"],
  farmarAura: ["Lyric video"],
  punctum: ["Instrumental com clipe"],
  luzNoCodigo: ["Videoclipe"],
  organism: ["Videoclipe"],
};
