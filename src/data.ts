export type Tone = "none" | "red" | "cyan" | "sepia";

export const asset = (p: string) =>
  `${import.meta.env.BASE_URL}${p.replace(/^\//, "")}`;

export type Manga = {
  id: string;
  title: string;
  jp: string;
  img: string;
  tone: Tone;
  status: "Reading" | "Plan to Read" | "Completed";
  chapter?: string;
  progress: number; // 0..1
  unread: number;
  cats: string[];
  source: string;
};

export const MANGA: Manga[] = [
  {
    id: "steel-requiem",
    title: "Steel Requiem",
    jp: "鋼鉄のレクイエム",
    img: asset("images/cover-mecha.jpg"),
    tone: "none",
    status: "Reading",
    chapter: "Ch. 47",
    progress: 0.72,
    unread: 3,
    cats: ["Action", "Mecha"],
    source: "MangaKatana",
  },
  {
    id: "neon-errand",
    title: "Neon Errand",
    jp: "霓虹の使い走り",
    img: asset("images/cover-neon.jpg"),
    tone: "none",
    status: "Reading",
    chapter: "Ch. 12",
    progress: 0.41,
    unread: 1,
    cats: ["Sci-Fi", "Drama"],
    source: "MangaGeko",
  },
  {
    id: "cafe-mewmew",
    title: "Café Mew-Mew Hours",
    jp: "カフェみゃうみゃう営業中",
    img: asset("images/cover-cat.jpg"),
    tone: "none",
    status: "Completed",
    chapter: "Ch. 32 (end)",
    progress: 1,
    unread: 0,
    cats: ["Slice of Life", "Comedy"],
    source: "MangaKatana",
  },
  {
    id: "hollow-gate",
    title: "The Hollow Gate",
    jp: "虚ろの鳥居",
    img: asset("images/cover-horror.jpg"),
    tone: "none",
    status: "Plan to Read",
    progress: 0,
    unread: 12,
    cats: ["Horror", "Mystery"],
    source: "MangaKatana",
  },
  {
    id: "redline-ronin",
    title: "Redline Ronin",
    jp: "赤線浪人",
    img: asset("images/cover-mecha.jpg"),
    tone: "red",
    status: "Reading",
    chapter: "Ch. 88",
    progress: 0.63,
    unread: 5,
    cats: ["Action", "Historical"],
    source: "MangaHub",
  },
  {
    id: "static-bloom",
    title: "Static Bloom",
    jp: "静電開花",
    img: asset("images/cover-neon.jpg"),
    tone: "cyan",
    status: "Plan to Read",
    progress: 0,
    unread: 8,
    cats: ["Cyberpunk", "Romance"],
    source: "MangaGeko",
  },
  {
    id: "ink-cinder",
    title: "Ink & Cinder",
    jp: "墨と残り火",
    img: asset("images/cover-horror.jpg"),
    tone: "red",
    status: "Reading",
    chapter: "Ch. 5",
    progress: 0.18,
    unread: 2,
    cats: ["Dark Fantasy"],
    source: "MangaHub",
  },
  {
    id: "paper-moon-diner",
    title: "Paper Moon Diner",
    jp: "紙の月ダイナー",
    img: asset("images/cover-cat.jpg"),
    tone: "sepia",
    status: "Completed",
    chapter: "Ch. 21 (end)",
    progress: 1,
    unread: 0,
    cats: ["Iyashikei", "Gourmet"],
    source: "MangaGeko",
  },
];

export type Shortcut = {
  keys: string[];
  label: string;
  jp: string;
  event?: { type: "mode"; mode: ReaderMode } | { type: "page"; dir: 1 | -1 } | { type: "rtl" };
};

export type ReaderMode = "strip" | "page" | "spread";

export const SHORTCUTS: Shortcut[] = [
  { keys: ["Ctrl", "K"], label: "Search library & sources", jp: "検索" },
  { keys: ["Ctrl", "B"], label: "Toggle sidebar", jp: "本棚" },
  { keys: ["V"], label: "Long Strip mode", jp: "縦長", event: { type: "mode", mode: "strip" } },
  { keys: ["R"], label: "Single Page mode", jp: "単頁", event: { type: "mode", mode: "page" } },
  { keys: ["M"], label: "Double Spread mode", jp: "見開き", event: { type: "mode", mode: "spread" } },
  { keys: ["["], label: "Previous page", jp: "前頁", event: { type: "page", dir: -1 } },
  { keys: ["]"], label: "Next page", jp: "次頁", event: { type: "page", dir: 1 } },
  { keys: ["T"], label: "Flip RTL / LTR", jp: "右左", event: { type: "rtl" } },
  { keys: ["H"], label: "Jump to history", jp: "履歴" },
  { keys: ["O"], label: "Open manga…", jp: "開く" },
  { keys: ["F11"], label: "Fullscreen", jp: "全画面" },
  { keys: ["?"], label: "Shortcuts overlay", jp: "ヘルプ" },
];

export type Source = {
  idx: string;
  name: string;
  jp: string;
  kind: string;
  status: "LIVE SCRAPER" | "GRAPHQL + INDEX";
  desc: string;
  caps: string[];
  meta: string;
};

