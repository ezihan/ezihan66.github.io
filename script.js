const canvas = document.getElementById('tree-canvas');
const ctx = canvas.getContext('2d');

// ==========================================
// 0. 三语字典（中文 / 日本語 / English）
// ==========================================
const I18N = {
  zh: {
    htmlLang: 'zh-CN',
    docTitleHome: 'Hello | Personal Space',
    docTitleAbout: '关于作者 | Personal Space',
    badge: '中',
    settingsBtn: '设置',
    skinTitle: '🐾 小猫皮肤',
    heroBadge: 'Playground & Notes',
    heroTitle: '你好，欢迎来到这里。',
    btnAbout: '关于作者',
    btnBackHome: '← 返回主页',
    btnGithub: 'GitHub',
    dockEvents: '关东冬日活动',
    dockGuestbook: '留言板',
    eventsTitle: '🎄 关东近期节日与圣诞集市',
    eventsSubtitle: '由 AI 定时整理东京・横滨等关东圈的圣诞集市与冬日灯光秀情报',
    eventDetailLink: '查看官方详情 →',
    aboutBadge: 'About & Works',
    aboutTitle: '关于作者',
    secProjects: 'Projects',
    proj1Title: 'BriefFlow Backend',
    proj1Desc: '基于 Python 与 Gemini API 的自动化新闻聚合与重要度结构化分析服务。',
    proj2Title: 'Map Photo Organizer',
    proj2Desc: 'JPHACKS 2025 团队项目，负责 UI/UX 原型与 React Native 地图相册前端实现。',
    proj3Title: 'ASCII 3D Tree',
    proj3Desc: '纯矩阵旋转、透视投影与 Z-Buffer 深度排序驱动的实时字符点云渲染引擎。',
    gbTitle: '💬 留言板',
    gbStorageCloud: 'Cloud · Supabase',
    gbStorageLocal: 'Local · Browser',
    gbCount: (n) => `${n} 条留言`,
    gbNamePlaceholder: '你的昵称（留空则显示匿名）',
    gbAnon: '匿名访客',
    gbMsgPlaceholder: '写点什么吧……（支持 Ctrl/Cmd + Enter 快速发送）',
    gbSubmit: '发送留言',
    gbSubmitting: '发送中...',
    gbEmptyMsg: '还没有留言，来写下第一条吧～',
    gbLoadingMsg: '正在加载留言...',
    gbErrEmpty: '请先输入留言内容再发送。',
    gbErrTooLong: '留言字数不能超过 280 字。',
    gbErrNetwork: '网络异常，留言未能同步到云端，请稍后再试。',
    gbDelete: '删除',
    skins: {
      white: { name: '奶白蓝眼', short: '奶白' },
      black: { name: '黑猫金眼', short: '黑猫' },
      blue: { name: '蓝灰英短', short: '蓝灰' },
      orange: { name: '暖橘虎斑', short: '橘猫' },
      calico: { name: '三花小猫', short: '三花' },
      siamese: { name: '暹罗重点色', short: '暹罗' },
      sakura: { name: '樱花粉猫', short: '粉猫' },
      tuxedo: { name: '礼服奶牛猫', short: '奶牛' }
    }
  },
  ja: {
    htmlLang: 'ja',
    docTitleHome: 'Hello | Personal Space',
    docTitleAbout: '作者について | Personal Space',
    badge: '日本語',
    settingsBtn: '設定',
    skinTitle: '🐾 ネコスキン',
    heroBadge: 'Playground & Notes',
    heroTitle: 'こんにちは、ようこそ。',
    btnAbout: '作者について',
    btnBackHome: '← ホームへ戻る',
    btnGithub: 'GitHub',
    dockEvents: '関東イベント',
    dockGuestbook: 'ゲストブック',
    eventsTitle: '🎄 関東クリスマスマーケット・冬イベント',
    eventsSubtitle: 'AI が東京・横浜など関東エリアの季節イベント情報を自動整理',
    eventDetailLink: '公式サイトを見る →',
    aboutBadge: 'About & Works',
    aboutTitle: '作者について',
    secProjects: 'Projects',
    proj1Title: 'BriefFlow Backend',
    proj1Desc: 'Python と Gemini API を用いたニュース集約および重要度構造化分析バックエンド。',
    proj2Title: 'Map Photo Organizer',
    proj2Desc: 'JPHACKS 2025 チーム開発。UI/UX 設計と React Native 地図フォトアプリを担当。',
    proj3Title: 'ASCII 3D Tree',
    proj3Desc: '回転行列・透視投影・Zバッファ法で描画するリアルタイム文字点群レンダラー。',
    gbTitle: '💬 ゲストブック',
    gbStorageCloud: 'Cloud · Supabase',
    gbStorageLocal: 'Local · Browser',
    gbCount: (n) => `${n} 件のメッセージ`,
    gbNamePlaceholder: 'ニックネーム（空欄の場合は匿名）',
    gbAnon: '匿名ゲスト',
    gbMsgPlaceholder: 'ひとこと残してください……（Ctrl/Cmd + Enter で送信）',
    gbSubmit: '送信する',
    gbSubmitting: '送信中...',
    gbEmptyMsg: 'まだメッセージはありません。最初のひとことをどうぞ～',
    gbLoadingMsg: 'メッセージを読み込み中...',
    gbErrEmpty: 'メッセージを入力してから送信してください。',
    gbErrTooLong: 'メッセージは 280 文字以内で入力してください。',
    gbErrNetwork: '通信エラーが発生しました。時間をおいて再度お試しください。',
    gbDelete: '削除',
    skins: {
      white: { name: '白猫・青目', short: '白猫' },
      black: { name: '黒猫・金目', short: '黒猫' },
      blue: { name: 'ロシアンブルー', short: '灰猫' },
      orange: { name: '茶トラ猫', short: '茶猫' },
      calico: { name: '三毛猫', short: '三毛' },
      siamese: { name: 'シャム猫', short: 'シャム' },
      sakura: { name: 'サクラ猫', short: '桃猫' },
      tuxedo: { name: 'ハチワレ猫', short: 'ハチ' }
    }
  },
  en: {
    htmlLang: 'en',
    docTitleHome: 'Hello | Personal Space',
    docTitleAbout: 'About | Personal Space',
    badge: 'EN',
    settingsBtn: 'Settings',
    skinTitle: '🐾 Cat Skins',
    heroBadge: 'Playground & Notes',
    heroTitle: 'Hello there.',
    btnAbout: 'About',
    btnBackHome: '← Back to Home',
    btnGithub: 'GitHub',
    dockEvents: 'Kanto Events',
    dockGuestbook: 'Guestbook',
    eventsTitle: '🎄 Kanto Winter & Christmas Markets',
    eventsSubtitle: 'AI-curated seasonal markets and winter illuminations around Tokyo & Yokohama',
    eventDetailLink: 'Official site →',
    aboutBadge: 'About & Works',
    aboutTitle: 'About',
    secProjects: 'Projects',
    proj1Title: 'BriefFlow Backend',
    proj1Desc: 'Automated news aggregation and structured importance ranking powered by Python and Gemini API.',
    proj2Title: 'Map Photo Organizer',
    proj2Desc: 'JPHACKS 2025 team project; designed UI/UX and built the React Native map photo frontend.',
    proj3Title: 'ASCII 3D Tree',
    proj3Desc: 'Real-time character point-cloud renderer using rotation matrices, perspective projection, and Z-buffer.',
    gbTitle: '💬 Guestbook',
    gbStorageCloud: 'Cloud · Supabase',
    gbStorageLocal: 'Local · Browser',
    gbCount: (n) => `${n} ${n === 1 ? 'note' : 'notes'}`,
    gbNamePlaceholder: 'Nickname (optional)',
    gbAnon: 'Anonymous',
    gbMsgPlaceholder: 'Leave a message... (Ctrl/Cmd + Enter to post)',
    gbSubmit: 'Post',
    gbSubmitting: 'Posting...',
    gbEmptyMsg: 'No messages yet. Be the first to leave a note!',
    gbLoadingMsg: 'Loading messages...',
    gbErrEmpty: 'Please enter a message before posting.',
    gbErrTooLong: 'Message must be 280 characters or fewer.',
    gbErrNetwork: 'Network error while saving note. Please try again.',
    gbDelete: 'Delete',
    skins: {
      white: { name: 'Cream & Blue Eye', short: 'Cream' },
      black: { name: 'Black & Gold Eye', short: 'Black' },
      blue: { name: 'Slate Blue', short: 'Slate' },
      orange: { name: 'Ginger Tabby', short: 'Ginger' },
      calico: { name: 'Calico', short: 'Calico' },
      siamese: { name: 'Siamese', short: 'Siamese' },
      sakura: { name: 'Sakura Pink', short: 'Pink' },
      tuxedo: { name: 'Tuxedo', short: 'Tuxedo' }
    }
  }
};

