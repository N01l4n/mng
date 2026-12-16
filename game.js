'use strict';

(() => {
  /* ==========================================================================
     1. 18 RARETÉS (DU COMMUN À L'OMNIVERSAL) + 200 MINERAIS
     ========================================================================== */
  const RARITIES = [
    { name: 'Common',     rank: 1,  color: '#94a3b8', shards: 2 },
    { name: 'Uncommon',   rank: 2,  color: '#4ade80', shards: 8 },
    { name: 'Rare',       rank: 3,  color: '#38bdf8', shards: 25 },
    { name: 'Epic',       rank: 4,  color: '#c084fc', shards: 80 },
    { name: 'Legendary',  rank: 5,  color: '#fbbf24', shards: 250 },
    { name: 'Mythical',   rank: 6,  color: '#f472b6', shards: 900 },
    { name: 'Godly',      rank: 7,  color: '#fb7185', shards: 3200 },
    { name: 'Exotic',     rank: 8,  color: '#2dd4bf', shards: 12000 },
    { name: 'Celestial',  rank: 9,  color: '#60a5fa', shards: 45000 },
    { name: 'Cosmic',     rank: 10, color: '#818cf8', shards: 160000 },
    { name: 'Heavenly',   rank: 11, color: '#fde047', shards: 550000 },
    { name: 'Empyrean',   rank: 12, color: '#fb923c', shards: 1800000 },
    { name: 'Paradoxal',  rank: 13, color: '#e879f9', shards: 5500000 },
    { name: 'Primeval',   rank: 14, color: '#a3e635', shards: 15000000 },
    { name: 'Forsaken',   rank: 15, color: '#ef4444', shards: 45000000 },
    { name: 'Infinity',   rank: 16, color: '#ffffff', shards: 140000000 },
    { name: 'Singularity',rank: 17, color: '#00f5d4', shards: 500000000 },
    { name: 'Omniversal', rank: 18, color: '#ffbe0b', shards: 2500000000 }
  ];
  const RARITY_MAP = Object.fromEntries(RARITIES.map(r => [r.name, r]));

  // 143 minerais d'origine + 57 nouveaux minerais = 200 minerais !
  const MINERALS = [
    // --- ORIGINAUX ---
    ['Stone', 6, 'Common'], ['Dark Stone', 6, 'Common'], ['Granite', 6, 'Common'],
    ['Andesite', 6, 'Common'], ['Obsidian', 6, 'Common'], ['Diorite', 6, 'Common'],
    ['Coal', 20, 'Common'], ['Copper', 20, 'Common'], ['Sand', 25, 'Common'],
    ['Bronze', 250, 'Common'], ['Gold', 300, 'Common'], ['Celestine', 300, 'Common'],
    ['Chlorite', 300, 'Common'], ['Salt', 450, 'Common'],
    ['Amber', 1000, 'Uncommon'], ['Nickel', 1250, 'Uncommon'], ['Magnetite', 1500, 'Uncommon'],
    ['Diamond', 2000, 'Uncommon'], ['Steel', 2000, 'Uncommon'], ['Bismuth', 2000, 'Uncommon'],
    ['Calcium', 3000, 'Rare'], ['Palladium', 3000, 'Rare'], ['Ancient Bronze', 4750, 'Rare'],
    ['Cobalt', 5450, 'Rare'], ['Citrine', 5500, 'Rare'], ['Chroma Contaris', 5565, 'Rare'],
    ['Lapis Lazuli', 7500, 'Rare'],
    ['Chrysoberyl', 10500, 'Epic'], ['Aquamarine', 12500, 'Epic'], ['Musgravite', 12500, 'Epic'],
    ['Magnesium', 13215, 'Epic'], ['Narox', 20000, 'Epic'], ['Core Fragment', 22000, 'Epic'],
    ['Bluesteel', 22500, 'Epic'], ['Painite', 24200, 'Epic'],
    ['Emerald Kop Crystal', 25000, 'Legendary'], ['Osmium', 27100, 'Legendary'], ['Pyrite', 27500, 'Legendary'],
    ['Delectium', 40000, 'Legendary'], ['Incinderium', 45000, 'Legendary'], ['Petrified Wood', 48750, 'Legendary'],
    ['Black Diamond', 48980, 'Legendary'], ['Aerialite', 50000, 'Legendary'], ['Sunstone', 55000, 'Legendary'],
    ['Adurite', 65000, 'Legendary'], ['Coldfirium', 65200, 'Legendary'], ['Viridian', 65500, 'Legendary'],
    ['Alexandrite', 73000, 'Legendary'],
    ['Solid Bromine', 85000, 'Mythical'], ['Teketite', 90000, 'Mythical'], ['Tanzanite', 95550, 'Mythical'],
    ['Elysian', 120555, 'Mythical'], ['Spatializine', 122500, 'Mythical'], ['Rainbonite', 150000, 'Mythical'],
    ['Elusium', 155000, 'Mythical'], ['Soulstone', 185000, 'Mythical'], ['Calibrite', 225000, 'Mythical'],
    ['Jet', 255000, 'Mythical'], ['Vanadinite', 300000, 'Mythical'], ['Solarite', 500000, 'Mythical'],
    ['Zefendium', 507000, 'Mythical'], ['Alternium', 525000, 'Mythical'], ['Lanthanite', 584000, 'Mythical'],
    ['Chromatite', 875000, 'Mythical'],
    ['Promethium', 198500, 'Godly'], ['Galaxite', 300000, 'Godly'], ['Unobtainium', 630000, 'Godly'],
    ['Nilaxite', 666666, 'Godly'], ['Nocturnite', 670000, 'Godly'], ['Ascendium', 900000, 'Godly'],
    ['Newtonium', 755050, 'Exotic'], ['Vanessium', 1700000, 'Exotic'], ['Elexinite', 2121000, 'Exotic'],
    ['Thundarian', 2400000, 'Exotic'], ['Exolite', 2432100, 'Exotic'], ['Aegistone', 2800000, 'Exotic'],
    ['Freon', 3333333, 'Exotic'], ['Poiseon', 3333333, 'Exotic'], ['Flaeon', 3333333, 'Exotic'],
    ['Scertanium', 3500000, 'Exotic'], ['Snoblintium', 4200000, 'Exotic'], ['Astatine', 4200000, 'Exotic'],
    ['Neptunium', 4390000, 'Exotic'], ['Lunarisite', 5000000, 'Exotic'], ['Combustal', 5500000, 'Exotic'],
    ['Temporum', 5555555, 'Exotic'], ['Blazuine', 5700000, 'Exotic'],
    ['Acceleratium', 7820000, 'Celestial'], ['Vitrilyx', 9000000, 'Celestial'], ['Ornalium', 9100000, 'Celestial'],
    ['Astralite', 12500000, 'Celestial'], ['Stellum', 14000000, 'Celestial'], ['Euclideum', 14142135, 'Celestial'],
    ['Solarium', 15000000, 'Celestial'], ['Cometium', 16000000, 'Celestial'], ['Nebulite', 18000000, 'Celestial'],
    ['Galaxium', 20000000, 'Celestial'], ['Suncindium', 20500000, 'Celestial'], ['Cleopatrite', 22500000, 'Celestial'],
    ['Pasivium', 21200000, 'Cosmic'], ['Aether', 22000000, 'Cosmic'], ['Hourglass Of Balance', 22450000, 'Cosmic'],
    ['Andromeda', 25300000, 'Cosmic'], ['Scarfyte', 25500000, 'Cosmic'], ['Azuryl', 26700000, 'Cosmic'],
    ['Xynarium', 28000000, 'Cosmic'], ['Speatrium', 29200000, 'Cosmic'], ['Quandrium', 29290000, 'Cosmic'],
    ['Glacielle', 31400000, 'Cosmic'], ['Trinitium', 33333333, 'Cosmic'], ['Luminatite', 34350000, 'Cosmic'],
    ['Sentient Viscera', 34500000, 'Cosmic'], ['Erodimium', 35900000, 'Cosmic'], ['Scotthium', 39500000, 'Cosmic'],
    ['Exoretic', 40000000, 'Cosmic'], ['Pastelorium', 43000000, 'Cosmic'], ['Lucidium', 43211234, 'Cosmic'],
    ['Albinite', 44444444, 'Cosmic'],
    ['Polarium', 50000005, 'Heavenly'], ['Cybernetium', 52400000, 'Heavenly'], ['Elementium', 54000000, 'Heavenly'],
    ['Inkonium', 62700000, 'Heavenly'], ['Dyronsinite', 63000000, 'Heavenly'], ['Gargantium', 71300000, 'Heavenly'],
    ['Magnetyx', 74500000, 'Heavenly'], ['Aetherium', 80000000, 'Heavenly'], ['Candilium', 82000000, 'Heavenly'],
    ['Vaporwave Crystal', 90000000, 'Heavenly'], ['Clyderium', 100000000, 'Heavenly'], ['Endozivite', 247010000, 'Heavenly'],
    ['Idolium', 170000000, 'Empyrean'], ['Scribbal', 200000000, 'Empyrean'], ['Terratomere', 213200000, 'Empyrean'],
    ['Sirius A', 255000000, 'Empyrean'],
    ['Inclemetite', 386000000, 'Paradoxal'], ['Illusory Bubblegram', 426800050, 'Paradoxal'],
    ['Nyctophyte', 538000000, 'Primeval'],
    ['Dynamo of Fate', 750000000, 'Forsaken'], ['Quectiatricto', 777777777, 'Forsaken'],
    ['Eternium', 578000000, 'Infinity'], ['Cacarium', 5000000000, 'Infinity'],
    // --- 57 NOUVEAUX MINERAIS (V2 OVERDRIVE) ---
    ['Quartzite', 12, 'Common'], ['Hematite', 18, 'Common'], ['Basalt', 28, 'Common'],
    ['Iron Ore', 40, 'Common'], ['Tin', 65, 'Common'], ['Zinc', 110, 'Common'],
    ['Silver', 600, 'Uncommon'], ['Quartz Rose', 850, 'Uncommon'], ['Malachite', 1150, 'Uncommon'],
    ['Titanium', 1750, 'Uncommon'], ['Platinum', 2400, 'Uncommon'],
    ['Ruby', 3600, 'Rare'], ['Sapphire', 4100, 'Rare'], ['Emerald', 4800, 'Rare'],
    ['Amethyst', 6200, 'Rare'], ['Opal', 8400, 'Rare'], ['Topaz', 9200, 'Rare'],
    ['Iridium', 11800, 'Epic'], ['Kryptonite', 15500, 'Epic'], ['Mithril', 18200, 'Epic'],
    ['Orichalcum', 21500, 'Epic'], ['Volcanite', 23800, 'Epic'],
    ['Vibranium', 34000, 'Legendary'], ['Adamantium', 42000, 'Legendary'], ['Dragonstone', 58000, 'Legendary'],
    ['Phoenix Ember', 69000, 'Legendary'], ['Starlight Shard', 79000, 'Legendary'],
    ['Chronolite', 135000, 'Mythical'], ['Voidstone', 210000, 'Mythical'], ['Frostcore', 340000, 'Mythical'],
    ['Plasma Quartz', 460000, 'Mythical'], ['Eclipse Gem', 720000, 'Mythical'],
    ['Pulsar Core', 480000, 'Godly'], ['Supernova Dust', 740000, 'Godly'], ['Astral Prism', 850000, 'Godly'],
    ['Quasar Crystal', 1950000, 'Exotic'], ['Dark Matter', 3100000, 'Exotic'], ['Antimatter Core', 4800000, 'Exotic'],
    ['Tachyon Shard', 10500000, 'Celestial'], ['Hyperion Gem', 17200000, 'Celestial'], ['Nova Halo', 21000000, 'Celestial'],
    ['Event Horizon', 27500000, 'Cosmic'], ['Nebula Heart', 37000000, 'Cosmic'], ['Wormhole Core', 46000000, 'Cosmic'],
    ['Seraphinite', 68000000, 'Heavenly'], ['Aurelia Prime', 95000000, 'Heavenly'],
    ['Solar Sovereign', 190000000, 'Empyrean'], ['Chronos Reliquary', 285000000, 'Empyrean'],
    ['Schrodinger Crystal', 410000000, 'Paradoxal'], ['Entropy Mirror', 495000000, 'Paradoxal'],
    ['Genesis Core', 610000000, 'Primeval'], ['Primordial Spark', 690000000, 'Primeval'],
    ['Oblivionite', 880000000, 'Forsaken'], ['Abyssal Crown', 999999999, 'Forsaken'],
    ['Zero Point Crystal', 2500000000, 'Infinity'],
    ['Singularity Core', 10000000000, 'Singularity'], ['Quantum Lattice', 25000000000, 'Singularity'],
    ['Hypernova Heart', 60000000000, 'Singularity'],
    ['Cosmic Sovereign', 250000000000, 'Omniversal'], ['Omniversal Heart', 1000000000000, 'Omniversal']
  ].map(([name, denom, rarity]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
    name,
    denom,
    chance: 1 / denom,
    rarity
  }));

  function formatDenom(n) {
    if (n >= 1e12) return (n / 1e12).toFixed(1).replace(/\.0$/, '') + 'T';
    if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
    return String(n);
  }

  function formatNum(n) {
    if (n >= 1e12) return (n / 1e12).toFixed(2) + 'T';
    if (n >= 1e9) return (n / 1e9).toFixed(2) + 'B';
    if (n >= 1e6) return (n / 1e6).toFixed(2) + 'M';
    if (n >= 1e3) return (n / 1e3).toFixed(1) + 'K';
    return String(Math.floor(n));
  }

  const BIOMES = [
    { id: 0, name: 'Surface',     luck: 1,  cost: 0 },
    { id: 1, name: 'Cristaux',    luck: 2,  cost: 1500 },
    { id: 2, name: 'Magma',       luck: 5,  cost: 25000 },
    { id: 3, name: 'Abysses',     luck: 14, cost: 400000 },
    { id: 4, name: 'Singularité', luck: 40, cost: 8000000 }
  ];

  const PICKAXES = [
    { name: 'Pioche de Pierre',   power: 1,   cost: 0 },
    { name: 'Pioche en Fer',      power: 2,   cost: 120 },
    { name: 'Pioche en Diamant',  power: 4,   cost: 900 },
    { name: 'Pioche Obsidienne',  power: 8,   cost: 6500 },
    { name: 'Foreuse Plasma',     power: 16,  cost: 45000 },
    { name: 'Laser Quantique',    power: 35,  cost: 350000 },
    { name: 'Rayon Stellaire',    power: 75,  cost: 3000000 },
    { name: 'Fendeur Singularity',power: 150, cost: 35000000 }
  ];

  const LUCK_TIERS = [
    { mult: 1,   cost: 0 },
    { mult: 2,   cost: 200 },
    { mult: 4,   cost: 1800 },
    { mult: 9,   cost: 14000 },
    { mult: 22,  cost: 120000 },
    { mult: 55,  cost: 1000000 },
    { mult: 140, cost: 12000000 },
    { mult: 350, cost: 150000000 }
  ];

  const AUTO_TIERS = [
    { ms: 900, cost: 0 },
    { ms: 550, cost: 300 },
    { ms: 320, cost: 3500 },
    { ms: 180, cost: 40000 },
    { ms: 90,  cost: 600000 }
  ];

  const FUNNY_MESSAGES = [
    'Tu as frappé un rocher... et il a répondu !',
    'Du RNG cosmique pur et dur.',
    'Un filon brillant vibre sous ta pioche...',
    'Tu mines plus vite qu\'un laser orbital !',
    'Les minéraux légendaires tremblent déjà.',
    'Encore un clic... le prochain sera peut être Singularity !',
    'Chaleur intense détectée dans la faille.',
    'Un éclat inconnu résonne dans les profondeurs.',
    'Maître absolu de la pioche quantique.'
  ];

  /* ==========================================================================
     2. ÉTAT & SAUVEGARDE LOCALSTORAGE
     ========================================================================== */
  const SAVE_KEY = 'mng_rex_v2_save';
  let state = {
    inv: {},
    shards: 0,
    totalRolls: 0,
    totalMined: 0,
    pickLvl: 0,
    luckLvl: 0,
    autoLvl: 0,
    biome: 0,
    unlockedBiomes: [0],
    rebirths: 0,
    achievements: {},
    feverCount: 0,
    sound: true
  };

  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch (_) {}

  let fever = 0;
  let feverActiveUntil = 0;
  let autoMineOn = false;
  let autoTimer = null;
  let showMissing = false;
  let sortMode = 'rarity';
  let adminUnlocked = false;
  let lastBannerTimer = null;

  function saveState() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function hasRarityMin(minRank) {
    return Object.keys(state.inv).some(id => {
      const m = MINERALS.find(x => x.id === id);
      return m && RARITY_MAP[m.rarity].rank >= minRank;
    });
  }

  const ACHIEVEMENTS = [
    { id: 'r1',     name: 'Premier Coup',       desc: 'Effectuer 1 roll',                  check: () => state.totalRolls >= 1 },
    { id: 'r100',   name: 'Mineur Lancé',       desc: 'Effectuer 100 rolls',               check: () => state.totalRolls >= 100 },
    { id: 'r1000',  name: 'Machine à Miner',    desc: 'Effectuer 1 000 rolls',             check: () => state.totalRolls >= 1000 },
    { id: 'r10k',   name: 'Forage Industriel',  desc: 'Effectuer 10 000 rolls',            check: () => state.totalRolls >= 10000 },
    { id: 'c10',    name: 'Collectionneur',     desc: 'Découvrir 10 minerais uniques',     check: () => Object.keys(state.inv).length >= 10 },
    { id: 'c40',    name: 'Géologue',           desc: 'Découvrir 40 minerais uniques',     check: () => Object.keys(state.inv).length >= 40 },
    { id: 'c100',   name: 'Archiviste Stellaire',desc: 'Découvrir 100 minerais uniques',   check: () => Object.keys(state.inv).length >= 100 },
    { id: 'c200',   name: 'Codex Complet',      desc: 'Découvrir les 200 minerais',        check: () => Object.keys(state.inv).length >= MINERALS.length },
    { id: 'rare',   name: 'Lueur Épique',       desc: 'Trouver un minerai Epic ou plus',   check: () => hasRarityMin(4) },
    { id: 'leg',    name: 'Légende Vivante',    desc: 'Trouver un minerai Legendary+',     check: () => hasRarityMin(5) },
    { id: 'myth',   name: 'Mythe Débloqué',     desc: 'Trouver un minerai Mythical+',      check: () => hasRarityMin(6) },
    { id: 'godly',  name: 'Touché Divin',       desc: 'Trouver un minerai Godly+',         check: () => hasRarityMin(7) },
    { id: 'cosmic', name: 'Écho Cosmique',      desc: 'Trouver un minerai Cosmic+',        check: () => hasRarityMin(10) },
    { id: 'inf',    name: 'Au Delà de l\'Infini',desc: 'Trouver un minerai Infinity+',     check: () => hasRarityMin(16) },
    { id: 'sing',   name: 'Maître Singularity', desc: 'Trouver un minerai Singularity+',   check: () => hasRarityMin(17) },
    { id: 'omni',   name: 'Omniversal',         desc: 'Trouver un minerai Omniversal',     check: () => hasRarityMin(18) },
    { id: 'pick',   name: 'Arsenal Amélioré',   desc: 'Améliorer sa pioche 3 fois',        check: () => state.pickLvl >= 3 },
    { id: 'biome',  name: 'Explorateur',        desc: 'Débloquer 3 biomes',                check: () => state.unlockedBiomes.length >= 3 },
    { id: 'fever',  name: 'Fièvre Minière',     desc: 'Déclencher la Fièvre Cosmique',     check: () => state.feverCount >= 1 },
    { id: 'rebirth',name: 'Ascension',          desc: 'Effectuer un Prestige',             check: () => state.rebirths >= 1 }
  ];

  /* ==========================================================================
     3. AUDIO WEB AUDIO API + CANVAS PARTICULES
     ========================================================================== */
  let audioCtx = null;
  function playTone(freq, dur = 0.08, type = 'sine', vol = 0.05, slide = null) {
    if (!state.sound) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, audioCtx.currentTime);
      if (slide) o.frequency.exponentialRampToValueAtTime(slide, audioCtx.currentTime + dur);
      g.gain.setValueAtTime(vol, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      o.connect(g); g.connect(audioCtx.destination);
      o.start(); o.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  const fxCanvas = document.getElementById('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  const particles = [];
  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeFx);
  resizeFx();

  function burstParticles(x, y, color, count = 14) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 5.5;
      particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 1.5, life: 1, color, r: 2 + Math.random() * 2.5 });
    }
  }

  function tickFx() {
    requestAnimationFrame(tickFx);
    if (!particles.length) { fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height); return; }
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.life -= 0.028;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      fxCtx.globalAlpha = p.life;
      fxCtx.fillStyle = p.color;
      fxCtx.beginPath();
      fxCtx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
      fxCtx.fill();
    }
    fxCtx.globalAlpha = 1;
  }
  requestAnimationFrame(tickFx);

  /* ==========================================================================
     4. MOTEUR DE MINAGE PONDÉRÉ (CHANCE + BIOME + FIÈVRE + PRESTIGE)
     ========================================================================== */
  function isFever() { return Date.now() < feverActiveUntil; }

  function getTotalLuck() {
    const base = LUCK_TIERS[state.luckLvl].mult;
    const biome = BIOMES[state.biome].luck;
    const prestige = 1 + state.rebirths;
    const feverMult = isFever() ? 3 : 1;
    return base * biome * prestige * feverMult;
  }

  function getClickPower() {
    return PICKAXES[state.pickLvl].power * (isFever() ? 2 : 1);
  }

  function rollOne() {
    const luck = getTotalLuck();
    // On teste d'abord du plus rare au plus commun avec probabilité boostée par luck
    const sortedRareFirst = MINERALS.slice().sort((a, b) => b.denom - a.denom);
    for (let i = 0; i < sortedRareFirst.length; i++) {
      const m = sortedRareFirst[i];
      const p = Math.min(0.65, (m.chance * luck));
      if (Math.random() < p) return m;
    }
    // Fallback sur un Common aléatoire
    const commons = MINERALS.filter(m => m.rarity === 'Common');
    return commons[Math.floor(Math.random() * commons.length)];
  }

  function showRareBanner(text, color) {
    const el = document.getElementById('rareBanner');
    el.textContent = text;
    el.style.borderColor = color;
    el.style.color = color;
    el.classList.add('is-open');
    clearTimeout(lastBannerTimer);
    lastBannerTimer = setTimeout(() => el.classList.remove('is-open'), 3200);
  }

  function performMine(count = getClickPower(), originX = null, originY = null) {
    let best = null;
    let gainedShards = 0;
    const prestigeMult = 1 + state.rebirths;

    for (let i = 0; i < count; i++) {
      const m = rollOne();
      state.inv[m.id] = (state.inv[m.id] || 0) + 1;
      state.totalMined++;
      gainedShards += RARITY_MAP[m.rarity].shards * prestigeMult;
      if (!best || RARITY_MAP[m.rarity].rank > RARITY_MAP[best.rarity].rank || (RARITY_MAP[m.rarity].rank === RARITY_MAP[best.rarity].rank && m.denom > best.denom)) {
        best = m;
      }
    }
    state.totalRolls++;
    state.shards += gainedShards;

    // Jauge de Fièvre Cosmique
    if (!isFever()) {
      fever = Math.min(100, fever + 3.5);
      if (fever >= 100) {
        fever = 0;
        feverActiveUntil = Date.now() + 15000;
        state.feverCount++;
        showRareBanner('FIÈVRE COSMIQUE ACTIVÉE (15s · x3 CHANCE · x2 MULTI ROLL) !', '#f0c97a');
        playTone(520, 0.25, 'triangle', 0.08, 1040);
      }
    }

    const rObj = RARITY_MAP[best.rarity];
    document.getElementById('lastDropRarity').textContent = `${best.rarity} · 1/${formatDenom(best.denom)} · +${formatNum(gainedShards)} Éclats`;
    document.getElementById('lastDropRarity').style.color = rObj.color;
    document.getElementById('lastDropName').textContent = count > 1 ? `${best.name} (+${count - 1} autres)` : best.name;
    if (Math.random() < 0.25) {
      document.getElementById('funnyMsg').textContent = FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)];
    }

    const bx = originX ?? (window.innerWidth * 0.25);
    const by = originY ?? 260;
    burstParticles(bx, by, rObj.color, rObj.rank >= 5 ? 36 : 12);

    if (rObj.rank >= 6) {
      document.body.classList.remove('shake');
      void document.body.offsetWidth;
      document.body.classList.add('shake');
      showRareBanner(`DROP ${best.rarity.toUpperCase()} : ${best.name} (1/${formatDenom(best.denom)}) !`, rObj.color);
      playTone(440, 0.28, 'triangle', 0.08, 1320);
    } else if (rObj.rank >= 4) {
      playTone(520, 0.14, 'triangle', 0.06, 880);
    } else {
      playTone(260 + Math.random() * 80, 0.05, 'sine', 0.035);
    }

    checkAchievements();
    saveState();
    renderAll();
  }

  function checkAchievements() {
    ACHIEVEMENTS.forEach(a => {
      if (!state.achievements[a.id] && a.check()) {
        state.achievements[a.id] = true;
        showRareBanner(`SUCCÈS DÉBLOQUÉ : ${a.name}`, '#2dd4bf');
      }
    });
  }

  /* ==========================================================================
     5. RENDU UI (HUD, BIOMES, BOUTIQUE, CODEX, MODALES)
     ========================================================================== */
  const rarityFilter = document.getElementById('rarityFilter');
  rarityFilter.innerHTML = '<option value="all">Toutes raretés</option>' +
    RARITIES.map(r => `<option value="${r.name}">${r.name}</option>`).join('');

  const adminSel = document.getElementById('adminMineralSelect');
  adminSel.innerHTML = MINERALS.map(m => `<option value="${m.id}">${m.name} (${m.rarity})</option>`).join('');

  function renderAll() {
    const feverNow = isFever();
    document.getElementById('shardsDisplay').textContent = formatNum(state.shards);
    document.getElementById('luckDisplay').textContent = 'x' + formatNum(getTotalLuck());
    document.getElementById('rebirthDisplay').textContent = String(state.rebirths);
    document.getElementById('totalRolls').textContent = formatNum(state.totalRolls);
    document.getElementById('totalMined').textContent = formatNum(state.totalMined);
    document.getElementById('uniqueMined').textContent = `${Object.keys(state.inv).length} / ${MINERALS.length}`;
    document.getElementById('minePowerLabel').textContent = `x${getClickPower()} par clic · Espace ou M`;
    document.getElementById('mineCore').classList.toggle('is-fever', feverNow);

    const achDone = Object.keys(state.achievements).length;
    document.getElementById('achBadge').textContent = `${achDone}/${ACHIEVEMENTS.length}`;

    if (feverNow) {
      const rem = Math.max(0, Math.ceil((feverActiveUntil - Date.now()) / 1000));
      document.getElementById('feverLabel').textContent = `FIÈVRE ACTIVE (${rem}s)`;
      document.getElementById('feverPct').textContent = 'x3 CHANCE';
      document.getElementById('feverBar').style.width = ((rem / 15) * 100) + '%';
    } else {
      document.getElementById('feverLabel').textContent = 'FIÈVRE COSMIQUE';
      document.getElementById('feverPct').textContent = Math.round(fever) + '%';
      document.getElementById('feverBar').style.width = fever + '%';
    }

    // Biomes
    document.getElementById('biomeBar').innerHTML = BIOMES.map(b => {
      const unlocked = state.unlockedBiomes.includes(b.id);
      const active = state.biome === b.id;
      return `<button type="button" class="biome-chip${active ? ' is-active' : ''}${!unlocked ? ' is-locked' : ''}" data-biome="${b.id}">
        ${b.name}<br>${unlocked ? 'x' + b.luck + ' Chance' : formatNum(b.cost) + ' Éclats'}
      </button>`;
    }).join('');

    // Boutique
    const nextPick = PICKAXES[state.pickLvl + 1];
    const nextLuck = LUCK_TIERS[state.luckLvl + 1];
    const nextAuto = AUTO_TIERS[state.autoLvl + 1];
    const rebirthCost = Math.round(250000 * Math.pow(4, state.rebirths));

    document.getElementById('btnRebirth').textContent = `ASCENSION (${formatNum(rebirthCost)})`;
    document.getElementById('btnRebirth').disabled = state.shards < rebirthCost;

    document.getElementById('shopGrid').innerHTML = `
      <div class="shop-item">
        <div>
          <h3>${PICKAXES[state.pickLvl].name} (x${PICKAXES[state.pickLvl].power})</h3>
          <p>${nextPick ? `Suivant : ${nextPick.name} (x${nextPick.power})` : 'Niveau maximum atteint'}</p>
        </div>
        <button type="button" id="buyPick" class="btn btn--gold" ${!nextPick || state.shards < nextPick.cost ? 'disabled' : ''}>
          ${nextPick ? formatNum(nextPick.cost) + ' ÉCLATS' : 'MAX'}
        </button>
      </div>
      <div class="shop-item">
        <div>
          <h3>Trèfle Cosmique (x${LUCK_TIERS[state.luckLvl].mult})</h3>
          <p>${nextLuck ? `Suivant : Chance x${nextLuck.mult}` : 'Niveau maximum atteint'}</p>
        </div>
        <button type="button" id="buyLuck" class="btn btn--teal" ${!nextLuck || state.shards < nextLuck.cost ? 'disabled' : ''}>
          ${nextLuck ? formatNum(nextLuck.cost) + ' ÉCLATS' : 'MAX'}
        </button>
      </div>
      <div class="shop-item">
        <div>
          <h3>Foreuse Automatique (${AUTO_TIERS[state.autoLvl].ms}ms)</h3>
          <p>${nextAuto ? `Suivant : cadence ${nextAuto.ms}ms` : 'Cadence maximale atteinte'}</p>
        </div>
        <button type="button" id="buyAuto" class="btn btn--violet" ${!nextAuto || state.shards < nextAuto.cost ? 'disabled' : ''}>
          ${nextAuto ? formatNum(nextAuto.cost) + ' ÉCLATS' : 'MAX'}
        </button>
      </div>
    `;

    renderCodex();
  }

  function renderCodex() {
    const q = document.getElementById('searchInput').value.trim().toLowerCase();
    const rFilt = rarityFilter.value;
    let list = MINERALS.filter(m => {
      const owned = (state.inv[m.id] || 0) > 0;
      if (!showMissing && !owned) return false;
      if (rFilt !== 'all' && m.rarity !== rFilt) return false;
      if (q && !m.name.toLowerCase().includes(q) && !m.rarity.toLowerCase().includes(q)) return false;
      return true;
    });

    if (sortMode === 'rarity') {
      list.sort((a, b) => RARITY_MAP[b.rarity].rank - RARITY_MAP[a.rarity].rank || b.denom - a.denom);
    } else {
      list.sort((a, b) => (state.inv[b.id] || 0) - (state.inv[a.id] || 0));
    }

    document.getElementById('codexCount').textContent = String(list.length);
    document.getElementById('codexList').innerHTML = list.map(m => {
      const qty = state.inv[m.id] || 0;
      const rObj = RARITY_MAP[m.rarity];
      return `<article class="ore-card${qty === 0 ? ' is-locked' : ''}" style="--ore-color:${rObj.color}">
        <div class="ore-card__top">
          <span>${m.rarity}</span>
          <span>1/${formatDenom(m.denom)}</span>
        </div>
        <div class="ore-card__name">${qty > 0 ? m.name : '??? (Non découvert)'}</div>
        <div class="ore-card__meta">
          <span>Qté : ${formatNum(qty)}</span>
          <span>+${formatNum(rObj.shards)} Éclats</span>
        </div>
      </article>`;
    }).join('');
  }

  /* ==========================================================================
     6. ÉVÉNEMENTS
     ========================================================================== */
  document.getElementById('mineCore').addEventListener('click', e => {
    const rect = e.currentTarget.getBoundingClientRect();
    performMine(getClickPower(), rect.left + rect.width / 2, rect.top + rect.height / 2);
  });

  document.getElementById('biomeBar').addEventListener('click', e => {
    const btn = e.target.closest('[data-biome]');
    if (!btn) return;
    const id = parseInt(btn.getAttribute('data-biome'), 10);
    const b = BIOMES[id];
    if (state.unlockedBiomes.includes(id)) {
      state.biome = id;
    } else if (state.shards >= b.cost) {
      state.shards -= b.cost;
      state.unlockedBiomes.push(id);
      state.biome = id;
      showRareBanner(`BIOME DÉBLOQUÉ : ${b.name.toUpperCase()} (x${b.luck} CHANCE) !`, '#2dd4bf');
      playTone(620, 0.16, 'triangle', 0.06, 980);
    }
    checkAchievements();
    saveState();
    renderAll();
  });

  document.getElementById('shopGrid').addEventListener('click', e => {
    if (e.target.id === 'buyPick') {
      const next = PICKAXES[state.pickLvl + 1];
      if (next && state.shards >= next.cost) { state.shards -= next.cost; state.pickLvl++; playTone(600, 0.12, 'triangle', 0.06, 920); }
    } else if (e.target.id === 'buyLuck') {
      const next = LUCK_TIERS[state.luckLvl + 1];
      if (next && state.shards >= next.cost) { state.shards -= next.cost; state.luckLvl++; playTone(660, 0.12, 'triangle', 0.06, 1020); }
    } else if (e.target.id === 'buyAuto') {
      const next = AUTO_TIERS[state.autoLvl + 1];
      if (next && state.shards >= next.cost) {
        state.shards -= next.cost; state.autoLvl++;
        if (autoMineOn) { clearInterval(autoTimer); autoTimer = setInterval(() => performMine(), AUTO_TIERS[state.autoLvl].ms); }
        playTone(700, 0.12, 'triangle', 0.06, 1100);
      }
    }
    checkAchievements();
    saveState();
    renderAll();
  });

  document.getElementById('btnRebirth').addEventListener('click', () => {
    const cost = Math.round(250000 * Math.pow(4, state.rebirths));
    if (state.shards < cost) return;
    state.rebirths++;
    state.shards = 0;
    state.pickLvl = 0;
    state.luckLvl = 0;
    state.biome = 0;
    state.unlockedBiomes = [0];
    showRareBanner(`ASCENSION ${state.rebirths} RÉUSSIE · BONUS PERMANENT x${1 + state.rebirths} !`, '#a78bfa');
    playTone(440, 0.35, 'triangle', 0.08, 1400);
    checkAchievements();
    saveState();
    renderAll();
  });

  const autoBtn = document.getElementById('autoMineToggle');
  autoBtn.addEventListener('click', () => {
    autoMineOn = !autoMineOn;
    autoBtn.textContent = autoMineOn ? 'AUTO MINE : ON' : 'AUTO MINE : OFF';
    autoBtn.classList.toggle('is-on', autoMineOn);
    if (autoMineOn) {
      autoTimer = setInterval(() => performMine(), AUTO_TIERS[state.autoLvl].ms);
    } else {
      clearInterval(autoTimer);
    }
  });

  document.getElementById('btnSound').addEventListener('click', e => {
    state.sound = !state.sound;
    e.target.textContent = state.sound ? 'SFX : ON' : 'SFX : OFF';
    saveState();
  });
  document.getElementById('btnSound').textContent = state.sound ? 'SFX : ON' : 'SFX : OFF';

  document.getElementById('searchInput').addEventListener('input', renderCodex);
  rarityFilter.addEventListener('change', renderCodex);
  document.getElementById('btnShowMissing').addEventListener('click', e => {
    showMissing = !showMissing;
    e.target.textContent = showMissing ? `CODEX : TOUT (${MINERALS.length})` : 'CODEX : INVENTAIRE';
    renderCodex();
  });
  document.getElementById('btnSort').addEventListener('click', e => {
    sortMode = sortMode === 'rarity' ? 'qty' : 'rarity';
    e.target.textContent = sortMode === 'rarity' ? 'TRI : RARETÉ' : 'TRI : QUANTITÉ';
    renderCodex();
  });

  // Export / Import / Reset
  document.getElementById('btnExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'mining_game_save.json';
    a.click();
  });

  document.getElementById('btnImport').addEventListener('click', () => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = '.json';
    inp.onchange = () => {
      const f = inp.files[0];
      if (!f) return;
      const r = new FileReader();
      r.onload = () => {
        try {
          Object.assign(state, JSON.parse(r.result));
          saveState();
          renderAll();
          showRareBanner('Sauvegarde importée !', '#2dd4bf');
        } catch (_) {}
      };
      r.readAsText(f);
    };
    inp.click();
  });

  document.getElementById('btnReset').addEventListener('click', () => {
    if (!confirm('Réinitialiser toute ta progression ?')) return;
    localStorage.removeItem(SAVE_KEY);
    location.reload();
  });

  // Modales
  function openModal(id) {
    const m = document.getElementById(id);
    m.classList.add('is-open');
    m.setAttribute('aria-hidden', 'false');
  }
  function closeModal(id) {
    const m = document.getElementById(id);
    m.classList.remove('is-open');
    m.setAttribute('aria-hidden', 'true');
  }
  document.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeModal(b.getAttribute('data-close'))));

  document.getElementById('btnAchievements').addEventListener('click', () => {
    document.getElementById('achievementsBody').innerHTML = ACHIEVEMENTS.map(a => {
      const done = Boolean(state.achievements[a.id]);
      return `<div class="ach-item${done ? ' is-done' : ''}">
        <div><h4>${a.name}</h4><p>${a.desc}</p></div>
        <span class="badge">${done ? 'DÉBLOQUÉ' : 'VERROUILLÉ'}</span>
      </div>`;
    }).join('');
    openModal('modalAchievements');
  });

  document.getElementById('btnStats').addEventListener('click', () => {
    const owned = MINERALS.filter(m => (state.inv[m.id] || 0) > 0)
      .sort((a, b) => RARITY_MAP[b.rarity].rank - RARITY_MAP[a.rarity].rank || b.denom - a.denom)
      .slice(0, 8);
    document.getElementById('statsBody').innerHTML = `
      <div class="kpi-row">
        <div class="kpi"><span>COMPLÉTION</span><strong>${Math.round((Object.keys(state.inv).length / MINERALS.length) * 100)}%</strong></div>
        <div class="kpi"><span>CHANCE TOTALE</span><strong>x${formatNum(getTotalLuck())}</strong></div>
        <div class="kpi"><span>PRESTIGES</span><strong>${state.rebirths}</strong></div>
      </div>
      <h3 style="font-family:var(--font-mono);font-size:0.78rem;color:var(--gold);margin-top:8px;">HALL OF FAME (TOP 8 PLUS RARES)</h3>
      ${owned.length ? owned.map(m => `<div class="ach-item"><div><h4>${m.name}</h4><p>${m.rarity} · 1/${formatDenom(m.denom)}</p></div><span class="badge">x${state.inv[m.id]}</span></div>`).join('') : '<p style="color:var(--text-3);">Aucun minerai découvert pour le moment.</p>'}
    `;
    openModal('modalStats');
  });

  // Admin PIN 1337
  document.getElementById('btnAdmin').addEventListener('click', () => openModal('modalAdmin'));
  document.getElementById('btnAdminUnlock').addEventListener('click', () => {
    if (document.getElementById('adminPinInput').value === '1337') {
      adminUnlocked = true;
      document.getElementById('adminLockView').classList.add('is-hidden');
      document.getElementById('adminControls').classList.remove('is-hidden');
    }
  });
  document.getElementById('btnAdminLock').addEventListener('click', () => {
    adminUnlocked = false;
    document.getElementById('adminPinInput').value = '';
    document.getElementById('adminLockView').classList.remove('is-hidden');
    document.getElementById('adminControls').classList.add('is-hidden');
  });
  document.getElementById('btnAdminGive').addEventListener('click', () => {
    if (!adminUnlocked) return;
    const id = adminSel.value;
    const amt = Math.max(1, parseInt(document.getElementById('adminAmountInput').value, 10) || 1);
    state.inv[id] = (state.inv[id] || 0) + amt;
    state.totalMined += amt;
    checkAchievements(); saveState(); renderAll();
  });
  document.getElementById('btnAdminRoll100').addEventListener('click', () => { if (adminUnlocked) performMine(100); });
  document.getElementById('btnAdminRoll1000').addEventListener('click', () => { if (adminUnlocked) performMine(1000); });
  document.getElementById('btnAdminShards').addEventListener('click', () => { if (adminUnlocked) { state.shards += 1000000; saveState(); renderAll(); } });

  // Raccourcis clavier
  document.addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.code === 'Space' || e.key.toLowerCase() === 'm') { e.preventDefault(); performMine(); }
  });

  // Rafraîchissement chrono de fièvre
  setInterval(() => { if (isFever()) renderAll(); }, 500);

  renderAll();
})();