export const SOURCES: Source[] = [
  {
    idx: "01",
    name: "MangaKatana",
    jp: "マンガカタナ",
    kind: "reqwest + scraper",
    status: "LIVE SCRAPER",
    desc: "Live HTML scraping for browse, search, detail, chapter lists and page images — verified end-to-end by the headless smoke test.",
    caps: ["Browse", "Search", "Detail", "Chapters", "Images"],
    meta: "avg. scrape ≈ 214 ms",
  },
  {
    idx: "02",
    name: "MangaGeko",
    jp: "マンガゲコ",
    kind: "reqwest + scraper",
    status: "LIVE SCRAPER",
    desc: "A second live connector with its own selectors and retry policy, so a single upstream change never takes your library down.",
    caps: ["Browse", "Search", "Detail", "Chapters", "Images"],
    meta: "avg. scrape ≈ 187 ms",
  },
  {
    idx: "03",
    name: "MangaHub",
    jp: "マンガハブ",
    kind: "GraphQL + x-mhub-access",
    status: "GRAPHQL + INDEX",
    desc: "GraphQL connector with an optional x-mhub-access token, backed by a bundled indexed catalog of readable ink pages that works even offline.",
    caps: ["GraphQL API", "Optional token", "Indexed catalog", "Ink pages"],
    meta: "18,442 titles indexed",
  },
];

export const STACK = [
  {
    name: "eframe / egui",
    tag: "IMMEDIATE-MODE UI",
    desc: "A real native window on Windows, macOS and Linux. No webview, no Electron, no browser engine — pixels drawn straight to the frame at a steady 60 fps.",
  },
  {
    name: "Tokio",
    tag: "ASYNC RUNTIME",
    desc: "Scraping and image decoding run on background workers with a bounded texture cache, so the UI thread never stutters mid-page-turn.",
  },
  {
    name: "reqwest + rustls",
    tag: "NATIVE HTTP",
    desc: "Concurrent HTTP connectors with pure-Rust TLS. Talk to three sources at once without touching OpenSSL or a system browser stack.",
  },
  {
    name: "rusqlite (bundled SQLite)",
    tag: "LOCAL-FIRST DATA",
    desc: "Library, read-state, progress, history, sources and reader settings live in one portable .db file. Your desk, your data.",
  },
] as const;

export const READER_PAGES = [
  { src: asset("images/cover-mecha.jpg"), label: "Cover — Steel Requiem Vol. 9" },
  { src: asset("images/page-1.jpg"), label: "Ch. 47 · page 1 — Rooftop pursuit" },
  { src: asset("images/page-2.jpg"), label: "Ch. 47 · page 2 — Last train home" },
];

export const INSTALL: Record<string, { label: string; jp: string; lines: { cmd: string; note?: string }[] }> = {
  windows: {
    label: "Windows",
    jp: "ウィンドウズ",
    lines: [
      { cmd: "cargo run --release --manifest-path Cargo.toml -p komadesk-desktop", note: "run straight from source (rustup.rs first)" },
      { cmd: ".\\desktop\\build-release.ps1", note: "build a standalone binary" },
      { cmd: ".\\target\\release\\komadesk.exe", note: "launch it" },
    ],
  },
  macos: {
    label: "macOS",
    jp: "マック",
    lines: [
      { cmd: "./desktop/run-dev.sh --release", note: "run in place" },
      { cmd: "./desktop/build-release.sh", note: "build a standalone binary" },
      { cmd: "./target/release/komadesk", note: "launch it" },
    ],
  },
  linux: {
    label: "Linux",
    jp: "リナックス",
    lines: [
      { cmd: "sudo apt-get install -y pkg-config build-essential libx11-dev libxcursor-dev libxrandr-dev libxi-dev libxcb1-dev libxkbcommon-dev libxkbcommon-x11-dev libwayland-dev libgl1-mesa-dev libegl1-mesa-dev", note: "X11 / OpenGL dev packages (Debian / Ubuntu)" },
      { cmd: "./desktop/run-dev.sh --release", note: "run in place" },
    ],
  },
};

export const DATA_PATHS = [
  { os: "Windows", glyph: "⊞", path: "%APPDATA%\\KomaDesk\\data\\komadesk.db" },
  { os: "macOS", glyph: "", path: "~/Library/Application Support/io.KomaDesk.KomaDesk/komadesk.db" },
  { os: "Linux", glyph: "🐧", path: "~/.local/share/komadesk/komadesk.db" },
];

export const TICKER_ITEMS = [
  "LONG STRIP",
  "SINGLE PAGE",
  "DOUBLE SPREAD",
  "RTL / LTR",
  "FIT WIDTH",
  "FIT HEIGHT",
  "WARM TINT",
  "ZOOM",
  "CTRL+K SEARCH",
  "SQLITE LOCAL",
  "ZERO WEBVIEW",
  "ZERO NODE_MODULES",
  "TOKIO WORKERS",
  "60 FPS EGUI",
  "コマデスク",
  "漫画を読む",
  "ガタガタ",
  "ドン!",
];