function setTextIfExists(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

// ==========================================
// 1. 3D 圣诞树与空间飘雪点云生成
// ==========================================
function createScenePoints() {
  const pts = [];
  const rand = (min, max) => min + Math.random() * (max - min);

  for (let i = 0; i < 650; i++) {
    const y = rand(-1.05, -0.62);
    const a = rand(0, Math.PI * 2);
    const r = 0.13 * Math.sqrt(rand(0.4, 1.0));
    const shade = 0.65 + 0.35 * Math.cos(a - 0.6);
    pts.push({
      x: r * Math.cos(a), y, z: r * Math.sin(a),
      r: 120 * shade, g: 68 * shade, b: 28 * shade,
      kind: 0, phase: rand(0, Math.PI * 2)
    });
  }

  const tiers = 9;
  for (let i = 0; i < 9500; i++) {
    const u = Math.pow(Math.random(), 0.72);
    const yBase = -0.62 + 1.52 * (1 - u);
    const tierWave = Math.sin(u * Math.PI * tiers);
    const shellFactor = Math.pow(rand(0.25, 1.0), 0.45);
    const radius = (0.82 * u + 0.045 * tierWave) * shellFactor;
    const a = rand(0, Math.PI * 2);
    const y = yBase - 0.03 * Math.max(0, tierWave) * shellFactor + rand(-0.015, 0.015);
    const depthBoost = 0.55 + 0.65 * shellFactor;
    pts.push({
      x: radius * Math.cos(a), y, z: radius * Math.sin(a),
      r: Math.min(255, 18 * depthBoost),
      g: Math.min(255, rand(110, 215) * depthBoost),
      b: Math.min(255, 28 * depthBoost),
      kind: 1, phase: rand(0, Math.PI * 2)
    });
  }

  for (let i = 0; i < 1600; i++) {
    const v = i / 1600;
    const th = 2 * Math.PI * 6.0 * v;
    const droop = -0.045 * Math.abs(Math.sin(th * 2.5));
    const y = -0.56 + 1.42 * (1 - v) + droop;
    const radius = 0.84 * v + 0.025;
    pts.push({
      x: radius * Math.cos(th) + rand(-0.01, 0.01),
      y: y + rand(-0.01, 0.01),
      z: radius * Math.sin(th) + rand(-0.01, 0.01),
      r: 255, g: 214, b: 64,
      kind: 2, phase: rand(0, Math.PI * 2)
    });
  }

  const palette = [
    [255, 64, 64],
    [255, 224, 60],
    [56, 189, 248],
    [244, 114, 182]
  ];
  for (let i = 0; i < 320; i++) {
    const u = rand(0.12, 0.94);
    const y = -0.62 + 1.52 * (1 - u);
    const radius = 0.83 * u + 0.015;
    const a = rand(0, Math.PI * 2);
    const c = palette[i % palette.length];
    pts.push({
      x: radius * Math.cos(a), y, z: radius * Math.sin(a),
      r: c[0], g: c[1], b: c[2],
      kind: 3, phase: rand(0, Math.PI * 2)
    });
  }

  for (let i = 0; i < 700; i++) {
    const sx = rand(-0.2, 0.2);
    const sy = rand(-0.2, 0.2);
    const rad = Math.hypot(sx, sy);
    const ang = Math.atan2(sy, sx);
    const f = Math.abs((((ang / (2 * Math.PI)) * 5) % 1 + 1) % 1 - 0.5) * 2;
    const maxR = 0.065 + 0.135 * (1 - f);
    if (rad < maxR) {
      const depthThick = 0.05 * (1 - rad / maxR);
      const sz = rand(-depthThick, depthThick);
      pts.push({
        x: sx, y: 1.02 + sy, z: sz,
        r: 255, g: 244, b: 95,
        kind: 4, phase: rand(0, Math.PI * 2)
      });
    }
  }

  const boxes = [
    { cx: -0.28, cy: -0.94, cz: 0.22, w: 0.18, h: 0.16, d: 0.18, col: [239, 68, 68] },
    { cx: 0.26, cy: -0.95, cz: -0.18, w: 0.2, h: 0.14, d: 0.16, col: [56, 189, 248] },
    { cx: 0.05, cy: -0.96, cz: 0.32, w: 0.15, h: 0.12, d: 0.15, col: [250, 204, 21] }
  ];
  for (const b of boxes) {
    for (let i = 0; i < 220; i++) {
      const face = i % 6;
      let lx = rand(-b.w / 2, b.w / 2);
      let ly = rand(-b.h / 2, b.h / 2);
      let lz = rand(-b.d / 2, b.d / 2);
      if (face === 0) lx = b.w / 2;
      else if (face === 1) lx = -b.w / 2;
      else if (face === 2) ly = b.h / 2;
      else if (face === 3) ly = -b.h / 2;
      else if (face === 4) lz = b.d / 2;
      else lz = -b.d / 2;
      const isRibbon = Math.abs(lx) < b.w * 0.12 || Math.abs(lz) < b.d * 0.12;
      pts.push({
        x: b.cx + lx, y: b.cy + ly, z: b.cz + lz,
        r: isRibbon ? 255 : b.col[0],
        g: isRibbon ? 245 : b.col[1],
        b: isRibbon ? 180 : b.col[2],
        kind: 6, phase: rand(0, Math.PI * 2)
      });
    }
  }

  for (let i = 0; i < 720; i++) {
    const tier = Math.random();
    const ch = tier > 0.82 ? '*' : tier > 0.52 ? '+' : tier > 0.22 ? '.' : 'o';
    pts.push({
      x: rand(-3.4, 3.4), y: rand(-1.6, 1.6), z: rand(-1.8, 1.8),
      r: 210, g: 226, b: 248,
      kind: 5, snowChar: ch,
      phase: rand(0, Math.PI * 2),
      fallSpeed: rand(0.16, 0.38),
      driftAmp: rand(0.06, 0.22),
      driftFreq: rand(0.9, 2.0)
    });
  }

  return pts;
}

// ==========================================
// 2. 16×16 像素风小猫精灵矩阵
// ==========================================
const CAT_FRAMES = {
  idle: [
    '..OO......OO....',
    '.OPPO....OPPO...',
    '.OPBBOOOOBMPO...',
    '.OBBBBBBBMMBO...',
    'OBBMBBBBBBBMBO..',
    'OBBEBBBBBEBBBO..',
    'OBBEBBPBBBEBBBO.',
    'OBBWWWWWWWWBBO..',
    '.OOBWWWWWWBOO...',
    '..OBWWWWWWBO....',
    '..OBBWWWWBBO.OO.',
    '.OBBMBWWBBBBOOMO',
    '.OBBBOOBBOOBOBMO',
    '.OBBBOOBBOOBBOO.',
    '..OO..OO..OO....',
    '................'
  ],
  run1: [
    '................',
    '..OO......OO....',
    '.OPPO....OPPO...',
    '.OPBBOOOOBMPO...',
    '.OBBBBBBBMMBO...',
    'OBBMBBBBBBBMBO..',
    'OBBEBBBBBEBBBO..',
    'OBBEBBPBBBEBBBO.',
    'OBBWWWWWWWWBBO..',
    '.OOBWWWWWWBOO...',
    '..OBBWWWWBBO..OO',
    '.OBBMBWWBBBBBOOM',
    'OBBBO.OOBBBO.OO.',
    'OBBO...OBBO.....',
    '.OO.....OO......',
    '................'
  ],
  run2: [
    '..OO......OO....',
    '.OPPO....OPPO...',
    '.OPBBOOOOBMPO...',
    '.OBBBBBBBMMBO...',
    'OBBMBBBBBBBMBO..',
    'OBBEBBBBBEBBBO..',
    'OBBEBBPBBBEBBBO.',
    'OBBWWWWWWWWBBO..',
    '.OOBWWWWWWBOO...',
    '..OBBWWWWBBO....',
    '.OBBMBWWBBBBOO..',
    '.OBBBOOBBOOBBMO.',
    '..OBBO.OBBO.OO..',
    '...OO...OO......',
    '................',
    '................'
  ]
};

const CAT_SKINS = [
  { id: 'white', swatch: 'linear-gradient(135deg, #ffffff 55%, #38bdf8 55%)', O: '#3a3548', B: '#f8fafc', M: '#e2e8f0', W: '#ffffff', P: '#f9a8d4', E: '#38bdf8' },
  { id: 'black', swatch: 'linear-gradient(135deg, #1e2230 55%, #facc15 55%)', O: '#475569', B: '#141722', M: '#1e2436', W: '#283044', P: '#f472b6', E: '#facc15' },
  { id: 'blue', swatch: 'linear-gradient(135deg, #7c899b 55%, #34d399 55%)', O: '#2d3542', B: '#7c899b', M: '#647285', W: '#9aa6b8', P: '#f9a8d4', E: '#34d399' },
  { id: 'orange', swatch: 'linear-gradient(135deg, #f59e0b 55%, #fef3c7 55%)', O: '#452715', B: '#f59e0b', M: '#d97706', W: '#fef3c7', P: '#fda4af', E: '#1e293b' },
  { id: 'calico', swatch: 'linear-gradient(135deg, #fb923c 35%, #ffffff 35%, #ffffff 70%, #334155 70%)', O: '#3b3340', B: '#ffffff', M: '#fb923c', W: '#ffffff', P: '#f9a8d4', E: '#10b981' },
  { id: 'siamese', swatch: 'linear-gradient(135deg, #e7d7c1 55%, #5c4738 55%)', O: '#3b2c22', B: '#e7d7c1', M: '#5c4738', W: '#6b5344', P: '#f4a2b8', E: '#38bdf8' },
  { id: 'sakura', swatch: 'linear-gradient(135deg, #fbcfe8 55%, #60a5fa 55%)', O: '#5b3754', B: '#fce7f3', M: '#f9a8d4', W: '#fff1f2', P: '#f472b6', E: '#60a5fa' },
  { id: 'tuxedo', swatch: 'linear-gradient(135deg, #1e2433 55%, #ffffff 55%)', O: '#475569', B: '#1a1f2e', M: '#1a1f2e', W: '#f8fafc', P: '#f9a8d4', E: '#fbbf24' }
];

const HEART_PIXELS = [
  '.OO.OO.',
  'OPPPPPP',
  'OPPPPPP',
  '.OPPPP.',
  '..OPP..',
  '...O...'
];

const points = createScenePoints();
const chars = [' ', '.', ':', '-', '+', '*', '#', '%', '@'];
let width = 0, height = 0, cols = 0, rows = 0;
const cellW = 9, cellH = 15;
let targetYaw = 0, targetPitch = 0.08;
let curYaw = 0, curPitch = 0.08;

const savedLang = localStorage.getItem('hp_lang');
let currentLang = I18N[savedLang] ? savedLang : 'zh';

const savedSkinId = localStorage.getItem('hp_cat_skin');
const initialSkinIdx = Math.max(0, CAT_SKINS.findIndex((s) => s.id === savedSkinId));

const pixelCat = {
  x: 240, y: 420, targetX: 240, targetY: 420,
  dir: -1, isMoving: false, hasMouseMoved: false,
  skinIdx: initialSkinIdx, pxSize: 3.2, happyUntil: 0
};

// ==========================================
// 3. 行内下拉面板控制器（关东活动 & 留言板）
// ==========================================
const navToggleButtons = document.querySelectorAll('.nav-toggle-btn[data-drawer]');
const drawers = {
  events: document.getElementById('drawer-events'),
  guestbook: document.getElementById('drawer-guestbook')
};
let activeDrawer = null;

function setDrawer(name) {
  const next = activeDrawer === name ? null : name;
  activeDrawer = next;

  Object.entries(drawers).forEach(([key, el]) => {
    if (!el) return;
    const isOpen = key === next;
    if (!isOpen && el.contains(document.activeElement)) {
      document.activeElement.blur();
    }
    el.classList.toggle('open', isOpen);
    el.setAttribute('aria-hidden', String(!isOpen));
  });

  navToggleButtons.forEach((btn) => {
    const isOpen = btn.dataset.drawer === next;
    btn.classList.toggle('active', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });
}

navToggleButtons.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setDrawer(btn.dataset.drawer);
  });
});

document.querySelectorAll('[data-close-drawer]').forEach((btn) => {
  btn.addEventListener('click', () => setDrawer(null));
});

// ==========================================
// 4. 关东节日与圣诞集市模块（优先读 data/events.json，内置兜底）
// ==========================================
const DEFAULT_KANTO_EVENTS = [
  {
    area: { zh: '东京・明治神宫外苑', ja: '東京・明治神宮外苑', en: 'Tokyo · Meiji Jingu Gaien' },
    title: { zh: '东京圣诞集市 2026', ja: '東京クリスマスマーケット2026', en: 'Tokyo Christmas Market 2026' },
    date: '2026.11.21 – 12.25',
    summary: {
      zh: '高达 14 米的巨型圣诞金字塔与木屋市集，提供热红酒、德式香肠及手工艺品。',
      ja: '高さ14mのクリスマスピラミッドとヒュッテが並ぶ日本最大級のクリスマスマーケット。',
      en: 'Features a 14m Christmas pyramid, wooden huts, mulled wine, and German festive treats.'
    },
    url: 'https://tokyochristmas.net/'
  },
  {
    area: { zh: '神奈川・横滨红砖仓库', ja: '神奈川・横浜赤レンガ倉庫', en: 'Yokohama · Red Brick Warehouse' },
    title: { zh: 'Christmas Market in 横滨红砖仓库', ja: 'Christmas Market in 横浜赤レンガ倉庫', en: 'Yokohama Red Brick Christmas Market' },
    date: '2026.11.22 – 12.25',
    summary: {
      zh: '海港夜景搭配约 10 米高真冷杉圣诞树与灯光顶棚，夜晚氛围感拉满。',
      ja: '港の夜景とともに約10mの本物のモミの木ツリーとイルミネーションルーフを楽しめる定番イベント。',
      en: 'Harbor night views paired with a 10m real fir tree and canopy illuminations.'
    },
    url: 'https://www.yokohama-akarenga.jp/christmas/'
  },
  {
    area: { zh: '东京・六本木新城', ja: '東京・六本木ヒルズ', en: 'Tokyo · Roppongi Hills' },
    title: { zh: '六本木圣诞集市 & 榉树坂点灯', ja: '六本木ヒルズ クリスマスマーケット & けやき坂イルミ', en: 'Roppongi Hills Christmas & Keyakizaka' },
    date: '2026.11.23 – 12.25',
    summary: {
      zh: '重现德国斯图加特传统集市氛围，步行即达经典蓝白灯光东京塔机位。',
      ja: 'ドイツ・シュトゥットガルトの本格マーケットを再現。けやき坂の白銀イルミネーションも必見。',
      en: 'Authentic Stuttgart-style market steps away from the iconic blue-and-white Tokyo Tower view.'
    },
    url: 'https://www.roppongihills.com/'
  },
  {
    area: { zh: '东京・丸之内仲通', ja: '東京・丸の内仲通り', en: 'Tokyo · Marunouchi' },
    title: { zh: '丸之内香槟金冬日灯光秀', ja: '丸の内イルミネーション 2026', en: 'Marunouchi Champagne Gold Illumination' },
    date: '2026.11.14 – 2027.02.16',
    summary: {
      zh: '约 1.2 公里林荫道点亮香槟金色 LED，沿途设有圣诞限定快闪与热饮小摊。',
      ja: '約1.2kmの並木道がシャンパンゴールドに輝く恒例イベント。期間限定マーケットも開催。',
      en: 'Over 1.2 km of tree-lined avenue glowing in champagne gold with seasonal pop-up stalls.'
    },
    url: 'https://www.marunouchi.com/'
  }
];

let kantoEvents = DEFAULT_KANTO_EVENTS;
const eventsListEl = document.getElementById('events-list');
const dockEventsCount = document.getElementById('dock-events-count');

function pickLocalized(field) {
  if (typeof field === 'string') return field;
  return field?.[currentLang] || field?.zh || field?.ja || field?.en || '';
}

function renderKantoEvents() {
  if (dockEventsCount) dockEventsCount.textContent = String(kantoEvents.length);
  if (!eventsListEl) return;
  const dict = I18N[currentLang];
  eventsListEl.innerHTML = '';

  kantoEvents.forEach((ev) => {
    const card = document.createElement('article');
    card.className = 'event-card';

    const top = document.createElement('div');
    top.className = 'event-card-top';

    const title = document.createElement('div');
    title.className = 'event-name';
    title.textContent = pickLocalized(ev.title);

    const area = document.createElement('span');
    area.className = 'event-area';
    area.textContent = pickLocalized(ev.area);

    top.append(title, area);

    const date = document.createElement('div');
    date.className = 'event-date';
    date.textContent = `📅 ${ev.date}`;

    const summary = document.createElement('p');
    summary.className = 'event-summary';
    summary.textContent = pickLocalized(ev.summary);

    card.append(top, date, summary);

    if (ev.url) {
      const link = document.createElement('a');
      link.className = 'event-link';
      link.href = ev.url;
      link.target = '_blank';
      link.rel = 'noreferrer';
      link.textContent = dict.eventDetailLink;
      card.appendChild(link);
    }

    eventsListEl.appendChild(card);
  });
}

async function initKantoEvents() {
  renderKantoEvents();
  if (!eventsListEl || window.location.protocol === 'file:') return;
  try {
    const res = await fetch('./data/events.json', { cache: 'no-store' });
    if (!res.ok) return;
    const data = await res.json();
    if (Array.isArray(data?.events) && data.events.length > 0) {
      kantoEvents = data.events;
      renderKantoEvents();
    }
  } catch {
    // 尚未生成 data/events.json 时静默使用内置默认数据
  }
}

// ==========================================
// 5. 留言板存储层（Supabase 云端 + localStorage 兜底）
// ==========================================
const SUPABASE_CONFIG = {
  url: 'https://fcomchbuwltzxtiqlajm.supabase.co',
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZjb21jaGJ1d2x0enh0aXFsYWptIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYzNDEzMDYsImV4cCI6MjExMTkxNzMwNn0.5NGTowuoNUSs2Xq6Ke_E3Pm134hBilpTddxXc6Au0Lo',
  table: 'guestbook_messages'
};
const GB_STORAGE_KEY = 'hp_guestbook_entries_v1';
const gbForm = document.getElementById('gb-form');
const gbNameInput = document.getElementById('gb-name-input');
const gbMsgInput = document.getElementById('gb-msg-input');
const gbErrorEl = document.getElementById('gb-error');
const gbCounterEl = document.getElementById('gb-counter');
const gbListEl = document.getElementById('gb-list');
const gbCountPill = document.getElementById('gb-count');
const dockGbCount = document.getElementById('dock-gb-count');
const gbStorageBadge = document.getElementById('gb-storage-badge');
const gbSubmitBtn = document.getElementById('gb-submit-btn');

function isSupabaseConfigured() {
  return Boolean(SUPABASE_CONFIG.url && SUPABASE_CONFIG.anonKey);
}

function loadLocalMessages() {
  try {
    const raw = localStorage.getItem(GB_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalMessages(list) {
  try {
    localStorage.setItem(GB_STORAGE_KEY, JSON.stringify(list));
  } catch {
    // 忽略本地存储异常
  }
}

async function fetchCloudMessages() {
  const endpoint = `${SUPABASE_CONFIG.url.replace(/\/+$/, '')}/rest/v1/${SUPABASE_CONFIG.table}?select=id,name,content,created_at&order=created_at.desc&limit=50`;
  const res = await fetch(endpoint, {
    headers: {
      apikey: SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`
    }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const rows = await res.json();
  return rows.map((r) => ({
    id: r.id,
    name: r.name || '',
    text: r.content,
    createdAt: new Date(r.created_at).getTime()
  }));
}

async function insertCloudMessage(name, text) {
  const endpoint = `${SUPABASE_CONFIG.url.replace(/\/+$/, '')}/rest/v1/${SUPABASE_CONFIG.table}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_CONFIG.anonKey,
      Authorization: `Bearer ${SUPABASE_CONFIG.anonKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation'
    },
    body: JSON.stringify({ name, content: text })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const created = await res.json();
  const row = Array.isArray(created) ? created[0] : created;
  return {
    id: row?.id || `${Date.now()}`,
    name: row?.name || name,
    text: row?.content || text,
    createdAt: row?.created_at ? new Date(row.created_at).getTime() : Date.now()
  };
}

let messages = loadLocalMessages();
let isLoadingMessages = false;
let isSubmittingMessage = false;

function formatTimestamp(ts) {
  const d = new Date(ts);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function renderMessages() {
  if (dockGbCount) dockGbCount.textContent = String(messages.length);
  if (!gbForm || !gbListEl) return;
  const dict = I18N[currentLang];
  const cloudMode = isSupabaseConfigured();
  if (gbStorageBadge) gbStorageBadge.textContent = cloudMode ? dict.gbStorageCloud : dict.gbStorageLocal;
  if (gbCountPill) gbCountPill.textContent = dict.gbCount(messages.length);
  if (gbCounterEl && gbMsgInput) gbCounterEl.textContent = `${gbMsgInput.value.length} / 280`;
  if (gbSubmitBtn) {
    gbSubmitBtn.disabled = isSubmittingMessage;
    gbSubmitBtn.textContent = isSubmittingMessage ? dict.gbSubmitting : dict.gbSubmit;
  }

  gbListEl.innerHTML = '';
  if (isLoadingMessages && messages.length === 0) {
    const loading = document.createElement('div');
    loading.className = 'gb-empty';
    loading.textContent = dict.gbLoadingMsg;
    gbListEl.appendChild(loading);
    return;
  }

  if (messages.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'gb-empty';
    empty.textContent = dict.gbEmptyMsg;
    gbListEl.appendChild(empty);
    return;
  }

  messages.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'gb-item';

    const top = document.createElement('div');
    top.className = 'gb-item-top';

    const author = document.createElement('span');
    author.className = 'gb-author';
    author.textContent = item.name || dict.gbAnon;

    const meta = document.createElement('div');
    meta.className = 'gb-meta';

    const timeEl = document.createElement('span');
    timeEl.textContent = formatTimestamp(item.createdAt);

    meta.appendChild(timeEl);

    if (!cloudMode) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'gb-del';
      delBtn.textContent = dict.gbDelete;
      delBtn.addEventListener('click', () => {
        messages = messages.filter((m) => m.id !== item.id);
        saveLocalMessages(messages);
        renderMessages();
      });
      meta.appendChild(delBtn);
    }

    top.append(author, meta);

    const content = document.createElement('p');
    content.className = 'gb-content';
    content.textContent = item.text;

    card.append(top, content);
    gbListEl.appendChild(card);
  });
}

async function initMessages() {
  if (!gbForm) return;
  if (!isSupabaseConfigured()) {
    renderMessages();
    return;
  }
  isLoadingMessages = true;
  renderMessages();
  try {
    const cloudList = await fetchCloudMessages();
    messages = cloudList;
    saveLocalMessages(messages);
  } catch {
    // 离线或配置未就绪时保留本地缓存
  } finally {
    isLoadingMessages = false;
    renderMessages();
  }
}

async function submitMessage() {
  if (!gbForm || isSubmittingMessage) return;
  const dict = I18N[currentLang];
  const name = gbNameInput.value.trim();
  const text = gbMsgInput.value.trim();

  if (!text) {
    if (gbErrorEl) gbErrorEl.textContent = dict.gbErrEmpty;
    gbMsgInput.focus();
    return;
  }
  if (text.length > 280) {
    if (gbErrorEl) gbErrorEl.textContent = dict.gbErrTooLong;
    return;
  }

  if (gbErrorEl) gbErrorEl.textContent = '';

  if (!isSupabaseConfigured()) {
    messages.unshift({
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      text,
      createdAt: Date.now()
    });
    saveLocalMessages(messages);
    gbMsgInput.value = '';
    pixelCat.happyUntil = performance.now() + 1400;
    renderMessages();
    return;
  }

  isSubmittingMessage = true;
  renderMessages();
  try {
    const savedItem = await insertCloudMessage(name, text);
    messages.unshift(savedItem);
    saveLocalMessages(messages);
    gbMsgInput.value = '';
    pixelCat.happyUntil = performance.now() + 1400;
  } catch {
    if (gbErrorEl) gbErrorEl.textContent = dict.gbErrNetwork;
  } finally {
    isSubmittingMessage = false;
    renderMessages();
  }
}

if (gbForm) {
  gbForm.addEventListener('submit', (e) => {
    e.preventDefault();
    submitMessage();
  });

  gbMsgInput.addEventListener('input', () => {
    if (gbErrorEl) gbErrorEl.textContent = '';
    if (gbCounterEl) gbCounterEl.textContent = `${gbMsgInput.value.length} / 280`;
  });

  gbMsgInput.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      submitMessage();
    }
  });
}

// ==========================================
// 6. 顶栏菜单、三语切换与小猫换肤
// ==========================================
const langGroup = document.getElementById('lang-group');
const langBtn = document.getElementById('lang-btn');
const settingsGroup = document.getElementById('settings-group');
const settingsBtn = document.getElementById('settings-btn');
const skinGrid = document.getElementById('skin-grid');
const skinNameLabel = document.getElementById('cat-skin-name');

function closeAllPopovers(exceptGroup = null) {
  [langGroup, settingsGroup].forEach((grp) => {
    if (grp && grp !== exceptGroup) {
      grp.classList.remove('open');
      const btn = grp.querySelector('button[aria-expanded]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    }
  });
}

if (langBtn) {
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !langGroup.classList.contains('open');
    closeAllPopovers(langGroup);
    langGroup.classList.toggle('open', willOpen);
    langBtn.setAttribute('aria-expanded', String(willOpen));
  });
}

if (settingsBtn) {
  settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !settingsGroup.classList.contains('open');
    closeAllPopovers(settingsGroup);
    settingsGroup.classList.toggle('open', willOpen);
    settingsBtn.setAttribute('aria-expanded', String(willOpen));
  });
}

document.addEventListener('click', (e) => {
  const topbar = document.getElementById('topbar-controls');
  if (topbar && !topbar.contains(e.target)) {
    closeAllPopovers();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeAllPopovers();
    setDrawer(null);
  }
});

function getSkinLabel(skinId, field = 'name') {
  return I18N[currentLang].skins[skinId]?.[field] || I18N.zh.skins[skinId][field];
}

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : 'zh';
  localStorage.setItem('hp_lang', currentLang);
  const dict = I18N[currentLang];
  const isAboutPage = Boolean(document.getElementById('about-title'));

  document.documentElement.lang = dict.htmlLang;
  document.title = isAboutPage ? dict.docTitleAbout : dict.docTitleHome;

  setTextIfExists('lang-current-badge', dict.badge);
  setTextIfExists('settings-btn-text', dict.settingsBtn);
  setTextIfExists('skin-popover-title', dict.skinTitle);
  setTextIfExists('hero-badge', dict.heroBadge);
  setTextIfExists('hero-title', dict.heroTitle);
  setTextIfExists('btn-about', dict.btnAbout);
  setTextIfExists('btn-back-home', dict.btnBackHome);
  setTextIfExists('btn-github', dict.btnGithub);
  setTextIfExists('dock-events-label', dict.dockEvents);
  setTextIfExists('dock-gb-label', dict.dockGuestbook);
  setTextIfExists('events-title', dict.eventsTitle);
  setTextIfExists('events-subtitle', dict.eventsSubtitle);
  setTextIfExists('about-badge', dict.aboutBadge);
  setTextIfExists('about-title', dict.aboutTitle);
  setTextIfExists('section-projects', dict.secProjects);
  setTextIfExists('proj1-title', dict.proj1Title);
  setTextIfExists('proj1-desc', dict.proj1Desc);
  setTextIfExists('proj2-title', dict.proj2Title);
  setTextIfExists('proj2-desc', dict.proj2Desc);
  setTextIfExists('proj3-title', dict.proj3Title);
  setTextIfExists('proj3-desc', dict.proj3Desc);
  setTextIfExists('gb-title', dict.gbTitle);

  if (gbNameInput) gbNameInput.placeholder = dict.gbNamePlaceholder;
  if (gbMsgInput) gbMsgInput.placeholder = dict.gbMsgPlaceholder;
  if (gbErrorEl) gbErrorEl.textContent = '';

  document.querySelectorAll('.lang-item').forEach((item) => {
    item.classList.toggle('active', item.dataset.lang === currentLang);
  });

  const activeSkin = CAT_SKINS[pixelCat.skinIdx];
  if (skinNameLabel) skinNameLabel.textContent = getSkinLabel(activeSkin.id, 'name');
  document.querySelectorAll('.skin-option').forEach((opt, i) => {
    const s = CAT_SKINS[i];
    opt.title = getSkinLabel(s.id, 'name');
    const shortEl = opt.querySelector('.skin-short-label');
    if (shortEl) shortEl.textContent = getSkinLabel(s.id, 'short');
  });

  renderKantoEvents();
  renderMessages();
}

document.querySelectorAll('.lang-item').forEach((item) => {
  item.addEventListener('click', (e) => {
    e.stopPropagation();
    applyLanguage(item.dataset.lang);
    closeAllPopovers();
  });
});

function setCatSkin(idx) {
  pixelCat.skinIdx = idx;
  pixelCat.happyUntil = performance.now() + 1400;
  const skin = CAT_SKINS[idx];
  if (skinNameLabel) skinNameLabel.textContent = getSkinLabel(skin.id, 'name');
  localStorage.setItem('hp_cat_skin', skin.id);

  document.querySelectorAll('.skin-option').forEach((opt, i) => {
    opt.classList.toggle('active', i === idx);
  });
}

if (skinGrid) {
  CAT_SKINS.forEach((skin, idx) => {
    const opt = document.createElement('button');
    opt.type = 'button';
    opt.className = 'skin-option' + (idx === pixelCat.skinIdx ? ' active' : '');

    const dot = document.createElement('span');
    dot.className = 'swatch-dot';
    dot.style.background = skin.swatch;

    const label = document.createElement('span');
    label.className = 'skin-short-label';

    opt.append(dot, label);
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      setCatSkin(idx);
    });
    skinGrid.appendChild(opt);
  });
}

applyLanguage(currentLang);
initKantoEvents();
initMessages();

// ==========================================
// 7. 画布动画渲染循环
// ==========================================
function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.font = 'bold 12px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  ctx.textBaseline = 'top';
  cols = Math.floor(width / cellW);
  rows = Math.floor(height / cellH);

  if (!pixelCat.hasMouseMoved) {
    pixelCat.x = width * 0.24;
    pixelCat.y = height * 0.68;
    pixelCat.targetX = pixelCat.x;
    pixelCat.targetY = pixelCat.y;
  }
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
  targetYaw = (e.clientX / width - 0.5) * 0.85;
  targetPitch = 0.08 + (e.clientY / height - 0.5) * 0.45;

  pixelCat.hasMouseMoved = true;
  pixelCat.targetX = e.clientX;
  pixelCat.targetY = e.clientY;
});
resize();

function drawPixelCat(now, t) {
  if (!pixelCat.hasMouseMoved) {
    pixelCat.targetX = width * 0.24 + Math.cos(t * 0.6) * 90;
    pixelCat.targetY = height * 0.68 + Math.sin(t * 0.9) * 35;
  }

  const dx = pixelCat.targetX - pixelCat.x;
  const dy = pixelCat.targetY - pixelCat.y;
  const dist = Math.hypot(dx, dy);

  if (dist > 30) {
    pixelCat.isMoving = true;
    const speed = Math.min(8.2, 2.5 + dist * 0.05);
    pixelCat.x += (dx / dist) * speed;
    pixelCat.y += (dy / dist) * speed;
    if (Math.abs(dx) > 2) {
      pixelCat.dir = dx > 0 ? 1 : -1;
    }
  } else {
    pixelCat.isMoving = false;
  }

  let frameKey = 'idle';
  if (pixelCat.isMoving) {
    frameKey = Math.floor(t * 10) % 2 === 0 ? 'run1' : 'run2';
  }
  const grid = CAT_FRAMES[frameKey];
  const pal = CAT_SKINS[pixelCat.skinIdx];
  const ps = pixelCat.pxSize;
  const spriteW = 16 * ps;
  const spriteH = 16 * ps;

  const isHappy = now < pixelCat.happyUntil;
  const bounceY = isHappy
    ? -Math.abs(Math.sin(t * 14)) * 7
    : pixelCat.isMoving
      ? -Math.abs(Math.sin(t * 10)) * 3
      : Math.sin(t * 3.2) * 1.2;

  const originX = Math.round(pixelCat.x - spriteW / 2);
  const originY = Math.round(pixelCat.y - spriteH / 2 + bounceY);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(originX + 3 * ps, Math.round(pixelCat.y + spriteH / 2 - 2 * ps), 9 * ps, 1.5 * ps);

  const isBlinking = !pixelCat.isMoving && Math.sin(t * 2.1) > 0.965;

  for (let r = 0; r < 16; r++) {
    const rowStr = grid[r];
    for (let c = 0; c < 16; c++) {
      const srcCol = pixelCat.dir === -1 ? c : 15 - c;
      const code = rowStr[srcCol];
      if (code === '.') continue;

      if (code === 'E' && isBlinking) {
        ctx.fillStyle = pal.O;
      } else {
        ctx.fillStyle = pal[code] || pal.B;
      }

      ctx.fillRect(
        originX + c * ps,
        originY + r * ps,
        Math.ceil(ps),
        Math.ceil(ps)
      );
    }
  }

  if (isHappy || (!pixelCat.isMoving && Math.sin(t * 2.4) > 0.25)) {
    const hPs = 2.4;
    const floatY = Math.sin(t * 4.5) * 3;
    const hx = Math.round(pixelCat.x - (7 * hPs) / 2);
    const hy = Math.round(originY - 7 * hPs - 4 + floatY);
    for (let r = 0; r < HEART_PIXELS.length; r++) {
      for (let c = 0; c < HEART_PIXELS[r].length; c++) {
        const ch = HEART_PIXELS[r][c];
        if (ch === '.') continue;
        ctx.fillStyle = ch === 'O' ? '#831843' : '#f472b6';
        ctx.fillRect(hx + c * hPs, hy + r * hPs, Math.ceil(hPs), Math.ceil(hPs));
      }
    }
  }
}

const start = performance.now();

function render(now) {
  const t = (now - start) / 1000;
  ctx.fillStyle = '#060911';
  ctx.fillRect(0, 0, width, height);

  curYaw += (targetYaw - curYaw) * 0.06;
  curPitch += (targetPitch - curPitch) * 0.06;

  const yaw = t * 0.58 + curYaw;
  const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
  const cosP = Math.cos(curPitch), sinP = Math.sin(curPitch);

  const treeCenterX = width > 768 ? cols * 0.70 : cols * 0.52;
  const treeCenterY = rows * 0.54;
  const fov = Math.min(cols, rows * 1.45) * 1.15;

  const zBuf = new Float32Array(cols * rows).fill(Infinity);
  const cellR = new Uint8Array(cols * rows);
  const cellG = new Uint8Array(cols * rows);
  const cellB = new Uint8Array(cols * rows);
  const cellCh = new Array(cols * rows).fill('');

  for (let i = 0; i < points.length; i++) {
    const pt = points[i];

    if (pt.kind === 5) {
      const yFall = 1.6 - (((1.6 - pt.y) + t * pt.fallSpeed) % 3.2);
      const xSway = pt.x + Math.sin(t * pt.driftFreq + pt.phase) * pt.driftAmp - curYaw * (pt.z * 0.18);
      const zSnow = pt.z + Math.cos(t * 0.7 + pt.phase) * 0.08;

      const camZ = zSnow + 2.85;
      if (camZ <= 0.4) continue;

      const sx = Math.floor(cols * 0.5 + (xSway / camZ) * fov);
      const sy = Math.floor(rows * 0.5 - (yFall / camZ) * (fov * 0.65));

      if (sx < 0 || sx >= cols || sy < 0 || sy >= rows) continue;

      const idx = sy * cols + sx;
      if (camZ < zBuf[idx]) {
        zBuf[idx] = camZ;
        const depthFactor = Math.max(0.35, Math.min(1.25, 3.1 / camZ));
        const shimmer = 0.75 + 0.25 * Math.sin(t * 2.8 + pt.phase);
        const mult = 0.52 * depthFactor * shimmer;

        cellR[idx] = Math.min(255, Math.floor(pt.r * mult));
        cellG[idx] = Math.min(255, Math.floor(pt.g * mult));
        cellB[idx] = Math.min(255, Math.floor(pt.b * mult));
        cellCh[idx] = pt.snowChar;
      }
      continue;
    }

    const x1 = pt.x * cosY + pt.z * sinY;
    const z1 = -pt.x * sinY + pt.z * cosY;
    const y2 = pt.y * cosP - z1 * sinP;
    const z2 = pt.y * sinP + z1 * cosP;

    const camZ = z2 + 2.85;
    if (camZ <= 0.35) continue;

    const sx = Math.floor(treeCenterX + (x1 / camZ) * fov);
    const sy = Math.floor(treeCenterY - (y2 / camZ) * (fov * 0.65));

    if (sx < 0 || sx >= cols || sy < 0 || sy >= rows) continue;

    const idx = sy * cols + sx;
    if (camZ < zBuf[idx]) {
      zBuf[idx] = camZ;

      const depthFactor = Math.max(0.28, Math.min(1.25, 3.2 / camZ));
      let mult = 0.68 * depthFactor;

      if (pt.kind === 3) {
        mult = (0.7 + 0.55 * Math.sin(t * 4.5 + pt.phase)) * Math.min(1.2, depthFactor);
      }

      const r = Math.min(255, Math.floor(pt.r * mult));
      const g = Math.min(255, Math.floor(pt.g * mult));
      const b = Math.min(255, Math.floor(pt.b * mult));

      cellR[idx] = r;
      cellG[idx] = g;
      cellB[idx] = b;

      if (pt.kind === 3) {
        cellCh[idx] = '@';
      } else {
        const lum = (r + g + b) / (3 * 255);
        const chIdx = Math.max(1, Math.min(chars.length - 1, Math.floor(lum * chars.length * 1.15)));
        cellCh[idx] = chars[chIdx];
      }
    }
  }

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const idx = y * cols + x;
      const ch = cellCh[idx];
      if (!ch) continue;
      ctx.fillStyle = `rgb(${cellR[idx]},${cellG[idx]},${cellB[idx]})`;
      ctx.fillText(ch, x * cellW, y * cellH);
    }
  }

  drawPixelCat(now, t);

  requestAnimationFrame(render);
}

requestAnimationFrame(render);
