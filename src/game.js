  (() => {
    // =========================================================================
    // 1. CARS, 3 CHAMPIONSHIP TIERS & 16 CHARACTER ROSTER WITH PORTRAITS
    // =========================================================================
    const T = (k, vars) => (window.I18N ? window.I18N.t(k, vars) : k);

    const CAR_CATALOG = [
      {
        id: 'seat127', name: 'Ibérico 127', year: 1972, price: 0, tiers: [1],
        tagline: 'Your first beater. Great in Tier 1, outclassed by heavier iron.',
        color: '#e6b800', roof: '#f4d35e', stripe: '#1e293b', bumper: '#d1d5db',
        length: 34, width: 17, speed: 288, accel: 315, grip: 5.0, gravelBonus: 1.04, armor: 96, weaponDmg: 10, pitch: 74,
      },
      {
        id: 'r4', name: 'CuatroLatas 4L', year: 1976, price: 1800, tiers: [1],
        tagline: 'Unbreakable on Tier 1 gravel. Soft suspension and rugged chassis.',
        color: '#e2e8f0', roof: '#f8fafc', stripe: '#dc2626', bumper: '#94a3b8',
        length: 36, width: 17, speed: 304, accel: 330, grip: 5.3, gravelBonus: 1.26, armor: 122, weaponDmg: 11, pitch: 66,
      },
      {
        id: 'fiesta', name: 'Brisa XR2', year: 1983, price: 3600, tiers: [1, 2],
        tagline: 'King of Tier 1 and your upgraded bridge into Tier 2.',
        color: '#dc2626', roof: '#ef4444', stripe: '#111827', bumper: '#1f2937',
        length: 36, width: 18, speed: 348, accel: 370, grip: 6.0, gravelBonus: 1.06, armor: 126, weaponDmg: 13, pitch: 78,
      },
      {
        id: 'taunus', name: 'Tauro 2.0', year: 1979, price: 6200, tiers: [2],
        tagline: 'Tier 2 brawler. Heavy steel built to ram rivals off the road.',
        color: '#0f766e', roof: '#14b8a6', stripe: '#f8fafc', bumper: '#cbd5e1',
        length: 42, width: 19, speed: 410, accel: 420, grip: 5.9, gravelBonus: 1.0, armor: 200, weaponDmg: 17, pitch: 54,
      },
      {
        id: 'audi80', name: 'Berlina 80 Turbo', year: 1984, price: 10000, tiers: [2, 3],
        tagline: 'AWD grip monster in Tier 2 and a feisty contender in Tier 3.',
        color: '#1d4ed8', roof: '#3b82f6', stripe: '#e2e8f0', bumper: '#1e293b',
        length: 41, width: 19, speed: 458, accel: 475, grip: 7.3, gravelBonus: 1.30, armor: 192, weaponDmg: 20, pitch: 62,
      },
      {
        id: 'porsche911', name: 'Carrera 86 RS', year: 1981, price: 16000, tiers: [3],
        tagline: 'Whale-tail turbo punch for Tier 3. Razor-sharp drifts.',
        color: '#ea580c', roof: '#f97316', stripe: '#111827', bumper: '#111827',
        length: 40, width: 20, speed: 535, accel: 580, grip: 7.7, gravelBonus: 1.05, armor: 190, weaponDmg: 25, pitch: 84,
      },
      {
        id: 'testarossa', name: 'Rossa V12', year: 1984, price: 24500, tiers: [3],
        tagline: 'Ultimate 1980s icon. Flat-12 power and undisputed Tier 3 king.',
        color: '#b91c1c', roof: '#dc2626', stripe: '#facc15', bumper: '#991b1b',
        length: 43, width: 22, speed: 588, accel: 645, grip: 8.4, gravelBonus: 0.96, armor: 215, weaponDmg: 29, pitch: 96,
      },
    ];

    // Exact 3-tier championship structure:
    // Tier 1 (Slowest 3): Ibérico 127, CuatroLatas 4L, Brisa XR2 -> +3 / +2 / +1 pts
    // Tier 2 (Fastest of slow + 2 medium): Brisa XR2, Tauro 2.0, Berlina 80 Turbo -> +7 / +5 / +3 pts
    // Tier 3 (Fastest of medium + fastest 2): Berlina 80 Turbo, Carrera 86 RS, Rossa V12 -> +10 / +7 / +5 pts
    // KO Total bonus is strictly capped at 50% of the track's 1st-place prize.
    const TIER_DEFS = {
      1: {
        tier: 1,
        name: 'Tier 1 · Street',
        short: 'T1',
        badgeColor: 'bg-amber-700/80 text-amber-100',
        cars: ['seat127', 'r4', 'fiesta'],
        points: [3, 2, 1, 0],
        prizeMult: 1.0,
        killBounty: 250,
        cashPickup: 150,
        prizeRange: '750–1.050',
        desc: 'Ibérico 127 · CuatroLatas 4L · Brisa XR2',
      },
      2: {
        tier: 2,
        name: 'Tier 2 · Touring',
        short: 'T2',
        badgeColor: 'bg-slate-500/85 text-white',
        cars: ['fiesta', 'taunus', 'audi80'],
        points: [7, 5, 3, 0],
        prizeMult: 1.0,
        killBounty: 450,
        cashPickup: 300,
        prizeRange: '1.700–2.300',
        desc: 'Brisa XR2 · Tauro 2.0 · Berlina 80 Turbo',
      },
      3: {
        tier: 3,
        name: 'Tier 3 · Supercars',
        short: 'T3',
        badgeColor: 'bg-amber-500 text-black',
        cars: ['audi80', 'porsche911', 'testarossa'],
        points: [10, 7, 5, 0],
        prizeMult: 1.0,
        killBounty: 750,
        cashPickup: 450,
        prizeRange: '3.400–4.600',
        desc: 'Berlina 80 Turbo · Carrera 86 RS · Rossa V12',
      },
    };

    // 16 distinct drivers mapped directly to the 4x4 portrait sheet [col, row]
    function createInitialDrivers() {
      return [
        // Player (starts at bottom of table #16 with 0 pts!)
        { id: 'player',     name: 'TÚ (Santi)',        isPlayer: true,  portrait: [0, 2], carId: 'seat127',    tier: 1, skill: 1.00, points: 0,  wins: 0 },
        // Tier 1 rivals (5 AI drivers -> 127, R4, Fiesta)
        { id: 'kiko',       name: 'Kiko «Pinchos»',    isPlayer: false, portrait: [1, 1], carId: 'seat127',    tier: 1, skill: 0.84, points: 3,  wins: 0 },
        { id: 'curro',      name: 'El Viejo Curro',    isPlayer: false, portrait: [1, 3], carId: 'seat127',    tier: 1, skill: 0.86, points: 5,  wins: 0 },
        { id: 'pepe4l',     name: 'Pepe «4L»',         isPlayer: false, portrait: [3, 1], carId: 'r4',         tier: 1, skill: 0.89, points: 7,  wins: 0 },
        { id: 'vicky',      name: 'Vicky Nitro',       isPlayer: false, portrait: [0, 3], carId: 'r4',         tier: 1, skill: 0.91, points: 9,  wins: 1 },
        { id: 'vaquilla',   name: 'El Vaquilla',       isPlayer: false, portrait: [2, 3], carId: 'fiesta',     tier: 1, skill: 0.94, points: 13, wins: 1 },
        // Tier 2 rivals (5 AI drivers -> Fiesta, Taunus, Audi 80)
        { id: 'carmen',     name: 'Carmen «La Furia»', isPlayer: false, portrait: [2, 0], carId: 'fiesta',     tier: 2, skill: 0.91, points: 18, wins: 1 },
        { id: 'chano',      name: 'Chano XR2',         isPlayer: false, portrait: [3, 0], carId: 'fiesta',     tier: 2, skill: 0.93, points: 22, wins: 1 },
        { id: 'manolo',     name: 'Manolo «Bigotes»',  isPlayer: false, portrait: [0, 0], carId: 'taunus',     tier: 2, skill: 0.95, points: 27, wins: 2 },
        { id: 'goyo',       name: 'Goyo el Camionero', isPlayer: false, portrait: [2, 2], carId: 'taunus',     tier: 2, skill: 0.97, points: 32, wins: 2 },
        { id: 'lola',       name: 'Lola Drift',        isPlayer: false, portrait: [2, 1], carId: 'audi80',     tier: 2, skill: 0.99, points: 38, wins: 2 },
        // Tier 3 rivals (5 AI drivers -> Audi 80, Porsche 911, Ferrari Testarossa)
        { id: 'paco',       name: 'Paco Casco Rojo',   isPlayer: false, portrait: [0, 1], carId: 'audi80',     tier: 3, skill: 0.96, points: 45, wins: 3 },
        { id: 'helga',      name: 'Helga Turbo',       isPlayer: false, portrait: [1, 2], carId: 'porsche911', tier: 3, skill: 0.99, points: 54, wins: 3 },
        { id: 'alfonso',    name: 'Conde Alfonso',     isPlayer: false, portrait: [1, 0], carId: 'porsche911', tier: 3, skill: 1.01, points: 62, wins: 4 },
        { id: 'federico',   name: 'Don Federico',      isPlayer: false, portrait: [3, 2], carId: 'testarossa', tier: 3, skill: 1.03, points: 72, wins: 4 },
        { id: 'adversario', name: 'EL ADVERSARIO',     isPlayer: false, portrait: [3, 3], carId: 'testarossa', tier: 3, skill: 1.07, points: 86, wins: 6 },
      ];
    }

    function portraitStyle(colRow) {
      const [c, r] = colRow;
      const px = (c / 3) * 100;
      const py = (r / 3) * 100;
      return `background-image:url('${DR_ASSETS.portraits}');background-position:${px}% ${py}%;`;
    }

    function getCarSpec(id) {
      return CAR_CATALOG.find(c => c.id === id) || CAR_CATALOG[0];
    }
    function getCarPhoto(carId, damaged = false) {
      return (damaged && DR_ASSETS[carId + '_dmg']) ? DR_ASSETS[carId + '_dmg'] : DR_ASSETS[carId];
    }

    // =========================================================================
    // 2. TWELVE IBERIAN TRACKS (4 DISTINCT CIRCUITS PER LEVEL; TIER 3 EXTRA WIDE!)
    // =========================================================================
    const TRACKS = {
      // -------------------- NIVEL 1: POPULARES (4 CIRCUITOS · 750–1.050 pts) --------------------
      poligono: {
        id: 'poligono', tier: 1, name: 'Polígono Villaverde', badge: 'ASFALTO NOCTURNO', propStyle: 'urban',
        desc: 'Curvas de 90°, naves industriales y farolas de madrugada.',
        basePrize: 750, worldW: 2300, worldH: 1750, bgColor: '#1d222b', bgAccent: '#262d38', night: true,
        points: [
          [420, 1400, 68, 'asphalt'], [1120, 1410, 68, 'asphalt'], [1820, 1380, 66, 'asphalt'],
          [1940, 1020, 66, 'asphalt'], [1460, 940, 64, 'asphalt'], [1440, 640, 64, 'asphalt'],
          [1900, 560, 64, 'asphalt'], [1840, 260, 66, 'asphalt'], [1140, 260, 68, 'asphalt'],
          [660, 420, 66, 'asphalt'], [340, 340, 64, 'asphalt'], [280, 860, 68, 'asphalt'], [320, 1260, 68, 'asphalt'],
        ],
      },
      monegros: {
        id: 'monegros', tier: 1, name: 'Desierto de Monegros', badge: 'TIERRA SUELTA', propStyle: 'desert',
        desc: 'Pista de tierra rojiza, derrapes largos y polvo.',
        basePrize: 850, worldW: 2300, worldH: 1750, bgColor: '#8b6844', bgAccent: '#7c5c3b', night: false,
        points: [
          [420, 1400, 74, 'gravel'], [1040, 1460, 76, 'gravel'], [1760, 1340, 76, 'gravel'],
          [1980, 940, 72, 'gravel'], [1640, 680, 72, 'gravel'], [1340, 940, 70, 'gravel'],
          [1100, 680, 72, 'gravel'], [1360, 320, 72, 'gravel'], [820, 240, 74, 'gravel'],
          [380, 440, 72, 'gravel'], [560, 840, 72, 'gravel'], [280, 1120, 74, 'gravel'],
        ],
      },
      mancha: {
        id: 'mancha', tier: 1, name: 'Ronda de la Mancha', badge: 'MIXTO RURAL', propStyle: 'desert',
        desc: 'Travesía de pueblo y atajos de tierra entre molinos.',
        basePrize: 950, worldW: 2300, worldH: 1750, bgColor: '#9c834c', bgAccent: '#8a733f', night: false,
        points: [
          [460, 1440, 70, 'asphalt'], [1220, 1460, 70, 'asphalt'], [1900, 1320, 68, 'gravel'],
          [1980, 820, 70, 'gravel'], [1580, 460, 68, 'gravel'], [1180, 560, 66, 'asphalt'],
          [880, 260, 68, 'asphalt'], [400, 280, 66, 'asphalt'], [280, 660, 68, 'gravel'],
          [660, 860, 66, 'gravel'], [320, 1140, 68, 'asphalt'],
        ],
      },
      vigo: {
        id: 'vigo', tier: 1, name: 'Muelle de Vigo', badge: 'PUERTO NOCTURNO', propStyle: 'urban',
        desc: 'Dársenas nocturnas, chicanes portuarias y recta de grúas.',
        basePrize: 1050, worldW: 2300, worldH: 1750, bgColor: '#1b2633', bgAccent: '#233242', night: true,
        points: [
          [380, 1420, 66, 'asphalt'], [1360, 1440, 68, 'asphalt'], [1940, 1360, 64, 'asphalt'],
          [1960, 980, 64, 'asphalt'], [1560, 1020, 62, 'asphalt'], [1520, 680, 62, 'asphalt'],
          [1940, 620, 64, 'asphalt'], [1880, 280, 66, 'asphalt'], [1120, 260, 66, 'asphalt'],
          [1040, 640, 64, 'asphalt'], [620, 620, 64, 'asphalt'], [540, 280, 64, 'asphalt'],
          [260, 480, 64, 'asphalt'], [280, 1160, 66, 'asphalt'],
        ],
      },

      // -------------------- NIVEL 2: TURISMOS (4 CIRCUITOS · 1.700–2.300 pts) --------------------
      despenaperros: {
        id: 'despenaperros', tier: 2, name: 'Puerto Despeñaperros', badge: 'MIXTO MONTAÑA', propStyle: 'pine',
        desc: 'Asfalto de montaña + atajo de grava. Horquillas letales.',
        basePrize: 1700, worldW: 2300, worldH: 1750, bgColor: '#375334', bgAccent: '#2e472b', night: false,
        points: [
          [420, 1420, 66, 'asphalt'], [1060, 1430, 66, 'asphalt'], [1660, 1360, 66, 'gravel'],
          [1960, 1060, 64, 'gravel'], [1760, 760, 64, 'gravel'], [1360, 820, 64, 'asphalt'],
          [1480, 440, 64, 'asphalt'], [1840, 300, 64, 'asphalt'], [1240, 220, 66, 'asphalt'],
          [760, 420, 64, 'gravel'], [380, 340, 64, 'gravel'], [280, 740, 64, 'asphalt'],
          [480, 1060, 64, 'asphalt'], [280, 1280, 66, 'asphalt'],
        ],
      },
      fito: {
        id: 'fito', tier: 2, name: 'Subida al Fito (Asturias)', badge: 'ASFALTO VERDE', propStyle: 'pine',
        desc: 'Paellas encadenadas entre pinares húmedos del norte.',
        basePrize: 1900, worldW: 2300, worldH: 1750, bgColor: '#29482e', bgAccent: '#213b25', night: false,
        points: [
          [380, 1440, 64, 'asphalt'], [940, 1440, 64, 'asphalt'], [1280, 1180, 62, 'asphalt'],
          [1760, 1360, 62, 'asphalt'], [2000, 1020, 62, 'asphalt'], [1640, 800, 62, 'asphalt'],
          [1920, 460, 62, 'asphalt'], [1520, 240, 64, 'asphalt'], [1040, 460, 62, 'asphalt'],
          [740, 240, 64, 'asphalt'], [320, 420, 62, 'asphalt'], [620, 780, 62, 'asphalt'],
          [260, 1040, 64, 'asphalt'],
        ],
      },
      montjuic: {
        id: 'montjuic', tier: 2, name: 'Montjuïc Nocturno', badge: 'URBANO RÁPIDO', propStyle: 'urban',
        desc: 'Mítico circuito urbano nocturno: frenadas límite y muro.',
        basePrize: 2100, worldW: 2300, worldH: 1750, bgColor: '#1e202b', bgAccent: '#282b3a', night: true,
        points: [
          [400, 1460, 68, 'asphalt'], [1480, 1480, 70, 'asphalt'], [1960, 1260, 66, 'asphalt'],
          [1840, 860, 66, 'asphalt'], [1340, 960, 64, 'asphalt'], [1140, 620, 64, 'asphalt'],
          [1780, 460, 66, 'asphalt'], [1640, 220, 66, 'asphalt'], [840, 240, 68, 'asphalt'],
          [460, 460, 66, 'asphalt'], [720, 820, 64, 'asphalt'], [300, 980, 66, 'asphalt'],
          [280, 1320, 68, 'asphalt'],
        ],
      },
      alentejo: {
        id: 'alentejo', tier: 2, name: 'Polvo del Alentejo', badge: 'TIERRA PORTUGUESA', propStyle: 'desert',
        desc: 'Tramo luso rapidísimo de gravilla roja y salto ciego.',
        basePrize: 2300, worldW: 2300, worldH: 1750, bgColor: '#8d5b3a', bgAccent: '#7b4d2f', night: false,
        points: [
          [440, 1420, 72, 'gravel'], [1160, 1480, 74, 'gravel'], [1880, 1380, 72, 'gravel'],
          [1980, 860, 70, 'gravel'], [1520, 660, 68, 'asphalt'], [1840, 320, 70, 'gravel'],
          [1220, 220, 72, 'gravel'], [820, 560, 68, 'asphalt'], [460, 280, 70, 'gravel'],
          [260, 700, 72, 'gravel'], [340, 1180, 72, 'gravel'],
        ],
      },

      // -------------------- NIVEL 3: SUPERDEPORTIVOS (4 CIRCUITOS EXTRA ANCHOS · 3.400–4.600 pts) --------------------
      jarama: {
        id: 'jarama', tier: 3, name: 'Jarama Clásico', badge: 'GP ANCHO ASFALTO', propStyle: 'pine',
        desc: 'Pista ancha de Gran Premio: recta veloz y bajada Bugatti.',
        basePrize: 3400, worldW: 2650, worldH: 1980, bgColor: '#485935', bgAccent: '#3d4c2c', night: false,
        points: [
          [440, 1620, 102, 'asphalt'], [1640, 1640, 104, 'asphalt'], [2240, 1460, 100, 'asphalt'],
          [2180, 960, 98, 'asphalt'], [1640, 1040, 96, 'asphalt'], [1500, 680, 96, 'asphalt'],
          [2160, 480, 98, 'asphalt'], [1800, 240, 100, 'asphalt'], [1040, 320, 100, 'asphalt'],
          [740, 680, 96, 'asphalt'], [400, 460, 98, 'asphalt'], [300, 1020, 100, 'asphalt'],
          [340, 1460, 102, 'asphalt'],
        ],
      },
      costasol: {
        id: 'costasol', tier: 3, name: 'Autopista Costa del Sol', badge: 'AUTOVÍA 300 KM/H', propStyle: 'urban',
        desc: 'Autovía nocturna extra ancha para exprimir el Testarossa a fondo.',
        basePrize: 3800, worldW: 2680, worldH: 1980, bgColor: '#162030', bgAccent: '#1d2b40', night: true,
        points: [
          [460, 1620, 106, 'asphalt'], [1820, 1640, 108, 'asphalt'], [2340, 1400, 104, 'asphalt'],
          [2320, 680, 104, 'asphalt'], [1820, 280, 106, 'asphalt'], [1260, 480, 102, 'asphalt'],
          [780, 260, 106, 'asphalt'], [320, 520, 104, 'asphalt'], [540, 1000, 102, 'asphalt'],
          [320, 1380, 106, 'asphalt'],
        ],
      },
      pirineos: {
        id: 'pirineos', tier: 3, name: 'Paso de los Pirineos', badge: 'MONTAÑA ANCHA', propStyle: 'pine',
        desc: 'Carretera ancha de alta montaña con curvas rápidas y grava.',
        basePrize: 4200, worldW: 2650, worldH: 1980, bgColor: '#3a4a44', bgAccent: '#2f3d38', night: false,
        points: [
          [460, 1620, 98, 'asphalt'], [1280, 1660, 98, 'asphalt'], [2060, 1540, 96, 'gravel'],
          [2320, 1100, 96, 'gravel'], [1820, 840, 96, 'asphalt'], [2220, 420, 96, 'asphalt'],
          [1620, 240, 98, 'asphalt'], [1140, 620, 96, 'gravel'], [740, 260, 96, 'gravel'],
          [320, 500, 96, 'asphalt'], [620, 1000, 96, 'asphalt'], [320, 1340, 98, 'asphalt'],
        ],
      },
      estoril: {
        id: 'estoril', tier: 3, name: 'Estoril Gran Premio', badge: 'ÉLITE GP ANCHO', propStyle: 'urban',
        desc: 'Trazado ancho de F1 ibérico: parabólica rápida y escapatorias.',
        basePrize: 4600, worldW: 2680, worldH: 1980, bgColor: '#2f3a36', bgAccent: '#26302c', night: false,
        points: [
          [440, 1630, 104, 'asphalt'], [1820, 1650, 106, 'asphalt'], [2340, 1480, 102, 'asphalt'],
          [2260, 1000, 100, 'asphalt'], [1720, 960, 98, 'asphalt'], [1780, 580, 98, 'asphalt'],
          [2280, 400, 100, 'asphalt'], [1780, 240, 102, 'asphalt'], [1000, 260, 102, 'asphalt'],
          [860, 740, 98, 'asphalt'], [460, 560, 100, 'asphalt'], [290, 940, 100, 'asphalt'],
          [600, 1240, 98, 'asphalt'], [320, 1460, 102, 'asphalt'],
        ],
      },
    };

    function getTracksForTier(tierNum) {
      return Object.values(TRACKS).filter(t => t.tier === tierNum);
    }

    // =========================================================================
    // 3. PERSISTENT CAREER STATE (PER-CAR UPGRADES & PERSISTENT CHASSIS DAMAGE!)
    // =========================================================================
    const SAVE_KEY = 'death_rally_iberico_v5';
    function freshCarUpgrades() {
      return { engine: 0, tires: 0, armor: 0, gun: 0, bumper: 0, mines: 1 };
    }
    function defaultSave() {
      return {
        cash: 1000,
        ownedCars: ['seat127'],
        currentCar: 'seat127',
        selectedTier: 1,
        selectedTrack: 'poligono',
        autoGas: false,
        touchMode: 'buttons',
        classicBlood: false,
        musicOn: true,
        champion: false,
        round: 1,
        carUpgrades: { seat127: freshCarUpgrades() },
        carHpRatio: { seat127: 1.0 },
        drivers: createInitialDrivers(),
      };
    }

    let save = defaultSave();
    function getCarUpgrades(carId = save.currentCar) {
      if (!save.carUpgrades) save.carUpgrades = {};
      if (!save.carUpgrades[carId]) save.carUpgrades[carId] = freshCarUpgrades();
      return save.carUpgrades[carId];
    }
    function getCarHpRatio(carId = save.currentCar) {
      if (!save.carHpRatio) save.carHpRatio = {};
      if (save.carHpRatio[carId] === undefined) save.carHpRatio[carId] = 1.0;
      return Math.max(0, Math.min(1, save.carHpRatio[carId]));
    }
    function getRepairInfo(carId = save.currentCar) {
      const spec = getCarSpec(carId);
      const hpRatio = getCarHpRatio(carId);
      const dmgFrac = Math.max(0, 1 - hpRatio);
      const maxTier = spec.tiers[spec.tiers.length - 1];
      // Higher tier / pricier cars cost significantly more to repair
      const tierMult = maxTier === 1 ? 1.0 : maxTier === 2 ? 1.5 : 2.15;
      const fullCost = Math.round((260 + spec.price * 0.08) * tierMult);
      const hasDmg = dmgFrac > 0.001;
      const cost = !hasDmg ? 0 : Math.max(45, Math.round(dmgFrac * fullCost));
      const dmgPct = !hasDmg ? 0 : Math.max(1, Math.round(dmgFrac * 100));
      const hpPct = !hasDmg ? 100 : (hpRatio <= 0.005 ? 0 : Math.min(99, Math.max(1, Math.round(hpRatio * 100))));
      const needsEmergency = hpRatio <= 0.01 && save.cash < 45;
      return { hpRatio, dmgFrac, dmgPct, hpPct, fullCost, cost, needsEmergency };
    }
    function repairCurrentCar() {
      const info = getRepairInfo(save.currentCar);
      if (info.dmgPct <= 0) return;
      sfx.unlock();
      if (info.needsEmergency) {
        // Free emergency tow & patch to 30% so player can never soft-lock with 0 cash
        save.carHpRatio[save.currentCar] = 0.30;
        sfx.pickup();
      } else if (save.cash >= info.cost) {
        save.cash -= info.cost;
        save.carHpRatio[save.currentCar] = 1.0;
        sfx.pickup();
      } else if (save.cash > 0) {
        // Partial repair proportional to available cash
        const fracRestored = (save.cash / info.cost) * info.dmgFrac;
        save.cash = 0;
        save.carHpRatio[save.currentCar] = Math.min(1.0, Math.max(0.25, info.hpRatio + fracRestored));
        sfx.pickup();
      }
      persistSave();
      renderGarageUI();
    }

    function repairCurrentCarFreeAd() {
      const info = getRepairInfo(save.currentCar);
      if (info.dmgPct <= 0) return;
      sfx.unlock();
      if (window.Platform) {
        window.Platform.showRewardedAd({
          label: T('adRepairLabel'),
          onReward: () => {
            save.carHpRatio[save.currentCar] = 1.0;
            sfx.pickup();
            window.Platform.happytime();
            persistSave();
            renderGarageUI();
          },
        });
      }
    }

    function loadSave() {
      try {
        const raw = window.Platform ? window.Platform.loadData(SAVE_KEY) : localStorage.getItem(SAVE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed && Array.isArray(parsed.drivers) && parsed.drivers.length === 16) {
            save = { ...defaultSave(), ...parsed };
          }
        }
      } catch (_) {}
      if (window.Platform && window.Platform.COMMERCIAL_SAFE) {
        save.classicBlood = false;
      }
      ensureValidTierForCar();
    }
    function persistSave() {
      try {
        const serialized = JSON.stringify(save);
        if (window.Platform) window.Platform.saveData(SAVE_KEY, serialized);
        else localStorage.setItem(SAVE_KEY, serialized);
      } catch (_) {}
    }
    function ensureValidTierForCar() {
      // Any car can enter any tier/track (though under-tiered cars have no realistic chance against higher displacement)
      if (![1, 2, 3].includes(save.selectedTier)) {
        save.selectedTier = 1;
      }
      const tierTracks = getTracksForTier(save.selectedTier);
      if (!TRACKS[save.selectedTrack] || TRACKS[save.selectedTrack].tier !== save.selectedTier) {
        save.selectedTrack = tierTracks[0].id;
      }
      getCarUpgrades(save.currentCar);
      getCarHpRatio(save.currentCar);
      const pl = save.drivers.find(d => d.isPlayer);
      if (pl) { pl.carId = save.currentCar; pl.tier = save.selectedTier; }
    }
    loadSave();

    const UPGRADE_DEFS = [
      { id: 'engine', name: 'Motor / Carburación', icon: '⚙️', max: 4, baseCost: 580, desc: '+7% velocidad punta y aceleración' },
      { id: 'tires',  name: 'Neumáticos Rally',    icon: '🛞', max: 4, baseCost: 520, desc: '+12% agarre y control en derrape' },
      { id: 'armor',  name: 'Chasis Reforzado',    icon: '🛡️', max: 4, baseCost: 550, desc: '+28% resistencia a balas y choques' },
      { id: 'gun',    name: 'Ametralladora Capó',  icon: '🔫', max: 4, baseCost: 680, desc: '+25% daño y +8 balas máximas' },
      { id: 'bumper', name: 'Parachoques Pinchos', icon: '⚡', max: 3, baseCost: 620, desc: 'Doble daño al embestir rivales' },
      { id: 'mines',  name: 'Cargador de Minas',   icon: '💣', max: 4, baseCost: 500, desc: '+1 mina extra por carrera' },
    ];
    const getUpgradeCost = (u) => {
      const up = getCarUpgrades(save.currentCar);
      const spec = getCarSpec(save.currentCar);
      const tierMult = spec.tiers[spec.tiers.length - 1] === 1 ? 1.0 : spec.tiers[spec.tiers.length - 1] === 2 ? 1.45 : 1.95;
      return Math.round(u.baseCost * tierMult * Math.pow(1.58, up[u.id] || 0));
    };

    function getSortedStandings() {
      return [...save.drivers].sort((a, b) => (b.points - a.points) || (b.wins - a.wins) || (a.isPlayer ? 1 : -1));
    }

    // =========================================================================
    // 4. WEB AUDIO SYNTHESIZER (REALISTIC COMBUSTION ENGINE + TIRE SKID + SFX)
    // =========================================================================
    const ENGINE_PROFILES = {
      seat127:    { cyl: 4,  harmRatio: 1.5,  idleRpm: 900,  maxRpm: 6400, exhaustHz: 185, intakeHz: 680,  turbo: 0.0,  popChance: 0.30, gears: [0, 0.21, 0.43, 0.67, 0.89] },
      r4:         { cyl: 4,  harmRatio: 1.5,  idleRpm: 800,  maxRpm: 5600, exhaustHz: 155, intakeHz: 540,  turbo: 0.0,  popChance: 0.20, gears: [0, 0.23, 0.47, 0.72, 0.92] },
      fiesta:     { cyl: 4,  harmRatio: 1.5,  idleRpm: 950,  maxRpm: 6900, exhaustHz: 170, intakeHz: 780,  turbo: 0.0,  popChance: 0.55, gears: [0, 0.20, 0.41, 0.64, 0.86] },
      taunus:     { cyl: 4,  harmRatio: 1.5,  idleRpm: 720,  maxRpm: 5900, exhaustHz: 120, intakeHz: 480,  turbo: 0.0,  popChance: 0.40, gears: [0, 0.22, 0.45, 0.69, 0.89] },
      audi80:     { cyl: 5,  harmRatio: 1.25, idleRpm: 850,  maxRpm: 7200, exhaustHz: 145, intakeHz: 730,  turbo: 0.72, popChance: 0.70, gears: [0, 0.19, 0.39, 0.62, 0.84] },
      porsche911: { cyl: 6,  harmRatio: 1.5,  idleRpm: 900,  maxRpm: 7500, exhaustHz: 155, intakeHz: 880,  turbo: 0.95, popChance: 0.75, gears: [0, 0.18, 0.37, 0.59, 0.81] },
      testarossa: { cyl: 12, harmRatio: 1.5,  idleRpm: 1050, maxRpm: 8200, exhaustHz: 215, intakeHz: 1150, turbo: 0.25, popChance: 0.80, gears: [0, 0.17, 0.35, 0.57, 0.79] },
    };

    class SoundFX {
      constructor() {
        this.ctx = null; this.enabled = true; this.noiseBuf = null;
        this.engGain = null; this.oscSub = null; this.oscFire = null; this.oscHarm = null;
        this.exhaustPeak = null; this.bodyFilter = null; this.intakeFilter = null; this.intakeGain = null;
        this.turboOsc = null; this.turboGain = null; this.skidFilter = null; this.skidGain = null;
        this.gear = 1; this.rpm = 900; this.load = 0; this.boost = 0;
        this.shiftCut = 0; this.wasGas = false; this.popCd = 0; this.lastCarId = 'seat127';
      }
      unlock() {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          const ctx = new AC();
          this.ctx = ctx;

          // White noise buffer (1.5s)
          const len = Math.floor(ctx.sampleRate * 1.5);
          this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
          const ch = this.noiseBuf.getChannelData(0);
          for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;

          // Low-frequency organic cylinder roughness buffer (20-45 Hz)
          const jLen = Math.floor(ctx.sampleRate * 1.0);
          const jBuf = ctx.createBuffer(1, jLen, ctx.sampleRate);
          const jd = jBuf.getChannelData(0);
          let lp = 0;
          for (let i = 0; i < jLen; i++) { lp += ((Math.random() * 2 - 1) - lp) * 0.015; jd[i] = lp * 6.5; }

          // Engine master bus with soft compressor
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -12; comp.ratio.value = 4.5;
          this.engGain = ctx.createGain(); this.engGain.gain.value = 0;
          comp.connect(this.engGain); this.engGain.connect(ctx.destination);

          // 1) Combustion firing oscillators (Sub-cycle + Firing + Harmonic)
          this.oscSub = ctx.createOscillator(); this.oscSub.type = 'triangle';
          this.oscFire = ctx.createOscillator(); this.oscFire.type = 'sawtooth';
          this.oscHarm = ctx.createOscillator(); this.oscHarm.type = 'sawtooth';
          const subG = ctx.createGain(); subG.gain.value = 0.52;
          const fireG = ctx.createGain(); fireG.gain.value = 0.44;
          const harmG = ctx.createGain(); harmG.gain.value = 0.24;

          const jitterSrc = ctx.createBufferSource(); jitterSrc.buffer = jBuf; jitterSrc.loop = true;
          const fJit = ctx.createGain(); fJit.gain.value = 2.6;
          const aJit = ctx.createGain(); aJit.gain.value = 0.22;
          jitterSrc.connect(fJit); fJit.connect(this.oscFire.frequency); fJit.connect(this.oscHarm.frequency);
          jitterSrc.connect(aJit); aJit.connect(fireG.gain);
          jitterSrc.start();

          // Asymmetric exhaust manifold overdrive
          const shaper = ctx.createWaveShaper();
          const curve = new Float32Array(512);
          for (let i = 0; i < 512; i++) { const x = (i * 2) / 512 - 1; curve[i] = Math.tanh(x * 2.4 + 0.22 * x * x); }
          shaper.curve = curve; shaper.oversample = '2x';

          this.exhaustPeak = ctx.createBiquadFilter();
          this.exhaustPeak.type = 'peaking'; this.exhaustPeak.frequency.value = 170;
          this.exhaustPeak.Q.value = 2.2; this.exhaustPeak.gain.value = 6.5;

          this.bodyFilter = ctx.createBiquadFilter();
          this.bodyFilter.type = 'lowpass'; this.bodyFilter.frequency.value = 420; this.bodyFilter.Q.value = 1.4;

          const bodyMix = ctx.createGain(); bodyMix.gain.value = 0.40;
          this.oscSub.connect(subG); this.oscFire.connect(fireG); this.oscHarm.connect(harmG);
          subG.connect(shaper); fireG.connect(shaper); harmG.connect(shaper);
          shaper.connect(this.exhaustPeak); this.exhaustPeak.connect(this.bodyFilter);
          this.bodyFilter.connect(bodyMix); bodyMix.connect(comp);
          this.oscSub.start(); this.oscFire.start(); this.oscHarm.start();

          // 2) Exhaust airflow & intake roar (bandpass noise)
          const flowSrc = ctx.createBufferSource(); flowSrc.buffer = this.noiseBuf; flowSrc.loop = true;
          this.intakeFilter = ctx.createBiquadFilter(); this.intakeFilter.type = 'bandpass';
          this.intakeFilter.frequency.value = 600; this.intakeFilter.Q.value = 1.3;
          this.intakeGain = ctx.createGain(); this.intakeGain.gain.value = 0.04;
          flowSrc.connect(this.intakeFilter); this.intakeFilter.connect(this.intakeGain); this.intakeGain.connect(comp);
          flowSrc.start();

          // 3) Turbocharger spool whistle
          this.turboOsc = ctx.createOscillator(); this.turboOsc.type = 'sine'; this.turboOsc.frequency.value = 1800;
          this.turboGain = ctx.createGain(); this.turboGain.gain.value = 0;
          this.turboOsc.connect(this.turboGain); this.turboGain.connect(comp);
          this.turboOsc.start();

          // 4) Tire screech / gravel scrub loop
          const skidSrc = ctx.createBufferSource(); skidSrc.buffer = this.noiseBuf; skidSrc.loop = true;
          this.skidFilter = ctx.createBiquadFilter(); this.skidFilter.type = 'bandpass';
          this.skidFilter.frequency.value = 1550; this.skidFilter.Q.value = 4.2;
          this.skidGain = ctx.createGain(); this.skidGain.gain.value = 0;
          skidSrc.connect(this.skidFilter); this.skidFilter.connect(this.skidGain); this.skidGain.connect(ctx.destination);
          skidSrc.start();
        }
        if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
        if (this.ctx && typeof music !== 'undefined') music.attach(this.ctx, this.noiseBuf);
      }
      playBackfirePop(intensity = 1.0) {
        if (!this.enabled || !this.ctx || !this.noiseBuf) return;
        const now = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(240 + Math.random() * 190, now); f.Q.value = 1.4;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.16 * intensity, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.075);
        src.connect(f); f.connect(g); g.connect(this.ctx.destination); src.start(now); src.stop(now + 0.085);
      }
      playBlowOff(intensity = 0.8) {
        if (!this.enabled || !this.ctx || !this.noiseBuf) return;
        const now = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'bandpass';
        f.frequency.setValueAtTime(3400, now); f.frequency.exponentialRampToValueAtTime(1400, now + 0.18); f.Q.value = 2.6;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.08 * intensity, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
        src.connect(f); f.connect(g); g.connect(this.ctx.destination); src.start(now); src.stop(now + 0.21);
      }
      setEngine(speedNorm, carIdOrPitch, active, opts = {}) {
        if (!this.ctx || !this.engGain) return;
        const now = this.ctx.currentTime;
        if (!this.enabled || !active) {
          this.engGain.gain.setTargetAtTime(0, now, 0.07);
          if (this.skidGain) this.skidGain.gain.setTargetAtTime(0, now, 0.06);
          return;
        }
        const carId = (typeof carIdOrPitch === 'string' && ENGINE_PROFILES[carIdOrPitch]) ? carIdOrPitch : save.currentCar;
        const prof = ENGINE_PROFILES[carId] || ENGINE_PROFILES.seat127;
        if (carId !== this.lastCarId) { this.lastCarId = carId; this.gear = 1; this.rpm = prof.idleRpm; }

        const gas = !!opts.gas;
        const nitro = !!opts.nitro;
        const dt = opts.dt || 0.016;
        const slip = opts.slip || 0;
        const surface = opts.surface || 'asphalt';

        if (this.popCd > 0) this.popCd -= dt;
        if (this.shiftCut > 0) this.shiftCut = Math.max(0, this.shiftCut - dt);

        // 5-speed gearbox with hysteresis & RPM drop on upshift
        const sp = Math.max(0, Math.min(1.22, speedNorm));
        let targetGear = 1;
        for (let g = 5; g >= 1; g--) {
          if (sp >= prof.gears[g - 1] + (g > this.gear ? 0.025 : -0.035)) { targetGear = g; break; }
        }
        if (targetGear > this.gear) {
          this.gear = targetGear;
          this.shiftCut = 0.065;
          if (Math.random() < prof.popChance * 0.8) this.playBackfirePop(0.8);
          if ((prof.turbo > 0.4 || nitro) && this.boost > 0.35) this.playBlowOff(prof.turbo || 0.7);
        } else if (targetGear < this.gear) {
          this.gear = targetGear;
        }

        // Lift-off exhaust crackle & turbo BOV when releasing gas at high RPM
        const rpmNormPre = (this.rpm - prof.idleRpm) / (prof.maxRpm - prof.idleRpm);
        if (this.wasGas && !gas && rpmNormPre > 0.55 && this.popCd <= 0) {
          this.popCd = 0.38;
          if (Math.random() < prof.popChance) this.playBackfirePop(0.85);
          if (prof.turbo > 0.4 && this.boost > 0.4) this.playBlowOff(prof.turbo);
        }
        this.wasGas = gas;

        // Target RPM inside current gear + launch slip in 1st gear / countdown revving
        const gLow = prof.gears[this.gear - 1];
        const gHigh = this.gear < 5 ? prof.gears[this.gear] + 0.03 : 1.18;
        const gearFrac = Math.max(0, Math.min(1.06, (sp - gLow) / Math.max(0.12, gHigh - gLow)));
        const launchRev = (this.gear === 1 && gas && sp < 0.14) ? (0.36 - sp * 1.4) : 0;
        const targetRpm = prof.idleRpm + (prof.maxRpm - prof.idleRpm) * Math.min(1.04, Math.max(0, gearFrac * 0.82 + (this.gear > 1 ? 0.24 : 0) + launchRev + (nitro ? 0.10 : 0)));
        this.rpm += (targetRpm - this.rpm) * Math.min(1, dt * (gas ? 11 : 6.5));
        const rpmNorm = Math.max(0, Math.min(1.08, (this.rpm - prof.idleRpm) / (prof.maxRpm - prof.idleRpm)));

        const targetLoad = (gas && this.shiftCut <= 0) ? (nitro ? 1.0 : 0.82) : 0.12;
        this.load += (targetLoad - this.load) * Math.min(1, dt * 14);
        const turboAmt = Math.max(prof.turbo, nitro ? 0.85 : 0);
        const targetBoost = (gas && rpmNorm > 0.28) ? turboAmt * rpmNorm : 0;
        this.boost += (targetBoost - this.boost) * Math.min(1, dt * 4.5);

        const cylFactor = prof.cyl === 12 ? 4.2 : prof.cyl / 2;
        const fireHz = Math.max(24, (this.rpm / 60) * cylFactor);
        this.oscSub.frequency.setTargetAtTime(fireHz * 0.5, now, 0.018);
        this.oscFire.frequency.setTargetAtTime(fireHz, now, 0.018);
        this.oscHarm.frequency.setTargetAtTime(fireHz * prof.harmRatio, now, 0.018);

        this.exhaustPeak.frequency.setTargetAtTime(prof.exhaustHz * (0.9 + rpmNorm * 0.35), now, 0.03);
        const cutoff = 230 + rpmNorm * 1150 + this.load * (prof.intakeHz * 1.35) + (nitro ? 520 : 0);
        this.bodyFilter.frequency.setTargetAtTime(Math.min(3400, cutoff), now, 0.025);

        this.intakeFilter.frequency.setTargetAtTime(prof.intakeHz * (0.55 + rpmNorm * 1.05), now, 0.03);
        this.intakeGain.gain.setTargetAtTime(0.025 + this.load * 0.14 + rpmNorm * 0.08 + (nitro ? 0.09 : 0), now, 0.03);

        this.turboOsc.frequency.setTargetAtTime(1750 + this.boost * 3400, now, 0.05);
        this.turboGain.gain.setTargetAtTime(this.boost * 0.024, now, 0.05);

        const cutMult = this.shiftCut > 0 ? 0.35 : 1.0;
        const vol = (0.14 + this.load * 0.12 + rpmNorm * 0.08) * cutMult;
        this.engGain.gain.setTargetAtTime(vol, now, 0.025);

        // Tire screech on asphalt drift or gravel scrub
        if (this.skidGain && this.skidFilter) {
          if (surface === 'asphalt' && slip > 0.24 && sp > 0.2) {
            this.skidFilter.frequency.setTargetAtTime(1450 + slip * 700, now, 0.04);
            this.skidFilter.Q.setTargetAtTime(5.2, now, 0.04);
            this.skidGain.gain.setTargetAtTime(Math.min(0.055, (slip - 0.22) * 0.12), now, 0.04);
          } else if (surface !== 'asphalt' && sp > 0.18) {
            this.skidFilter.frequency.setTargetAtTime(620 + sp * 380, now, 0.05);
            this.skidFilter.Q.setTargetAtTime(1.2, now, 0.05);
            this.skidGain.gain.setTargetAtTime(Math.min(0.04, sp * 0.035 + slip * 0.03), now, 0.05);
          } else {
            this.skidGain.gain.setTargetAtTime(0, now, 0.06);
          }
        }
      }
      shot() {
        if (!this.enabled || !this.ctx || !this.noiseBuf) return;
        const now = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100 + Math.random() * 350; f.Q.value = 1.6;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.13, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
        src.connect(f); f.connect(g); g.connect(this.ctx.destination); src.start(now); src.stop(now + 0.07);
      }
      dryClick() {
        if (!this.enabled || !this.ctx) return;
        const now = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'square'; o.frequency.setValueAtTime(240, now); o.frequency.exponentialRampToValueAtTime(90, now + 0.035);
        g.gain.setValueAtTime(0.06, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        o.connect(g); g.connect(this.ctx.destination); o.start(now); o.stop(now + 0.045);
      }
      explosion() {
        if (!this.enabled || !this.ctx || !this.noiseBuf) return;
        const now = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(520, now); f.frequency.exponentialRampToValueAtTime(65, now + 0.55);
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.32, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
        src.connect(f); f.connect(g); g.connect(this.ctx.destination); src.start(now); src.stop(now + 0.6);
      }
      pickup() {
        if (!this.enabled || !this.ctx) return;
        const now = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(580, now); o.frequency.exponentialRampToValueAtTime(1180, now + 0.12);
        g.gain.setValueAtTime(0.10, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        o.connect(g); g.connect(this.ctx.destination); o.start(now); o.stop(now + 0.15);
      }
      crash() {
        if (!this.enabled || !this.ctx || !this.noiseBuf) return;
        const now = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 340;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.15, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        src.connect(f); f.connect(g); g.connect(this.ctx.destination); src.start(now); src.stop(now + 0.13);
      }
      splat() {
        if (!this.enabled || !this.ctx || !this.noiseBuf) return;
        const now = this.ctx.currentTime, src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(620, now); f.frequency.exponentialRampToValueAtTime(140, now + 0.11); f.Q.value = 1.2;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.16, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
        src.connect(f); f.connect(g); g.connect(this.ctx.destination); src.start(now); src.stop(now + 0.13);
      }
      scream(vol = 1.0) {
        // Strictly active ONLY in Modo Gore!
        if (!this.enabled || !this.ctx || !save.classicBlood) return;
        const now = this.ctx.currentTime;
        if (this.lastScreamAt && now - this.lastScreamAt < 0.15) return;
        this.lastScreamAt = now;

        // Randomized human vocal profile (deep / mid / high voice)
        const voiceScale = 0.88 + Math.random() * 0.34;
        const baseF0 = (255 + Math.random() * 145);
        const dur = 0.42 + Math.random() * 0.16;

        // Glottal source (vocal cords) + breathy shout rasp
        const glottal = this.ctx.createOscillator();
        glottal.type = 'sawtooth';
        glottal.frequency.setValueAtTime(baseF0 * 1.08, now);
        glottal.frequency.exponentialRampToValueAtTime(baseF0 * 1.24, now + 0.045);
        glottal.frequency.exponentialRampToValueAtTime(baseF0 * 0.62, now + dur);

        // Nervous vocal vibrato / panic tremor
        const vib = this.ctx.createOscillator();
        const vibG = this.ctx.createGain();
        vib.frequency.value = 11.5 + Math.random() * 3.5;
        vibG.gain.value = baseF0 * 0.042;
        vib.connect(vibG); vibG.connect(glottal.frequency);

        const srcBus = this.ctx.createGain();
        srcBus.gain.value = 1.0;
        glottal.connect(srcBus);

        if (this.noiseBuf) {
          const breath = this.ctx.createBufferSource(); breath.buffer = this.noiseBuf;
          const bf = this.ctx.createBiquadFilter(); bf.type = 'bandpass'; bf.frequency.value = 1450 * voiceScale; bf.Q.value = 1.4;
          const bg = this.ctx.createGain(); bg.gain.value = 0.32;
          breath.connect(bf); bf.connect(bg); bg.connect(srcBus);
          breath.start(now); breath.stop(now + dur + 0.04);
        }

        // Parallel 3-formant vocal tract filter bank for open vowel /a/ ("AAAHHH!")
        const outGain = this.ctx.createGain();
        outGain.gain.setValueAtTime(0.001, now);
        outGain.gain.linearRampToValueAtTime(0.24 * vol, now + 0.022);
        outGain.gain.setValueAtTime(0.21 * vol, now + dur * 0.52);
        outGain.gain.exponentialRampToValueAtTime(0.001, now + dur);
        outGain.connect(this.ctx.destination);

        const formants = [
          { freq: 780 * voiceScale,  q: 5.5, gain: 1.0 }, // F1 (open jaw "A")
          { freq: 1260 * voiceScale, q: 7.0, gain: 0.72 }, // F2 ("A" vowel clarity)
          { freq: 2680 * voiceScale, q: 8.5, gain: 0.36 }, // F3 (scream presence)
        ];
        for (const fm of formants) {
          const bp = this.ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.setValueAtTime(fm.freq * 1.06, now);
          bp.frequency.exponentialRampToValueAtTime(fm.freq * 0.90, now + dur);
          bp.Q.value = fm.q;
          const fg = this.ctx.createGain(); fg.gain.value = fm.gain;
          srcBus.connect(bp); bp.connect(fg); fg.connect(outGain);
        }

        glottal.start(now); vib.start(now);
        glottal.stop(now + dur + 0.03); vib.stop(now + dur + 0.03);
      }
    }
    const sfx = new SoundFX();

    // =========================================================================
    // 4B. ORIGINAL PROCEDURAL SOUNDTRACK ENGINE (CARRERA / GARAJE / INTRO)
    // =========================================================================
    const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);
    class MusicEngine {
      constructor() {
        this.ctx = null; this.noiseBuf = null; this.bus = null;
        this.masterGain = null; this.delaySend = null; this.distCurve = null;
        this.enabled = save.musicOn !== false;
        this.track = 'intro';
        this.playing = false;
        this.step = 0;
        this.nextNoteTime = 0;
        this.timerId = null;
      }
      attach(ctx, noiseBuf) {
        if (!ctx) return;
        if (!this.ctx) {
          this.ctx = ctx;
          this.noiseBuf = noiseBuf;
          const comp = ctx.createDynamicsCompressor();
          comp.threshold.value = -14; comp.knee.value = 18; comp.ratio.value = 5;
          comp.attack.value = 0.004; comp.release.value = 0.14;
          this.masterGain = ctx.createGain();
          this.masterGain.gain.value = this.enabled ? this.targetGain() : 0;

          const delay = ctx.createDelay(0.6); delay.delayTime.value = 0.208;
          const fb = ctx.createGain(); fb.gain.value = 0.24;
          const df = ctx.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 2100;
          this.delaySend = ctx.createGain(); this.delaySend.gain.value = 0.26;
          this.delaySend.connect(delay); delay.connect(df); df.connect(fb); fb.connect(delay); df.connect(comp);

          comp.connect(this.masterGain);
          this.masterGain.connect(ctx.destination);
          this.bus = comp;

          const samples = 512;
          this.distCurve = new Float32Array(samples);
          for (let i = 0; i < samples; i++) {
            const x = (i * 2) / samples - 1;
            this.distCurve[i] = Math.tanh(x * 2.8);
          }
        }
        if (this.enabled && !this.playing) this.start();
      }
      targetGain() {
        return this.track === 'race' ? 0.30 : this.track === 'garage' ? 0.36 : 0.38;
      }
      setEnabled(on) {
        this.enabled = !!on;
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(this.enabled ? this.targetGain() : 0, this.ctx.currentTime, 0.05);
        }
        if (this.enabled && this.ctx && !this.playing) this.start();
        if (!this.enabled) this.stop();
      }
      setTrack(name) {
        if (this.track === name) return;
        this.track = name;
        this.step = 0;
        if (this.ctx && this.masterGain && this.enabled) {
          this.masterGain.gain.setTargetAtTime(this.targetGain(), this.ctx.currentTime, 0.08);
          this.nextNoteTime = this.ctx.currentTime + 0.05;
        }
      }
      start() {
        if (!this.ctx || !this.enabled || this.playing) return;
        this.playing = true;
        this.nextNoteTime = this.ctx.currentTime + 0.05;
        this.timerId = setInterval(() => this.scheduler(), 25);
      }
      stop() {
        this.playing = false;
        if (this.timerId) { clearInterval(this.timerId); this.timerId = null; }
      }
      playKick(t, vel = 1.0) {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(145, t); o.frequency.exponentialRampToValueAtTime(44, t + 0.085);
        g.gain.setValueAtTime(0.55 * vel, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.17);
        o.connect(g); g.connect(this.bus); o.start(t); o.stop(t + 0.18);
      }
      playSnare(t, vel = 1.0) {
        if (!this.noiseBuf) return;
        const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1850; f.Q.value = 0.9;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.30 * vel, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        src.connect(f); f.connect(g); g.connect(this.bus); src.start(t); src.stop(t + 0.15);
        const o = this.ctx.createOscillator(), og = this.ctx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(205, t); o.frequency.exponentialRampToValueAtTime(112, t + 0.06);
        og.gain.setValueAtTime(0.22 * vel, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        o.connect(og); og.connect(this.bus); o.start(t); o.stop(t + 0.1);
      }
      playHat(t, open = false, vel = 0.6) {
        if (!this.noiseBuf) return;
        const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 7400;
        const dur = open ? 0.15 : 0.036;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.13 * vel, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        src.connect(f); f.connect(g); g.connect(this.bus); src.start(t); src.stop(t + dur + 0.01);
      }
      playCrash(t, vel = 0.5) {
        if (!this.noiseBuf) return;
        const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf;
        const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 5200; f.Q.value = 0.5;
        const g = this.ctx.createGain(); g.gain.setValueAtTime(0.16 * vel, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.52);
        src.connect(f); f.connect(g); g.connect(this.bus); src.start(t); src.stop(t + 0.55);
      }
      playBass(t, midi, dur, accent = 1.0, style = 'rock') {
        const freq = midiToFreq(midi);
        const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
        o1.type = 'sawtooth'; o1.frequency.setValueAtTime(freq, t);
        o2.type = 'sine'; o2.frequency.setValueAtTime(freq * 0.5, t);
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass';
        f.Q.value = style === 'garage' ? 5.2 : 2.8;
        f.frequency.setValueAtTime(style === 'garage' ? 1650 : 1250, t);
        f.frequency.exponentialRampToValueAtTime(style === 'garage' ? 210 : 280, t + Math.min(dur, 0.12));
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.28 * accent, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o1.connect(f); o2.connect(f); f.connect(g); g.connect(this.bus);
        o1.start(t); o2.start(t); o1.stop(t + dur + 0.02); o2.stop(t + dur + 0.02);
      }
      playLead(t, midi, dur, vel = 0.85, gritty = true) {
        const freq = midiToFreq(midi);
        const o1 = this.ctx.createOscillator(), o2 = this.ctx.createOscillator();
        o1.type = gritty ? 'sawtooth' : 'triangle'; o2.type = gritty ? 'square' : 'sawtooth';
        o1.frequency.setValueAtTime(freq, t); o2.frequency.setValueAtTime(freq, t);
        o1.detune.value = -6; o2.detune.value = 6;
        if (dur >= 0.25) {
          const lfo = this.ctx.createOscillator(), lg = this.ctx.createGain();
          lfo.frequency.value = 5.6; lg.gain.value = 7;
          lfo.connect(lg); lg.connect(o1.detune); lg.connect(o2.detune);
          lfo.start(t + 0.08); lfo.stop(t + dur + 0.02);
        }
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass';
        f.frequency.setValueAtTime(gritty ? 2900 : 2100, t);
        f.frequency.exponentialRampToValueAtTime(gritty ? 1400 : 900, t + dur);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.15 * vel, t + 0.012);
        g.gain.setValueAtTime(0.13 * vel, t + Math.max(0.02, dur - 0.05));
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        if (gritty && this.distCurve) {
          const sh = this.ctx.createWaveShaper(); sh.curve = this.distCurve;
          o1.connect(sh); o2.connect(sh); sh.connect(f);
        } else { o1.connect(f); o2.connect(f); }
        f.connect(g); g.connect(this.bus); g.connect(this.delaySend);
        o1.start(t); o2.start(t); o1.stop(t + dur + 0.03); o2.stop(t + dur + 0.03);
      }
      playChord(t, notes, dur, vel = 0.55) {
        const f = this.ctx.createBiquadFilter(); f.type = 'lowpass';
        f.frequency.setValueAtTime(1450, t); f.frequency.exponentialRampToValueAtTime(620, t + dur);
        const g = this.ctx.createGain();
        g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.08 * vel, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        f.connect(g); g.connect(this.bus);
        for (const m of notes) {
          const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(midiToFreq(m), t);
          o.connect(f); o.start(t); o.stop(t + dur + 0.03);
        }
      }
      playArp(t, midi, dur, vel = 0.5) {
        const o = this.ctx.createOscillator(), f = this.ctx.createBiquadFilter(), g = this.ctx.createGain();
        o.type = 'square'; o.frequency.setValueAtTime(midiToFreq(midi), t);
        f.type = 'lowpass'; f.frequency.value = 1900;
        g.gain.setValueAtTime(0.06 * vel, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
        o.connect(f); f.connect(g); g.connect(this.bus); g.connect(this.delaySend);
        o.start(t); o.stop(t + dur + 0.02);
      }
      scheduler() {
        if (!this.playing || !this.enabled || !this.ctx || this.ctx.state !== 'running') return;
        const bpm = this.track === 'race' ? 144 : this.track === 'garage' ? 106 : 128;
        const sd = 60 / bpm / 4;
        if (this.nextNoteTime < this.ctx.currentTime - 0.2) this.nextNoteTime = this.ctx.currentTime + 0.05;
        while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
          const bar = Math.floor(this.step / 16), sec = Math.floor(bar / 4), b = bar % 4, s = this.step % 16;
          if (this.track === 'race') this.schedRace(sec, b, s, this.nextNoteTime, sd);
          else if (this.track === 'garage') this.schedGarage(sec, b, s, this.nextNoteTime, sd);
          else this.schedIntro(sec, b, s, this.nextNoteTime, sd);
          this.step = (this.step + 1) % 256;
          this.nextNoteTime += sd;
        }
      }
      schedRace(sec, b, s, t, sd) {
        const roots = sec === 2 ? [38, 39, 38, 33] : [38, 36, 34, 33];
        const root = roots[b];
        const chords = { 38:[50,53,57], 36:[48,52,55], 34:[46,50,53], 33:[45,49,55], 39:[51,55,58] };
        if (s === 0 && b === 0) this.playCrash(t, 0.5);
        const kp = sec === 3 ? [0,2,6,8,10,14] : [0,3,6,8,10,14];
        if (kp.includes(s)) this.playKick(t, s === 0 || s === 8 ? 1.0 : 0.78);
        if (s === 4 || s === 12 || (b === 3 && s === 15)) this.playSnare(t, s === 15 ? 0.75 : 1.0);
        if (s % 2 === 0) this.playHat(t, s === 6 || s === 14, s % 4 === 2 ? 0.7 : 0.44);
        if (s % 2 === 0 || s === 15) this.playBass(t, root + ((s === 6 || s === 14) ? 12 : s === 15 ? 7 : 0), sd * 1.75, s % 4 === 0 ? 1.0 : 0.78, 'rock');
        if (s === 0 || s === 6 || s === 10) this.playChord(t, chords[root], sd * (s === 0 ? 3.5 : 2.2), sec === 0 ? 0.45 : 0.65);
        if ((sec === 1 || sec === 3) && s % 2 === 1) { const ch = chords[root]; this.playArp(t, ch[(s >> 1) % ch.length] + 12, sd * 1.3, 0.4); }
        const melA = [
          [62,2],null,[62,1],[65,1],[69,2],null,[67,2],null,[65,2],null,[64,2],null,[62,2],null,[60,2],null,
          [60,2],null,[60,1],[64,1],[67,2],null,[65,2],null,[64,2],null,[62,2],null,[60,2],null,[57,2],null,
          [58,2],null,[58,1],[62,1],[65,2],null,[64,2],null,[62,2],null,[60,2],null,[58,2],null,[57,2],null,
          [61,3],null,null,[64,1],[67,2],null,[69,2],null,[67,2],null,[64,2],null,[61,2],null,[57,2],null,
        ];
        const melB = [
          [74,4],null,null,null,[72,2],null,[69,2],null,[70,3],null,null,[69,1],[67,2],null,[65,2],null,
          [72,4],null,null,null,[70,2],null,[67,2],null,[69,3],null,null,[67,1],[65,2],null,[64,2],null,
          [70,4],null,null,null,[69,2],null,[65,2],null,[67,2],null,[69,2],null,[70,2],null,[72,2],null,
          [73,4],null,null,null,[69,2],null,[73,2],null,[76,4],null,null,null,[73,2],null,[69,2],null,
        ];
        const melC = [
          [62,1],[63,1],[66,2],[67,2],[66,1],[63,1],[62,2],null,[69,2],[67,1],[66,1],[63,2],
          [63,1],[67,1],[70,2],[69,2],[67,1],[63,1],[62,2],null,[63,2],[66,2],[67,2],null,
          [62,1],[63,1],[66,2],[69,2],[70,2],[69,2],[67,2],[66,2],[63,2],null,
          [69,2],[67,1],[66,1],[64,2],[61,2],[64,2],[67,2],[69,2],[73,2],null,
        ];
        const melD = [
          [74,2],null,[77,2],null,[76,2],null,[74,2],null,[72,2],null,[74,2],null,[69,4],null,null,null,
          [72,2],null,[76,2],null,[74,2],null,[72,2],null,[70,2],null,[72,2],null,[67,4],null,null,null,
          [70,2],null,[74,2],null,[72,2],null,[70,2],null,[69,2],null,[70,2],null,[72,2],null,[74,2],null,
          [73,2],[76,2],[79,2],[76,2],[73,2],[69,2],[73,2],[76,2],
        ];
        const tbl = sec === 0 ? melA : sec === 1 ? melB : sec === 2 ? melC : melD;
        const note = tbl[(b * 16 + s) % tbl.length];
        if (note) this.playLead(t, note[0], sd * note[1] * 0.95, sec === 3 ? 0.95 : 0.85, true);
      }
      schedGarage(sec, b, s, t, sd) {
        const roots = [38, 38, 34, 33], root = roots[b];
        const chords = { 38:[50,53,57,60], 34:[46,50,53,57], 33:[45,49,55,58] };
        if (s === 0 && b === 0) this.playCrash(t, 0.28);
        if (s === 0 || s === 10 || (b === 3 && s === 14)) this.playKick(t, 0.9);
        if (s === 4 || s === 12) this.playSnare(t, 0.8);
        if (s % 2 === 0) this.playHat(t, s === 14, s % 4 === 2 ? 0.5 : 0.28);
        if ([0,3,6,8,10,14].includes(s)) this.playBass(t, root + (s === 6 ? 12 : s === 14 ? (b === 3 ? 3 : 7) : 0), sd * 1.9, s === 0 ? 0.95 : 0.72, 'garage');
        if (s === 0) this.playChord(t, chords[root], sd * 12, 0.5);
        if (s % 2 === 0) { const ch = chords[root]; this.playArp(t, ch[[0,1,2,3,2,1,2,0][(s >> 1) % 8]] + (sec % 2 === 1 ? 12 : 0), sd * 1.4, 0.35); }
        if (sec === 1 || sec === 3) {
          const motif = {
            0: [[69,3],null,null,null,null,null,[67,2],null,[65,3],null,null,null,[62,4]],
            1: [[65,2],null,[67,2],null,[69,4],null,null,null,[67,2],null,[65,2],null,[64,4]],
            2: [[62,3],null,null,null,null,null,[65,2],null,[69,3],null,null,null,[70,4]],
            3: [[69,3],null,null,[67,1],[64,4],null,null,null,[61,4],null,null,null,[64,4]],
          };
          const m = motif[b][s];
          if (m) this.playLead(t, m[0], sd * m[1] * 0.95, 0.65, false);
        }
      }
      schedIntro(sec, b, s, t, sd) {
        const roots = [38, 34, 36, 38], root = roots[b];
        const chords = { 38:[50,53,57,62], 34:[46,50,53,58], 36:[48,52,55,60] };
        if (s === 0 && (b === 0 || b === 2)) this.playCrash(t, 0.45);
        if (s === 0 || s === 6 || s === 8 || (sec >= 2 && s === 14)) this.playKick(t, 0.92);
        if (s === 4 || s === 12) this.playSnare(t, 0.88);
        if (s % 2 === 0) this.playHat(t, s === 12, 0.44);
        if (s % 2 === 0) this.playBass(t, root + (s === 14 ? 12 : 0), sd * 1.8, 0.88, 'rock');
        if (s === 0 || s === 8) this.playChord(t, chords[root], sd * 7.5, 0.62);
        const anthem = [
          [62,4],null,null,null,[65,2],null,[69,2],null,[74,6],null,null,null,null,null,[72,2],null,
          [70,4],null,null,null,[69,2],null,[65,2],null,[70,6],null,null,null,null,null,[69,2],null,
          [67,4],null,null,null,[72,2],null,[76,2],null,[74,4],null,null,null,[72,4],null,null,null,
          [74,8],null,null,null,null,null,null,null,[69,4],null,null,null,[72,4],null,null,null,
        ];
        const n = anthem[b * 16 + s];
        if (n) this.playLead(t, n[0] + (sec >= 2 ? 0 : -12), sd * n[1] * 0.95, 0.82, sec >= 1);
      }
    }
    const music = new MusicEngine();
    if (window.Platform) {
      window.Platform.init({
        setAdMuted(muted) {
          const contexts = new Set([sfx.ctx, music.ctx].filter(Boolean));
          contexts.forEach((c) => {
            try {
              if (muted && c.state === 'running') c.suspend();
              else if (!muted && c.state === 'suspended') c.resume();
            } catch (_) {}
          });
        },
      });
    }

    // =========================================================================
    // 5. CANVAS & 2.5D CAR RENDERER
    // =========================================================================
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    let lastCanvasCssW = 0, lastCanvasCssH = 0, lastCanvasDpr = 1;
    function ensureCanvasSize() {
      const cssW = Math.max(1, Math.round(canvas.clientWidth || window.innerWidth || 800));
      const cssH = Math.max(1, Math.round(canvas.clientHeight || window.innerHeight || 450));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.floor(cssW * dpr);
      const targetH = Math.floor(cssH * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH || lastCanvasDpr !== dpr) {
        canvas.width = targetW;
        canvas.height = targetH;
        lastCanvasCssW = cssW;
        lastCanvasCssH = cssH;
        lastCanvasDpr = dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: cssW, h: cssH };
    }
    window.addEventListener('resize', ensureCanvasSize);
    if (typeof ResizeObserver !== 'undefined') {
      try { new ResizeObserver(() => ensureCanvasSize()).observe(canvas); } catch (_) {}
    }
    ensureCanvasSize();

    function getSpriteImg(key) {
      const imgs = window.DR_SPRITE_IMGS;
      if (!imgs) return null;
      const im = imgs[key];
      return (im && im.complete && im.naturalWidth > 0) ? im : null;
    }

    function drawCarSprite(x, y, angle, spec, opts = {}) {
      const { steer = 0, nitro = false, firing = false, gunSide = 1, bumperLvl = 0, hpRatio = 1, night = false, name = null, isPlayer = false, hitFlash = 0, braking = false } = opts;
      const id = spec.id;
      const sprImg = getSpriteImg(id);

      if (sprImg) {
        const L = spec.length * 1.48;
        const aspect = sprImg.naturalHeight / sprImg.naturalWidth;
        const W = L * aspect;

        ctx.save();
        // 1. Soft directional ground drop shadow
        ctx.save();
        ctx.translate(x + 5.5, y + 7.5);
        ctx.rotate(angle);
        ctx.fillStyle = 'rgba(0,0,0,0.46)';
        ctx.beginPath();
        ctx.roundRect(-L * 0.48, -W * 0.44, L * 0.96, W * 0.88, 7);
        ctx.fill();
        ctx.restore();

        // 2. Ground layer: subtle steerable front wheel hints, headlight cones & twin Nitro afterburners
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);

        // Headlight cones cast on asphalt/gravel beneath the car nose
        const beamLen = night ? 175 : 58;
        const beamAlpha = night ? 0.34 : 0.13;
        const gBeam = ctx.createLinearGradient(L * 0.45, 0, L * 0.45 + beamLen, 0);
        gBeam.addColorStop(0, `rgba(254,249,195,${beamAlpha})`);
        gBeam.addColorStop(0.55, `rgba(254,243,199,${(beamAlpha * 0.45).toFixed(3)})`);
        gBeam.addColorStop(1, 'rgba(254,249,195,0)');
        ctx.fillStyle = gBeam;
        ctx.beginPath();
        ctx.moveTo(L * 0.44, -W * 0.36);
        ctx.lineTo(L * 0.44 + beamLen, -W * (night ? 1.85 : 0.92));
        ctx.lineTo(L * 0.44 + beamLen,  W * (night ? 1.85 : 0.92));
        ctx.lineTo(L * 0.44,  W * 0.36);
        ctx.closePath();
        ctx.fill();

        // Subtle turned front wheels visible on sharp drifts
        if (Math.abs(steer) > 0.10) {
          for (const wy of [-W * 0.44, W * 0.44]) {
            ctx.save();
            ctx.translate(L * 0.27, wy);
            ctx.rotate(steer * 0.46);
            ctx.fillStyle = '#0b0d11';
            ctx.beginPath(); ctx.roundRect(-5.5, -2.6, 11, 5.2, 1.5); ctx.fill();
            ctx.restore();
          }
        }

        // Twin Nitro afterburner flames!
        if (nitro) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          for (const ey of [-W * 0.22, W * 0.22]) {
            const fl = 20 + Math.random() * 22;
            const gJet = ctx.createLinearGradient(-L * 0.47, ey, -L * 0.47 - fl, ey);
            gJet.addColorStop(0, '#ffffff');
            gJet.addColorStop(0.28, '#38bdf8');
            gJet.addColorStop(0.68, '#f97316');
            gJet.addColorStop(1, 'rgba(249,115,22,0)');
            ctx.fillStyle = gJet;
            ctx.beginPath();
            ctx.moveTo(-L * 0.47, ey - 3.8);
            ctx.lineTo(-L * 0.47 - fl, ey);
            ctx.lineTo(-L * 0.47, ey + 3.8);
            ctx.closePath();
            ctx.fill();
          }
          ctx.restore();
        }
        ctx.restore();

        // 3. Elevated painted car body sprite + combat attachments
        ctx.save();
        ctx.translate(x, y - 2.0);
        ctx.rotate(angle);

        // Optional welded front ramming spikes
        if (bumperLvl > 0) {
          ctx.fillStyle = '#e2e8f0';
          ctx.strokeStyle = '#0f172a';
          ctx.lineWidth = 0.9;
          for (let s = -1; s <= 1; s++) {
            const sy = s * W * 0.24;
            ctx.beginPath();
            ctx.moveTo(L * 0.46, sy - 2.6);
            ctx.lineTo(L * 0.46 + 6.5 + bumperLvl * 2.2, sy);
            ctx.lineTo(L * 0.46, sy + 2.6);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }
        }

        // Draw crisp painted top-down car PNG!
        ctx.drawImage(sprImg, -L * 0.5, -W * 0.5, L, W);

        // Battle scorch & damage grime when HP < 65%
        if (hpRatio < 0.65) {
          const dA = Math.min(0.65, (0.68 - hpRatio) * 0.9);
          ctx.fillStyle = `rgba(12, 12, 16, ${dA.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(L * 0.22, -W * 0.14, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(-L * 0.16, W * 0.18, 4.8, 0, Math.PI * 2); ctx.fill();
        }

        // Crisp brief hit-flash glow when struck by bullets or rammed!
        if (hitFlash > 0) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(255, 240, 180, ${Math.min(0.75, hitFlash * 9).toFixed(2)})`;
          ctx.beginPath();
          ctx.roundRect(-L * 0.46, -W * 0.42, L * 0.92, W * 0.84, 6);
          ctx.fill();
          ctx.restore();
        }

        // Glowing brake / tail lights
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const tailAlpha = braking ? 0.85 : (night ? 0.55 : 0.25);
        const tailR = braking ? 7.5 : 4.5;
        for (const ty of [-W * 0.31, W * 0.31]) {
          const tg = ctx.createRadialGradient(-L * 0.47, ty, 0.5, -L * 0.47, ty, tailR);
          tg.addColorStop(0, `rgba(255,60,60,${tailAlpha})`);
          tg.addColorStop(1, 'rgba(239,68,68,0)');
          ctx.fillStyle = tg;
          ctx.beginPath(); ctx.arc(-L * 0.47, ty, tailR, 0, Math.PI * 2); ctx.fill();
        }
        // Subtle front headlight bulb glare
        if (night) {
          for (const hy of [-W * 0.31, W * 0.31]) {
            const hg = ctx.createRadialGradient(L * 0.47, hy, 0.5, L * 0.47, hy, 8);
            hg.addColorStop(0, 'rgba(255,253,220,0.85)');
            hg.addColorStop(1, 'rgba(254,240,138,0)');
            ctx.fillStyle = hg;
            ctx.beginPath(); ctx.arc(L * 0.47, hy, 8, 0, Math.PI * 2); ctx.fill();
          }
        }
        // Twin-barrel hood muzzle flash + warm dynamic bloom!
        if (firing) {
          const my = (gunSide || 1) * W * 0.21;
          const mx = L * 0.52;
          const mr = 7 + Math.random() * 6;
          const mg = ctx.createRadialGradient(mx, my, 1, mx, my, mr * 1.9);
          mg.addColorStop(0, '#ffffff');
          mg.addColorStop(0.35, '#fef08a');
          mg.addColorStop(0.7, 'rgba(249,115,22,0.55)');
          mg.addColorStop(1, 'rgba(249,115,22,0)');
          ctx.fillStyle = mg;
          ctx.beginPath(); ctx.arc(mx, my, mr * 1.9, 0, Math.PI * 2); ctx.fill();
          // Sharp directional muzzle spike
          ctx.fillStyle = '#fffbeb';
          ctx.beginPath();
          ctx.moveTo(mx - 2, my - 3.2);
          ctx.lineTo(mx + mr * 1.5, my);
          ctx.lineTo(mx - 2, my + 3.2);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
        ctx.restore();

        // 4. Floating HP bar & driver name tag
        if (hpRatio < 0.99 || (!isPlayer && name)) {
          const bw = 40;
          const barY = y - W * 0.65 - 12;
          ctx.fillStyle = 'rgba(0,0,0,0.72)';
          ctx.beginPath(); ctx.roundRect(x - bw / 2 - 1, barY - 1, bw + 2, 6.5, 2); ctx.fill();
          ctx.fillStyle = hpRatio > 0.5 ? '#22c55e' : hpRatio > 0.25 ? '#f59e0b' : '#ef4444';
          ctx.fillRect(x - bw / 2, barY, bw * Math.max(0, hpRatio), 4.5);
          if (!isPlayer && name) {
            ctx.font = '800 10px ui-sans-serif, system-ui, sans-serif';
            ctx.textAlign = 'center';
            ctx.strokeStyle = 'rgba(0,0,0,0.85)';
            ctx.lineWidth = 2.8;
            ctx.strokeText(name, x, barY - 4);
            ctx.fillStyle = 'rgba(255,255,255,0.96)';
            ctx.fillText(name, x, barY - 4);
          }
        }
        ctx.restore();
        return;
      }

      const L = spec.length * 1.12, W = spec.width * 1.12;

      // Helper: sculpted car body outline tailored to each classic model
      function traceSilhouette(scaleL = 1, scaleW = 1) {
        const hl = L * 0.5 * scaleL;
        const hw = W * 0.5 * scaleW;
        ctx.beginPath();
        if (id === 'porsche911') {
          // Tapered frog-eye nose + iconic wide rear 930 Turbo haunches
          ctx.moveTo(hl, -hw * 0.68);
          ctx.quadraticCurveTo(hl * 1.04, 0, hl, hw * 0.68);
          ctx.bezierCurveTo(hl * 0.55, hw * 0.90, -hl * 0.05, hw * 0.92, -hl * 0.45, hw * 1.06);
          ctx.quadraticCurveTo(-hl * 0.96, hw * 1.02, -hl, hw * 0.72);
          ctx.lineTo(-hl, -hw * 0.72);
          ctx.quadraticCurveTo(-hl * 0.96, -hw * 1.02, -hl * 0.45, -hw * 1.06);
          ctx.bezierCurveTo(-hl * 0.05, -hw * 0.92, hl * 0.55, -hw * 0.90, hl, -hw * 0.68);
        } else if (id === 'testarossa') {
          // Ultra-low wedge nose flaring wide behind the doors for side strakes
          ctx.moveTo(hl, -hw * 0.74);
          ctx.lineTo(hl * 1.03, -hw * 0.56);
          ctx.lineTo(hl * 1.03,  hw * 0.56);
          ctx.lineTo(hl, hw * 0.74);
          ctx.lineTo(hl * 0.15, hw * 0.88);
          ctx.lineTo(-hl * 0.15, hw * 1.04);
          ctx.lineTo(-hl * 0.98, hw * 1.02);
          ctx.lineTo(-hl, hw * 0.84);
          ctx.lineTo(-hl, -hw * 0.84);
          ctx.lineTo(-hl * 0.98, -hw * 1.02);
          ctx.lineTo(-hl * 0.15, -hw * 1.04);
          ctx.lineTo(hl * 0.15, -hw * 0.88);
        } else if (id === 'r4') {
          // Narrower rounded front hood + boxy classic 4L rear cabin
          ctx.moveTo(hl, -hw * 0.66);
          ctx.quadraticCurveTo(hl * 1.05, 0, hl, hw * 0.66);
          ctx.lineTo(hl * 0.35, hw * 0.82);
          ctx.lineTo(hl * 0.20, hw * 0.98);
          ctx.lineTo(-hl * 0.92, hw * 0.98);
          ctx.quadraticCurveTo(-hl, hw * 0.94, -hl, hw * 0.76);
          ctx.lineTo(-hl, -hw * 0.76);
          ctx.quadraticCurveTo(-hl, -hw * 0.94, -hl * 0.92, -hw * 0.98);
          ctx.lineTo(hl * 0.20, -hw * 0.98);
          ctx.lineTo(hl * 0.35, -hw * 0.82);
        } else {
          // Crisp tapered 70s/80s hatchback or 3-box sedan (127, Fiesta, Taunus, Audi 80)
          const r = (id === 'audi80' || id === 'taunus') ? 3.5 : 4.5;
          ctx.roundRect(-hl, -hw, hl * 2, hw * 2, r);
        }
        ctx.closePath();
      }

      ctx.save();
      // 1. Soft directional drop shadow
      ctx.save();
      ctx.translate(x + 4.5, y + 6.5); ctx.rotate(angle);
      ctx.fillStyle = 'rgba(0,0,0,0.42)';
      traceSilhouette(1.03, 1.05);
      ctx.fill();
      ctx.restore();

      // 2. Ground-level Tires (with steering front pair & nitro jet)
      ctx.save();
      ctx.translate(x, y); ctx.rotate(angle);
      const wheelW = (id === 'testarossa' || id === 'porsche911') ? 5.6 : 4.5;
      const wheelL = 9.0;
      const drawW = (wx, wy, st) => {
        ctx.save(); ctx.translate(wx, wy); ctx.rotate(st);
        ctx.fillStyle = '#0f1115';
        ctx.beginPath(); ctx.roundRect(-wheelL * 0.5, -wheelW * 0.5, wheelL, wheelW, 1.5); ctx.fill();
        ctx.fillStyle = '#475569';
        ctx.fillRect(-wheelL * 0.25, -wheelW * 0.5 + 0.5, wheelL * 0.5, 1.0);
        ctx.restore();
      };
      drawW(L * 0.30, -W * 0.49, steer * 0.42); drawW(L * 0.30, W * 0.49, steer * 0.42);
      drawW(-L * 0.30, -W * 0.50, 0); drawW(-L * 0.30, W * 0.50, 0);

      if (nitro) {
        const fl = 16 + Math.random() * 16;
        const g = ctx.createLinearGradient(-L * 0.5, 0, -L * 0.5 - fl, 0);
        g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#38bdf8'); g.addColorStop(1, 'rgba(249,115,22,0)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.moveTo(-L * 0.5, -4.5); ctx.lineTo(-L * 0.5 - fl, 0); ctx.lineTo(-L * 0.5, 4.5); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // 3. Lower Chassis, Bumpers & Sculpted Metallic Body (2.5D lift)
      ctx.save();
      ctx.translate(x, y - 2.8); ctx.rotate(angle);

      // Front & rear bumpers
      ctx.fillStyle = spec.bumper;
      ctx.fillRect(L * 0.47, -W * 0.44, 3.2, W * 0.88);
      ctx.fillRect(-L * 0.53, -W * 0.44, 3.2, W * 0.88);

      // Taunus steel bullbar / 127 rally spotlights
      if (id === 'taunus') {
        ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1.8;
        ctx.strokeRect(L * 0.48, -W * 0.30, 3.2, W * 0.60);
      }
      if (bumperLvl > 0) {
        ctx.fillStyle = '#e2e8f0';
        for (let s = -1; s <= 1; s++) {
          ctx.beginPath();
          ctx.moveTo(L * 0.52, s * W * 0.28 - 2.2);
          ctx.lineTo(L * 0.52 + 4.5 + bumperLvl * 1.6, s * W * 0.28);
          ctx.lineTo(L * 0.52, s * W * 0.28 + 2.2);
          ctx.closePath(); ctx.fill();
        }
      }

      // Sculpted painted body + subtle 3D metallic sheen gradient across width
      ctx.fillStyle = spec.color;
      traceSilhouette(1.0, 1.0);
      ctx.fill();

      const sheen = ctx.createLinearGradient(0, -W * 0.5, 0, W * 0.5);
      sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
      sheen.addColorStop(0.28, 'rgba(255,255,255,0.06)');
      sheen.addColorStop(0.65, 'rgba(0,0,0,0.05)');
      sheen.addColorStop(1, 'rgba(0,0,0,0.26)');
      ctx.fillStyle = sheen;
      traceSilhouette(1.0, 1.0);
      ctx.fill();

      // Subtle body contour outline for crisp legibility at speed
      ctx.strokeStyle = 'rgba(0,0,0,0.45)';
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Hood panel seam & model-specific details!
      ctx.strokeStyle = 'rgba(0,0,0,0.28)';
      ctx.lineWidth = 0.9;
      ctx.strokeRect(L * 0.16, -W * 0.36, L * 0.28, W * 0.72);

      // Side mirrors
      ctx.fillStyle = (id === 'seat127' || id === 'taunus') ? '#cbd5e1' : '#111827';
      ctx.fillRect(L * 0.14, -W * 0.56, 3.0, 2.2);
      ctx.fillRect(L * 0.14,  W * 0.56 - 2.2, 3.0, 2.2);

      if (id === 'seat127') {
        // 4 iconic round rally spotlights on bumper + dark grille
        ctx.fillStyle = '#111827';
        ctx.fillRect(L * 0.45, -W * 0.32, 3, W * 0.64);
        ctx.fillStyle = '#fef9c3';
        for (let k = -1.5; k <= 1.5; k += 1) {
          ctx.beginPath(); ctx.arc(L * 0.50, k * W * 0.15, 1.8, 0, Math.PI * 2); ctx.fill();
        }
      } else if (id === 'r4') {
        // Iconic red side stripes on the white 4L
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-L * 0.44, -W * 0.47, L * 0.76, 1.8);
        ctx.fillRect(-L * 0.44,  W * 0.47 - 1.8, L * 0.76, 1.8);
      } else if (id === 'fiesta') {
        // Black XR2 wheel arch flares + black front chin lip + twin fogs
        ctx.fillStyle = '#111827';
        ctx.fillRect(L * 0.46, -W * 0.44, 2.5, W * 0.88);
        ctx.fillRect(L * 0.18, -W * 0.50, 10, 1.8); ctx.fillRect(L * 0.18, W * 0.50 - 1.8, 10, 1.8);
        ctx.fillRect(-L * 0.38, -W * 0.50, 10, 1.8); ctx.fillRect(-L * 0.38, W * 0.50 - 1.8, 10, 1.8);
      } else if (id === 'audi80') {
        // Squared black 80s grille + Quattro silver rings + black rear lip
        ctx.fillStyle = '#0f172a';
        ctx.fillRect(L * 0.46, -W * 0.34, 2.6, W * 0.68);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillRect(L * 0.47, -4, 1.4, 8);
        ctx.fillStyle = '#111827';
        ctx.fillRect(-L * 0.49, -W * 0.44, 2.5, W * 0.88);
      } else if (id === 'porsche911') {
        // Iconic round frog-eye headlights + huge black rubber-trimmed whale-tail spoiler!
        ctx.fillStyle = '#fef9c3';
        ctx.beginPath(); ctx.arc(L * 0.42, -W * 0.30, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(L * 0.42,  W * 0.30, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.roundRect(-L * 0.50, -W * 0.46, 8.5, W * 0.92, 2); ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-L * 0.47, -W * 0.36, 5.0, W * 0.72);
      } else if (id === 'testarossa') {
        // Unmistakable Testarossa side strakes + rear red V12 louver deck!
        ctx.fillStyle = '#0f1115';
        for (let s = 0; s < 3; s++) {
          ctx.fillRect(-L * 0.32 + s * 4.5, -W * 0.51, 3.0, 4.2);
          ctx.fillRect(-L * 0.32 + s * 4.5,  W * 0.51 - 4.2, 3.0, 4.2);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.fillRect(-L * 0.43, -W * 0.28, L * 0.28, W * 0.56);
        // Red V12 manifold peeking through rear deck
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-L * 0.39, -W * 0.16, L * 0.18, W * 0.11);
        ctx.fillRect(-L * 0.39,  W * 0.05, L * 0.18, W * 0.11);
        // Yellow Ferrari shield on nose
        ctx.fillStyle = '#facc15';
        ctx.fillRect(L * 0.41, -1.6, 2.6, 3.2);
      }

      // Battle damage scorch marks when HP drops below 65%
      if (hpRatio < 0.65) {
        ctx.fillStyle = `rgba(15, 15, 18, ${(0.7 - hpRatio) * 0.85})`;
        ctx.beginPath(); ctx.arc(L * 0.25, -W * 0.18, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-L * 0.18, W * 0.22, 3.8, 0, Math.PI * 2); ctx.fill();
      }

      // Hood Machine Gun Barrel + Muzzle Flash
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(L * 0.18, -1.8, L * 0.35, 3.6);
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(L * 0.44, -1.1, L * 0.11, 2.2);
      if (firing) {
        ctx.fillStyle = '#fef08a';
        ctx.beginPath(); ctx.arc(L * 0.58, 0, 5.5 + Math.random() * 4, 0, Math.PI * 2); ctx.fill();
      }

      // Headlights & Night Beams
      if (id !== 'porsche911') {
        ctx.fillStyle = '#fef9c3';
        ctx.fillRect(L * 0.45, -W * 0.39, 2.8, 4.5);
        ctx.fillRect(L * 0.45,  W * 0.39 - 4.5, 2.8, 4.5);
      }
      const beamLen = night ? 135 : 44, beamAlpha = night ? 0.32 : 0.13;
      const g = ctx.createLinearGradient(L * 0.48, 0, L * 0.48 + beamLen, 0);
      g.addColorStop(0, `rgba(254,249,195,${beamAlpha})`); g.addColorStop(1, 'rgba(254,249,195,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(L * 0.48, -W * 0.40); ctx.lineTo(L * 0.48 + beamLen, -W * (night ? 1.85 : 0.9));
      ctx.lineTo(L * 0.48 + beamLen, W * (night ? 1.85 : 0.9)); ctx.lineTo(L * 0.48, W * 0.40);
      ctx.closePath(); ctx.fill();

      // Tail Lights
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-L * 0.50, -W * 0.40, 2.4, 4.8);
      ctx.fillRect(-L * 0.50,  W * 0.40 - 4.8, 2.4, 4.8);
      ctx.restore();

      // 4. Greenhouse / Glass Layer (tailored cabin placement per car!)
      const cabStart = id === 'testarossa' ? -L * 0.12 : id === 'taunus' || id === 'audi80' ? -L * 0.28 : -L * 0.36;
      const cabLen   = id === 'testarossa' ?  L * 0.42 : id === 'taunus' || id === 'audi80' ?  L * 0.48 :  L * 0.56;
      ctx.save();
      ctx.translate(x, y - 5.8); ctx.rotate(angle);
      ctx.fillStyle = '#151f2e';
      ctx.beginPath(); ctx.roundRect(cabStart, -W * 0.38, cabLen, W * 0.76, 3.5); ctx.fill();
      // Glossy windshield reflection streak
      ctx.fillStyle = 'rgba(186,230,253,0.48)';
      ctx.beginPath();
      ctx.moveTo(cabStart + cabLen - 5.5, -W * 0.32);
      ctx.lineTo(cabStart + cabLen - 1.2, -W * 0.30);
      ctx.lineTo(cabStart + cabLen - 1.2,  W * 0.30);
      ctx.lineTo(cabStart + cabLen - 5.5,  W * 0.32);
      ctx.closePath(); ctx.fill();
      // Rear window highlight
      ctx.fillStyle = 'rgba(148,163,184,0.28)';
      ctx.fillRect(cabStart + 1.5, -W * 0.28, 3.0, W * 0.56);
      ctx.restore();

      // 5. Roof Cap (highest 2.5D layer + Renault 4 roof rack with spare wheel!)
      const roofStart = cabStart + (id === 'r4' ? 3.5 : 5.5);
      const roofLen   = Math.max(8, cabLen - (id === 'r4' ? 9.5 : 12.5));
      ctx.save();
      ctx.translate(x, y - 7.8); ctx.rotate(angle);
      ctx.fillStyle = spec.roof;
      ctx.beginPath(); ctx.roundRect(roofStart, -W * 0.32, roofLen, W * 0.64, 3); ctx.fill();
      // Metallic roof highlight
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(roofStart + 1.5, -W * 0.25, roofLen - 3, W * 0.18);

      if (id === 'r4') {
        // Iconic 4L metal roof rack + spare tire strapped on top!
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.2;
        ctx.strokeRect(roofStart + 1.5, -W * 0.26, roofLen - 3, W * 0.52);
        ctx.fillStyle = '#111827';
        ctx.beginPath(); ctx.arc(roofStart + roofLen * 0.5, 0, 4.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#64748b';
        ctx.beginPath(); ctx.arc(roofStart + roofLen * 0.5, 0, 2.0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      // 6. Floating HP bar & driver name
      if (hpRatio < 0.99 || (!isPlayer && name)) {
        const bw = 36;
        ctx.fillStyle = 'rgba(0,0,0,0.65)'; ctx.fillRect(x - bw / 2, y - 26, bw, 4.5);
        ctx.fillStyle = hpRatio > 0.5 ? '#22c55e' : hpRatio > 0.25 ? '#f59e0b' : '#ef4444';
        ctx.fillRect(x - bw / 2 + 0.5, y - 25.5, (bw - 1) * Math.max(0, hpRatio), 3.5);
        if (!isPlayer && name) {
          ctx.font = '700 10px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.92)';
          ctx.fillText(name, x, y - 30);
        }
      }
      ctx.restore();
    }

    // =========================================================================
    // 6. INTRO CINEMATIC (FORD FIESTA XR2 vs SEAT 127)
    // =========================================================================
    let screenMode = 'intro';
    let introT = 0, introParts = [], introBullets = [], introShotTimer = 0, introBoomDone = false;
    const fiestaSpec = getCarSpec('fiesta'), seatSpec = getCarSpec('seat127');

    function startTitleDemo() {
      stopRaceLobbyTimers();
      if (window.Platform) window.Platform.gameplayStop();
      screenMode = 'title';
      titleDemo = true;
      sfx.setEngine(0, 60, false);
      music.setTrack('intro');
      document.getElementById('intro-overlay').classList.remove('hidden');
      document.getElementById('intro-title-block').classList.remove('hidden');
      document.getElementById('intro-caption').classList.add('hidden');
      document.getElementById('intro-quick-cta').classList.add('hidden');
      const watchBtn = document.getElementById('btn-watch-cinematic');
      if (watchBtn) watchBtn.classList.remove('hidden');
      const skipBtn = document.getElementById('btn-skip-intro');
      if (skipBtn) skipBtn.classList.add('hidden');
      const topBadge = document.getElementById('intro-top-badge');
      if (topBadge) topBadge.textContent = '1986 · LIVE CIRCUIT';
      document.getElementById('garage-screen').classList.add('hidden');
      document.getElementById('race-select-screen').classList.add('hidden');
      document.getElementById('race-hud').classList.add('hidden');
      document.getElementById('results-modal').classList.add('hidden');
      document.getElementById('victory-modal').classList.add('hidden');

      // Spin up a live AI showcase race right behind the title logo!
      activeTrack = buildRaceTrack(TRACKS.poligono);
      bullets = []; mines = []; particles = []; shockwaves = []; floatTexts = [];
      raceState = 'racing'; countdown = 0; raceClock = 0; playerDeadDelay = 0; koWinDelay = 0;
      spawnPickups();
      spawnTracksideLife();
      const s0 = activeTrack.samples[0];
      const startAng = Math.atan2(s0.ty, s0.tx);
      const demoCars = ['seat127', 'fiesta', 'porsche911', 'testarossa'];
      const demoNames = ['Ibérico 127', 'Brisa XR2', 'Carrera 86 RS', 'Rossa V12'];
      const gridOffsets = [[-40, -24], [-40, 24], [-96, -24], [-96, 24]];
      racers = demoCars.map((cid, i) => {
        const sp = getCarSpec(cid);
        const [back, lat] = gridOffsets[i];
        return {
          id: i, driverId: 'demo_' + i, driverRef: null, isPlayer: i === 0,
          name: demoNames[i], spec: sp, skill: 0.96 + i * 0.02,
          x: s0.x + s0.tx * back + s0.nx * lat, y: s0.y + s0.ty * back + s0.ny * lat,
          vx: s0.tx * 160, vy: s0.ty * 160, angle: startAng, steer: 0,
          hp: 9999, maxHp: 9999, nitro: 100, ammo: 999, maxAmmo: 999, dryClickCd: 0, minesLeft: 0,
          fireCd: 0, firingVis: 0, gunSide: 1, hitFlash: 0, braking: false, bumpCd: 0, wallCd: 0, destroyed: false,
          segIdx: 0, lap: 1, maxSector: 0, totalProgress: 0, finished: false, finishTime: 0,
          laneBias: (i - 1.5) * 16,
          maxSpeed: Math.max(350, sp.speed * 0.92), accel: Math.max(360, sp.accel * 0.92),
          grip: sp.grip, gunDmg: 0, fireRate: 0.16, bumperLvl: i === 0 ? 2 : 1,
        };
      });
      cam.x = racers[0].x; cam.y = racers[0].y; cam.zoom = 1.04; cam.shake = 0;
    }

    function startIntro() {
      stopRaceLobbyTimers();
      if (window.Platform) window.Platform.gameplayStop();
      screenMode = 'intro';
      titleDemo = false;
      sfx.setEngine(0, 60, false);
      music.setTrack('intro');
      introT = 0; introParts = []; introBullets = []; introShotTimer = 0; introBoomDone = false;
      document.getElementById('intro-overlay').classList.remove('hidden');
      document.getElementById('intro-title-block').classList.add('hidden');
      document.getElementById('intro-caption').classList.remove('hidden');
      document.getElementById('intro-quick-cta').classList.remove('hidden');
      const watchBtn = document.getElementById('btn-watch-cinematic');
      if (watchBtn) watchBtn.classList.add('hidden');
      const skipBtn = document.getElementById('btn-skip-intro');
      if (skipBtn) skipBtn.classList.remove('hidden');
      const topBadge = document.getElementById('intro-top-badge');
      if (topBadge) topBadge.textContent = '1986 · HIGHWAY IV · KM 142';
      document.getElementById('garage-screen').classList.add('hidden');
      document.getElementById('race-select-screen').classList.add('hidden');
      document.getElementById('race-hud').classList.add('hidden');
      document.getElementById('results-modal').classList.add('hidden');
    }

    function updateAndDrawIntro(dt) {
      introT += dt;
      const w = window.innerWidth, h = window.innerHeight, cx = w * 0.5, cy = h * 0.52;
      ctx.fillStyle = '#0d1118'; ctx.fillRect(0, 0, w, h);

      const roadH = Math.min(220, h * 0.36);
      const scroll = (introT * 520) % 120;
      ctx.fillStyle = '#242933'; ctx.fillRect(0, cy - roadH * 0.5, w, roadH);
      ctx.fillStyle = 'rgba(248,250,252,0.55)';
      ctx.fillRect(0, cy - roadH * 0.46, w, 3); ctx.fillRect(0, cy + roadH * 0.46, w, 3);
      ctx.fillStyle = 'rgba(250,204,21,0.65)';
      for (let x = -scroll; x < w + 120; x += 120) ctx.fillRect(x, cy - 2, 54, 4);

      const lampScroll = (introT * 520) % 340;
      for (let x = -lampScroll; x < w + 340; x += 340) {
        const g = ctx.createRadialGradient(x, cy - roadH * 0.45, 5, x, cy - roadH * 0.15, 130);
        g.addColorStop(0, 'rgba(251,191,36,0.24)'); g.addColorStop(1, 'rgba(251,191,36,0)');
        ctx.fillStyle = g; ctx.fillRect(x - 130, cy - roadH * 0.65, 260, roadH * 1.3);
      }

      const cap = document.getElementById('intro-caption');
      let fiestaX = cx + 70 + Math.sin(introT * 2.2) * 28;
      let fiestaY = cy - 22 + Math.sin(introT * 3.1) * 26;
      let fiestaAng = Math.cos(introT * 3.1) * 0.12;
      let seatX = cx - 95 + Math.min(80, introT * 20);
      let seatY = cy + 16 + Math.sin(introT * 2.5 - 0.8) * 24;
      let seatAng = Math.atan2(fiestaY - seatY, fiestaX - seatX) * 0.35;

      let firing = false;
      if (introT < 1.3) cap.textContent = T('introCap1');
      else if (introT < 3.0) {
        cap.textContent = T('introCap2');
        firing = true; introShotTimer += dt;
        if (introShotTimer > 0.10) {
          introShotTimer = 0; sfx.shot();
          introBullets.push({ x: seatX + 26, y: seatY - 3, vx: 640, vy: (fiestaY - seatY) * 1.4 });
        }
      } else if (introT < 4.2) {
        cap.textContent = T('introCap3');
        const spinT = introT - 3.0;
        fiestaX += spinT * 65; fiestaY -= spinT * 42; fiestaAng += spinT * 5.8; seatX += spinT * 135;
        if (!introBoomDone) {
          introBoomDone = true; sfx.explosion();
          for (let i = 0; i < 42; i++) {
            const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 210;
            introParts.push({ x: fiestaX, y: fiestaY, vx: Math.cos(a)*sp, vy: Math.sin(a)*sp, r: 6+Math.random()*14, life: 0.9, max: 0.9, fire: i < 24 });
          }
        }
      } else {
        cap.classList.add('hidden');
        document.getElementById('intro-quick-cta').classList.add('hidden');
        document.getElementById('intro-title-block').classList.remove('hidden');
        fiestaX = w + 300; seatX = w + 300;
      }

      if (introT < 4.1) {
        introParts.push({ x: seatX - 20, y: seatY + 2, vx: -180, vy: (Math.random()-0.5)*20, r: 4, life: 0.35, max: 0.35, fire: false });
        if (introT > 2.0) introParts.push({ x: fiestaX - 16, y: fiestaY, vx: -160, vy: (Math.random()-0.5)*30, r: 7, life: 0.45, max: 0.45, fire: Math.random() < 0.35 });
      }

      ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.5;
      for (let i = introBullets.length - 1; i >= 0; i--) {
        const b = introBullets[i]; b.x += b.vx * dt; b.y += b.vy * dt;
        ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - 16, b.y - b.vy * 0.02); ctx.stroke();
        if (Math.hypot(b.x - fiestaX, b.y - fiestaY) < 22) {
          for (let k = 0; k < 6; k++) introParts.push({ x: b.x, y: b.y, vx: (Math.random()-0.5)*160, vy: (Math.random()-0.5)*160, r: 3, life: 0.25, max: 0.25, fire: true });
          introBullets.splice(i, 1);
        } else if (b.x > w + 40) introBullets.splice(i, 1);
      }

      if (introT < 4.3) {
        ctx.save(); ctx.translate(fiestaX, fiestaY); ctx.scale(1.45, 1.45);
        drawCarSprite(0, 0, fiestaAng, fiestaSpec, { night: true, hpRatio: introT > 2.2 ? 0.3 : 1 }); ctx.restore();
        ctx.save(); ctx.translate(seatX, seatY); ctx.scale(1.45, 1.45);
        drawCarSprite(0, 0, seatAng, seatSpec, { night: true, firing, nitro: introT > 2.8, bumperLvl: 2 }); ctx.restore();
      }

      for (let i = introParts.length - 1; i >= 0; i--) {
        const p = introParts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; p.r += 14 * dt;
        if (p.life <= 0) { introParts.splice(i, 1); continue; }
        const a = p.life / p.max;
        ctx.fillStyle = p.fire ? `rgba(249,115,22,${a.toFixed(2)})` : `rgba(148,163,184,${(a*0.55).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }

      const barH = Math.max(28, h * 0.08);
      ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, w, barH); ctx.fillRect(0, h - barH, w, barH);
    }

    // =========================================================================
    // 7. TRACK BUILDER
    // =========================================================================
    function catmullRom(p0, p1, p2, p3, t) {
      const t2 = t * t, t3 = t2 * t;
      return 0.5 * ((2 * p1) + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3);
    }

    function makeSurfacePattern(baseHex, specks, style) {
      const c = document.createElement('canvas'); c.width = 128; c.height = 128;
      const g = c.getContext('2d');
      g.fillStyle = baseHex; g.fillRect(0, 0, 128, 128);
      let s = 4242;
      const rnd = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
      for (let i = 0; i < specks.length; i++) {
        const sp = specks[i];
        g.fillStyle = sp.color;
        for (let k = 0; k < sp.count; k++) {
          const x = rnd() * 128, y = rnd() * 128, sz = sp.min + rnd() * (sp.max - sp.min);
          g.fillRect(x, y, sz, sz * (sp.stretch || 1));
        }
      }
      if (style === 'asphalt') {
        // Subtle tar crack lines & aggregate shimmer
        g.strokeStyle = 'rgba(0,0,0,0.16)'; g.lineWidth = 0.8;
        for (let i = 0; i < 4; i++) {
          let x = rnd() * 128, y = rnd() * 128;
          g.beginPath(); g.moveTo(x, y);
          for (let j = 0; j < 4; j++) { x += (rnd() - 0.5) * 24; y += (rnd() - 0.5) * 24; g.lineTo(x, y); }
          g.stroke();
        }
      } else if (style === 'concrete') {
        g.strokeStyle = 'rgba(0,0,0,0.18)'; g.lineWidth = 1;
        g.strokeRect(0.5, 0.5, 63, 63); g.strokeRect(64.5, 64.5, 63, 63);
        g.strokeRect(64.5, 0.5, 63, 63); g.strokeRect(0.5, 64.5, 63, 63);
      } else if (style === 'grass') {
        g.strokeStyle = 'rgba(255,255,255,0.05)'; g.lineWidth = 1;
        for (let i = 0; i < 48; i++) {
          const x = rnd() * 128, y = rnd() * 128;
          g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y - 5); g.stroke();
        }
      }
      return c;
    }

    function buildRaceTrack(trDef) {
      const pts = trDef.points, n = pts.length, perSeg = 16, samples = [];
      for (let i = 0; i < n; i++) {
        const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
        for (let s = 0; s < perSeg; s++) {
          const t = s / perSeg;
          samples.push({
            x: catmullRom(p0[0], p1[0], p2[0], p3[0], t),
            y: catmullRom(p0[1], p1[1], p2[1], p3[1], t),
            w: p1[2] + (p2[2] - p1[2]) * t,
            surface: t < 0.5 ? p1[3] : p2[3],
            tx: 1, ty: 0, nx: 0, ny: 1, curv: 0,
            progress: (i * perSeg + s) / (n * perSeg),
          });
        }
      }
      const N = samples.length;
      for (let i = 0; i < N; i++) {
        const a = samples[(i - 1 + N) % N], b = samples[(i + 1) % N];
        const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1;
        samples[i].tx = dx / l; samples[i].ty = dy / l; samples[i].nx = -samples[i].ty; samples[i].ny = samples[i].tx;
      }
      // Compute signed curvature at each sample to place kerbs, braking marks & tire walls on real corners!
      for (let i = 0; i < N; i++) {
        const prev = samples[(i - 3 + N) % N], next = samples[(i + 3) % N];
        samples[i].curv = prev.tx * next.ty - prev.ty * next.tx;
      }

      const bg = document.createElement('canvas'); bg.width = trDef.worldW; bg.height = trDef.worldH;
      const bctx = bg.getContext('2d');
      const skid = document.createElement('canvas'); skid.width = trDef.worldW; skid.height = trDef.worldH;
      const sctx = skid.getContext('2d');

      let seed = 1337;
      for (let ci = 0; ci < trDef.id.length; ci++) seed = (seed * 31 + trDef.id.charCodeAt(ci) * 17) % 2147483647;
      const rand = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

      // 1) RICH BIOME TERRAIN TEXTURE (replaces flat HTML5 background!)
      const terrainStyle = trDef.propStyle === 'urban' ? 'concrete' : trDef.propStyle === 'pine' ? 'grass' : 'desert';
      const terrainTile = makeSurfacePattern(trDef.bgColor, [
        { color: trDef.bgAccent, count: 140, min: 1.5, max: 5.5 },
        { color: trDef.night ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.06)', count: 120, min: 1, max: 3 },
        { color: 'rgba(0,0,0,0.09)', count: 150, min: 1, max: 3.5 },
      ], terrainStyle);
      bctx.fillStyle = bctx.createPattern(terrainTile, 'repeat');
      bctx.fillRect(0, 0, trDef.worldW, trDef.worldH);

      // Large organic terrain patches (farmland plots, dry gullies, pine clearings, industrial yards)
      for (let i = 0; i < 65; i++) {
        const px = rand() * trDef.worldW, py = rand() * trDef.worldH;
        const rx = 55 + rand() * 145, ry = 35 + rand() * 95;
        bctx.save();
        bctx.translate(px, py); bctx.rotate(rand() * Math.PI);
        if (trDef.propStyle === 'urban') {
          bctx.fillStyle = trDef.night ? 'rgba(255,255,255,0.025)' : 'rgba(0,0,0,0.05)';
          bctx.fillRect(-rx * 0.5, -ry * 0.5, rx, ry);
          bctx.strokeStyle = 'rgba(255,255,255,0.04)'; bctx.lineWidth = 1.5;
          bctx.strokeRect(-rx * 0.5, -ry * 0.5, rx, ry);
        } else {
          bctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.065)' : 'rgba(255,240,200,0.045)';
          bctx.beginPath(); bctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); bctx.fill();
        }
        bctx.restore();
      }
      // Special biome terrain details: Vigo harbor water strip, Pirineos snow ridges, Mancha wheat furrows
      if (trDef.id === 'vigo') {
        const wg = bctx.createLinearGradient(0, 0, 0, 210);
        wg.addColorStop(0, '#0a1929'); wg.addColorStop(0.82, '#102a43'); wg.addColorStop(1, '#334155');
        bctx.fillStyle = wg; bctx.fillRect(0, 0, trDef.worldW, 185);
        bctx.strokeStyle = 'rgba(125,211,252,0.14)'; bctx.lineWidth = 2;
        for (let i = 0; i < 85; i++) {
          const wx = rand() * trDef.worldW, wy = 12 + rand() * 145;
          bctx.beginPath(); bctx.moveTo(wx, wy); bctx.lineTo(wx + 24 + rand() * 35, wy); bctx.stroke();
        }
        bctx.fillStyle = '#475569'; bctx.fillRect(0, 178, trDef.worldW, 12);
      } else if (trDef.id === 'mancha') {
        bctx.strokeStyle = 'rgba(133,96,35,0.16)'; bctx.lineWidth = 3;
        for (let y = 40; y < trDef.worldH; y += 22) {
          bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(trDef.worldW, y + 60); bctx.stroke();
        }
      } else if (trDef.id === 'pirineos') {
        for (let i = 0; i < 24; i++) {
          const sx = rand() * trDef.worldW, sy = rand() * trDef.worldH;
          let minD = Infinity;
          for (let j = 0; j < N; j += 4) { const d = Math.hypot(sx - samples[j].x, sy - samples[j].y) - samples[j].w; if (d < minD) minD = d; }
          if (minD > 110) {
            bctx.fillStyle = 'rgba(226,232,240,0.22)';
            bctx.beginPath(); bctx.ellipse(sx, sy, 32 + rand() * 55, 18 + rand() * 34, rand() * 3, 0, Math.PI * 2); bctx.fill();
          }
        }
      }

      // 2) PROCEDURAL ASPHALT & GRAVEL PATTERNS (real micro-grain!)
      const asphaltTile = makeSurfacePattern(trDef.night ? '#222731' : '#323842', [
        { color: trDef.night ? 'rgba(255,255,255,0.045)' : 'rgba(255,255,255,0.065)', count: 260, min: 1, max: 2.2 },
        { color: 'rgba(0,0,0,0.18)', count: 280, min: 1, max: 2.4 },
      ], 'asphalt');
      const gravelTile = makeSurfacePattern('#9a6d3f', [
        { color: '#b88752', count: 220, min: 1.2, max: 3.0 },
        { color: '#6b4725', count: 240, min: 1.2, max: 3.2 },
        { color: '#cfa370', count: 90, min: 1, max: 2 },
      ], 'gravel');
      const asphaltPat = bctx.createPattern(asphaltTile, 'repeat');
      const gravelPat = bctx.createPattern(gravelTile, 'repeat');

      // 3) TRACK SHOULDER, GRAVEL RUNOFF & DROP SHADOW
      const maxRoadW = Math.max(...samples.map(s => s.w));
      bctx.lineCap = 'round'; bctx.lineJoin = 'round';
      // Outer soft embankment shadow
      bctx.beginPath(); samples.forEach((s, i) => i === 0 ? bctx.moveTo(s.x + 5, s.y + 6) : bctx.lineTo(s.x + 5, s.y + 6)); bctx.closePath();
      bctx.strokeStyle = 'rgba(0,0,0,0.24)'; bctx.lineWidth = Math.max(176, maxRoadW * 2 + 52); bctx.stroke();
      // Gravel/dirt shoulder verge
      bctx.beginPath(); samples.forEach((s, i) => i === 0 ? bctx.moveTo(s.x, s.y) : bctx.lineTo(s.x, s.y)); bctx.closePath();
      bctx.strokeStyle = trDef.night ? '#333b4a' : '#6c583c'; bctx.lineWidth = Math.max(162, maxRoadW * 2 + 36); bctx.stroke();

      // 4) AUTOMATIC CORNER KERBS (red/white or yellow/black on high-curvature turns!)
      for (let i = 0; i < N; i++) {
        const a = samples[i], b = samples[(i + 1) % N];
        if (Math.abs(a.curv) > 0.14) {
          const isAlt = Math.floor(i / 2) % 2 === 0;
          const kerbCol = trDef.night
            ? (isAlt ? '#facc15' : '#18181b')
            : (isAlt ? '#dc2626' : '#f8fafc');
          for (const side of [-1, 1]) {
            const offA = a.w + 4.5, offB = b.w + 4.5;
            bctx.strokeStyle = kerbCol;
            bctx.lineWidth = 9;
            bctx.beginPath();
            bctx.moveTo(a.x + a.nx * side * offA, a.y + a.ny * side * offA);
            bctx.lineTo(b.x + b.nx * side * offB, b.y + b.ny * side * offB);
            bctx.stroke();
          }
        }
      }

      // 5) MAIN TEXTURED ROAD SURFACE + RUBBERED RACING LINE + EDGE STRIPES
      for (let i = 0; i < N; i++) {
        const a = samples[i], b = samples[(i + 1) % N];
        bctx.beginPath(); bctx.moveTo(a.x, a.y); bctx.lineTo(b.x, b.y);
        bctx.lineWidth = a.w * 2;
        bctx.strokeStyle = a.surface === 'asphalt' ? asphaltPat : gravelPat;
        bctx.stroke();

        // Rubbered-in darker racing groove / dirt ruts!
        bctx.lineWidth = a.w * 1.15;
        bctx.strokeStyle = a.surface === 'asphalt' ? 'rgba(10,12,18,0.18)' : 'rgba(84,52,22,0.16)';
        bctx.stroke();
      }

      // Crisp worn white edge lines & dashed center lane on asphalt + twin ruts on gravel
      for (let i = 0; i < N; i++) {
        const a = samples[i], b = samples[(i + 1) % N];
        if (a.surface === 'asphalt') {
          for (const side of [-1, 1]) {
            bctx.strokeStyle = trDef.night ? 'rgba(226,232,240,0.42)' : 'rgba(248,250,252,0.48)';
            bctx.lineWidth = 2.6;
            bctx.beginPath();
            bctx.moveTo(a.x + a.nx * side * (a.w - 4), a.y + a.ny * side * (a.w - 4));
            bctx.lineTo(b.x + b.nx * side * (b.w - 4), b.y + b.ny * side * (b.w - 4));
            bctx.stroke();
          }
          if (i % 4 < 2) {
            bctx.strokeStyle = trDef.night ? 'rgba(250,204,21,0.45)' : 'rgba(248,250,252,0.34)';
            bctx.lineWidth = 2.5;
            bctx.beginPath(); bctx.moveTo(a.x, a.y); bctx.lineTo(b.x, b.y); bctx.stroke();
          }
          // Pre-baked dark rubber braking marks entering sharp corners!
          if (Math.abs(samples[(i + 4) % N].curv) > 0.24 && Math.abs(a.curv) < 0.22) {
            bctx.strokeStyle = 'rgba(8,10,14,0.22)'; bctx.lineWidth = 3.5;
            for (const tireOff of [-9, 9]) {
              bctx.beginPath();
              bctx.moveTo(a.x + a.nx * tireOff, a.y + a.ny * tireOff);
              bctx.lineTo(b.x + b.nx * tireOff, b.y + b.ny * tireOff);
              bctx.stroke();
            }
          }
        } else {
          // Parallel dusty gravel wheel tracks
          bctx.strokeStyle = 'rgba(214,172,118,0.22)'; bctx.lineWidth = 7;
          for (const rut of [-a.w * 0.34, a.w * 0.34]) {
            bctx.beginPath();
            bctx.moveTo(a.x + a.nx * rut, a.y + a.ny * rut);
            bctx.lineTo(b.x + b.nx * rut, b.y + b.ny * rut);
            bctx.stroke();
          }
        }
      }

      // 6) ROADSIDE TIRE WALLS, CHEVRON CORNER SIGNS & VINTAGE IBERIAN BILLBOARDS!
      const sponsors = ['IBER-OIL 20W50', 'GOMAS IBÉRICAS', 'TURBO 84', 'TALLER PEPE', 'CAJA RALLY', 'CHAPA Y PLOMO'];
      const streetLights = [];
      for (let i = 6; i < N; i += 2) {
        const s = samples[i];
        // Tire wall stacks + chevron sign on outside of sharp turns
        if (Math.abs(s.curv) > 0.22 && i % 3 === 0) {
          const outSide = s.curv > 0 ? -1 : 1;
          const dist = s.w + 15;
          const tx = s.x + s.nx * outSide * dist, ty = s.y + s.ny * outSide * dist;
          bctx.save(); bctx.translate(tx, ty);
          bctx.fillStyle = 'rgba(0,0,0,0.4)'; bctx.beginPath(); bctx.arc(2, 2.5, 6.2, 0, Math.PI * 2); bctx.fill();
          bctx.fillStyle = (i % 6 === 0) ? '#dc2626' : '#f1f5f9';
          bctx.beginPath(); bctx.arc(0, 0, 5.8, 0, Math.PI * 2); bctx.fill();
          bctx.fillStyle = '#18181b'; bctx.beginPath(); bctx.arc(0, 0, 2.5, 0, Math.PI * 2); bctx.fill();
          bctx.restore();
        }
        // Reflective yellow/black chevron arrow board at apex exterior
        if (Math.abs(s.curv) > 0.30 && i % 8 === 0) {
          const outSide = s.curv > 0 ? -1 : 1;
          const dist = s.w + 26;
          bctx.save();
          bctx.translate(s.x + s.nx * outSide * dist, s.y + s.ny * outSide * dist);
          bctx.rotate(Math.atan2(s.ty, s.tx));
          bctx.fillStyle = '#facc15'; bctx.fillRect(-10, -4, 20, 8);
          bctx.fillStyle = '#111827';
          bctx.beginPath(); bctx.moveTo(-5, -4); bctx.lineTo(0, 0); bctx.lineTo(-5, 4); bctx.lineTo(-2, 4); bctx.lineTo(3, 0); bctx.lineTo(-2, -4); bctx.fill();
          bctx.restore();
        }
        // Vintage roadside sponsor billboards along straights
        if (Math.abs(s.curv) < 0.08 && i % 26 === 8) {
          const side = (i % 52 === 8) ? 1 : -1;
          const bx = s.x + s.nx * side * (s.w + 24), by = s.y + s.ny * side * (s.w + 24);
          const ang = Math.atan2(s.ty, s.tx);
          bctx.save(); bctx.translate(bx, by); bctx.rotate(ang);
          bctx.fillStyle = 'rgba(0,0,0,0.45)'; bctx.fillRect(-30, -3, 64, 12);
          bctx.fillStyle = i % 3 === 0 ? '#b91c1c' : i % 3 === 1 ? '#1d4ed8' : '#d97706';
          bctx.fillRect(-32, -6, 64, 11);
          bctx.strokeStyle = '#f8fafc'; bctx.lineWidth = 1.2; bctx.strokeRect(-32, -6, 64, 11);
          bctx.fillStyle = '#ffffff'; bctx.font = '900 7px ui-sans-serif, system-ui, sans-serif';
          bctx.textAlign = 'center'; bctx.textBaseline = 'middle';
          bctx.fillText(sponsors[i % sponsors.length], 0, 0);
          bctx.restore();
        }
        // Warm sodium streetlights on nocturnal circuits!
        if (trDef.night && i % 14 === 0) {
          const side = (i % 28 === 0) ? 1 : -1;
          const lx = s.x + s.nx * side * (s.w + 18), ly = s.y + s.ny * side * (s.w + 18);
          const gx = s.x + s.nx * side * (s.w * 0.45), gy = s.y + s.ny * side * (s.w * 0.45);
          streetLights.push({ lx, ly, gx, gy });
          // Pre-bake warm light pool on road surface
          const pool = bctx.createRadialGradient(gx, gy, 4, gx, gy, s.w * 1.15);
          pool.addColorStop(0, 'rgba(251,191,36,0.20)');
          pool.addColorStop(0.55, 'rgba(245,158,11,0.08)');
          pool.addColorStop(1, 'rgba(245,158,11,0)');
          bctx.fillStyle = pool;
          bctx.beginPath(); bctx.arc(gx, gy, s.w * 1.15, 0, Math.PI * 2); bctx.fill();
        }
      }

      // 7) START/FINISH CHECKERED LINE + PAINTED STARTING GRID BOXES
      const s0 = samples[0];
      const startAng = Math.atan2(s0.ty, s0.tx);
      bctx.save(); bctx.translate(s0.x, s0.y); bctx.rotate(startAng);
      // Gantry shadow projected on asphalt
      bctx.fillStyle = 'rgba(0,0,0,0.30)';
      bctx.fillRect(4, -s0.w - 10, 18, s0.w * 2 + 20);
      // Crisp checkered finish strip
      const sq = 8, rows = Math.floor((s0.w * 2) / sq);
      for (let r = 0; r < rows; r++) for (let c = 0; c < 3; c++) {
        bctx.fillStyle = ((r + c) % 2 === 0) ? '#f8fafc' : '#111827';
        bctx.fillRect(-12 + c * sq, -s0.w + r * sq, sq, sq);
      }
      // 4 Starting grid brackets behind the finish line
      bctx.strokeStyle = 'rgba(248,250,252,0.72)'; bctx.lineWidth = 2.2;
      for (const [bx, by] of [[-45, -24], [-45, 24], [-96, -24], [-96, 24]]) {
        bctx.beginPath();
        bctx.moveTo(bx + 18, by - 12); bctx.lineTo(bx + 22, by - 12);
        bctx.lineTo(bx + 22, by + 12); bctx.lineTo(bx + 18, by + 12);
        bctx.stroke();
      }
      bctx.restore();

      // 8) BIOME-SPECIFIC 2.5D LANDMARKS & PROPS (Grandstands, Windmills, Containers, Palms, Pines, Cortijos!)
      const props = [];
      // Always place a 2.5D Grandstand / Paddock Pit Building right beside the Start/Finish straight!
      const gsSide = -1;
      const gsX = s0.x + s0.nx * gsSide * (s0.w + 68) - s0.tx * 28;
      const gsY = s0.y + s0.ny * gsSide * (s0.w + 68) - s0.ty * 28;
      let gsClear = true;
      for (let i = 0; i < N; i += 3) {
        if (Math.hypot(gsX - samples[i].x, gsY - samples[i].y) < samples[i].w + 46) { gsClear = false; break; }
      }
      if (gsClear) {
        props.push({ x: gsX, y: gsY, w: 120, h: 42, r: 60, ang: startAng, kind: 'grandstand', lit: true, phase: 0 });
      }

      const neonSigns = ['TALLER', 'BAR', 'GAS', 'RALLY', 'GRÚA', 'HOTEL'];
      const contCols = ['#1d4ed8', '#b91c1c', '#15803d', '#d97706', '#475569'];
      for (let k = 0; k < 210; k++) {
        const px = 90 + rand() * (trDef.worldW - 180), py = 90 + rand() * (trDef.worldH - 180);
        if (trDef.id === 'vigo' && py < 210) continue; // Keep props out of Vigo harbor water
        let minD = Infinity;
        for (let i = 0; i < N; i += 2) { const d = Math.hypot(px - samples[i].x, py - samples[i].y) - samples[i].w; if (d < minD) minD = d; }
        if (minD > 82) {
          let kind = 'pine';
          if (trDef.id === 'mancha') {
            kind = (k % 11 === 0) ? 'windmill' : (k % 4 === 0) ? 'cortijo' : (k % 2 === 0) ? 'olive' : 'rock';
          } else if (trDef.id === 'vigo') {
            kind = (k % 3 !== 0) ? 'container' : 'building';
          } else if (trDef.id === 'costasol') {
            kind = (k % 2 === 0) ? 'palm' : 'building';
          } else if (trDef.id === 'alentejo') {
            kind = (k % 6 === 0) ? 'cortijo' : (k % 2 === 0) ? 'olive' : 'rock';
          } else if (trDef.propStyle === 'urban') {
            kind = (k % 5 === 0) ? 'palm' : 'building';
          } else if (trDef.propStyle === 'desert') {
            kind = (k % 5 === 0) ? 'cortijo' : (k % 2 === 0) ? 'rock' : 'olive';
          } else {
            kind = (k % 6 === 0) ? 'rock' : 'pine';
          }
          props.push({
            x: px, y: py,
            w: 44 + rand() * 54, h: 34 + rand() * 44, r: 16 + rand() * 19,
            kind,
            lit: rand() > 0.35,
            sign: neonSigns[k % neonSigns.length],
            color: contCols[k % contCols.length],
            ang: (rand() - 0.5) * 0.5,
            phase: rand() * Math.PI * 2,
            snow: trDef.id === 'pirineos' && rand() > 0.45,
          });
        }
      }
      // Sort props by Y for clean 2.5D depth layering
      props.sort((a, b) => a.y - b.y);
      return { def: trDef, samples, props, streetLights, bg, skid, sctx };
    }

    // =========================================================================
    // 8. DEATH RALLY COMBAT RACE ENGINE + 3-TIER BACKGROUND SIMULATION
    // =========================================================================
    let activeTrack = null, racers = [], bullets = [], mines = [], pickups = [], particles = [];
    let spectators = [], destructibles = [], debris = [], shockwaves = [], floatTexts = [];
    let titleDemo = false;
    let raceState = 'countdown', countdown = 1.5, totalLaps = 3, runCash = 0, runKills = 0, raceClock = 0;
    let playerDeadDelay = 0, koWinDelay = 0;
    let cam = { x: 0, y: 0, zoom: 1.0, shake: 0 }, killFeedTimer = 0;
    const keys = { up: false, down: false, left: false, right: false, fire: false, nitro: false };
    const touchStick = { active: false, id: null, ox: 0, oy: 0, cx: 0, cy: 0, mag: 0, angle: 0 };
    const touchBtns = { gas: false, brake: false, fire: false, nitro: false, steer: 0, steerId: null };

    function spawnFloatText(x, y, text, color = '#fde047') {
      if (titleDemo) return;
      floatTexts.push({ x, y: y - 14, text, color, life: 1.05, max: 1.05 });
    }

    function resetTouchInputs() {
      touchStick.active = false; touchStick.id = null; touchStick.mag = 0;
      touchBtns.gas = false; touchBtns.brake = false; touchBtns.fire = false; touchBtns.nitro = false;
      touchBtns.steer = 0; touchBtns.steerId = null;
      for (const id of ['steer-left-btn', 'steer-right-btn', 'btn-gas', 'btn-brake', 'btn-fire', 'btn-nitro', 'btn-mine']) {
        const el = document.getElementById(id);
        if (el) el.classList.remove('pressed');
      }
    }

    function syncTouchControlsUI() {
      const isButtons = (save.touchMode || 'buttons') === 'buttons';
      const steerPad = document.getElementById('touch-steer-pad');
      const stickHint = document.getElementById('stick-hint');
      if (steerPad) steerPad.classList.toggle('hidden', !isButtons);
      if (stickHint) {
        stickHint.classList.toggle('hidden', isButtons);
        if (!isButtons) stickHint.style.opacity = '1';
      }
      const gasBtn = document.getElementById('btn-gas');
      const gasLbl = document.getElementById('btn-gas-label');
      if (gasBtn && gasLbl) {
        gasBtn.classList.toggle('auto-on', !!save.autoGas);
        gasLbl.textContent = save.autoGas ? 'AUTO' : 'GAS';
      }
    }

    function triggerKillFeed(msg) {
      document.getElementById('kill-feed-txt').textContent = msg;
      document.getElementById('kill-feed').style.opacity = '1';
      killFeedTimer = 2.2;
    }

    function spawnPickups() {
      pickups = [];
      const samps = activeTrack.samples;
      const types = ['ammo', 'cash', 'repair', 'nitro', 'ammo', 'cash', 'nitro', 'ammo'];
      for (let i = 0; i < types.length; i++) {
        const s = samps[Math.floor(((i + 0.5) / types.length) * samps.length)];
        const lat = (i % 2 === 0 ? 1 : -1) * s.w * 0.35;
        pickups.push({ x: s.x + s.nx * lat, y: s.y + s.ny * lat, type: types[i], active: true, respawn: 0 });
      }
    }

    function spawnTracksideLife() {
      spectators = [];
      destructibles = [];
      debris = [];
      const samps = activeTrack.samples, N = samps.length;
      const shirts = ['#ef4444', '#f59e0b', '#3b82f6', '#10b981', '#e2e8f0', '#ec4899', '#a855f7'];
      const hats = ['#facc15', '#1e293b', '#dc2626', '#f8fafc', '#92400e'];

      // Place clusters of waving Iberian rally spectators along outer corners & start straight!
      for (let i = 4; i < N; i += 9) {
        const s = samps[i];
        const side = (i % 18 === 4) ? 1 : -1;
        const clusterCount = 2 + (i % 3);
        for (let c = 0; c < clusterCount; c++) {
          const offsetAlong = (c - 1) * 14;
          const distOut = s.w + 18 + (c % 2) * 11;
          const x = s.x + s.tx * offsetAlong + s.nx * side * distOut;
          const y = s.y + s.ty * offsetAlong + s.ny * side * distOut;
          spectators.push({
            x, y, homeX: x, homeY: y,
            outNx: s.nx * side, outNy: s.ny * side,
            faceAng: Math.atan2(-s.ny * side, -s.nx * side),
            shirt: shirts[(i + c) % shirts.length],
            hat: hats[(i + c * 2) % hats.length],
            hasFlag: c === 0 && (i % 2 === 0),
            phase: Math.random() * Math.PI * 2,
            fleeTimer: 0,
            dead: false,
            vx: 0, vy: 0,
            shout: '', shoutTimer: 0,
          });
        }
      }

      // Place destructible explosive fuel barrels & Spanish orange crates near track edges!
      for (let i = 10; i < N; i += 14) {
        const s = samps[i];
        const side = (i % 28 === 10) ? -1 : 1;
        const kind = (i % 3 === 0) ? 'barrel' : (i % 3 === 1) ? 'crate' : 'cone';
        const distOut = s.w + (kind === 'barrel' ? 11 : 9);
        destructibles.push({
          x: s.x + s.nx * side * distOut,
          y: s.y + s.ny * side * distOut,
          kind,
          alive: true,
          respawn: 0,
        });
      }
    }

    function pickDriversForTier(tierNum, count, excludeIds = new Set()) {
      const tierDef = TIER_DEFS[tierNum];
      // Drivers whose car belongs to this tier (prefer matching home tier first)
      const primary = save.drivers.filter(d => !excludeIds.has(d.id) && !d.isPlayer && d.tier === tierNum);
      const secondary = save.drivers.filter(d => !excludeIds.has(d.id) && !d.isPlayer && d.tier !== tierNum && tierDef.cars.includes(d.carId));
      const pool = [...primary, ...secondary];
      // Shuffle lightly so grid varies between rounds
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      return pool.slice(0, count);
    }

    function startRace(forcedRivals = null) {
      sfx.unlock();
      music.setTrack('race');
      ensureValidTierForCar();
      // Block starting a race if the current car is totaled (0% HP)
      if (getCarHpRatio(save.currentCar) <= 0.01) {
        openGarage();
        const tallerBtn = document.querySelector('[data-tab="upgrades"]');
        if (tallerBtn) tallerBtn.click();
        return;
      }

      screenMode = 'race';
      titleDemo = false;
      if (window.Platform) window.Platform.gameplayStart();
      document.getElementById('intro-overlay').classList.add('hidden');
      document.getElementById('garage-screen').classList.add('hidden');
      document.getElementById('race-select-screen').classList.add('hidden');
      document.getElementById('results-modal').classList.add('hidden');
      document.getElementById('victory-modal').classList.add('hidden');
      document.getElementById('race-hud').classList.remove('hidden');
      resetTouchInputs();
      syncTouchControlsUI();

      activeTrack = buildRaceTrack(TRACKS[save.selectedTrack]);
      bullets = []; mines = []; particles = []; shockwaves = []; floatTexts = [];
      runCash = 0; runKills = 0; raceState = 'countdown'; countdown = 1.5;
      playerDeadDelay = 0; koWinDelay = 0;
      spawnPickups();
      spawnTracksideLife();

      const tierDef = TIER_DEFS[save.selectedTier];
      document.getElementById('hud-tier-tag').textContent = window.I18N ? window.I18N.tierShort(save.selectedTier) : tierDef.short;

      const playerDriver = save.drivers.find(d => d.isPlayer);
      const playerSpec = getCarSpec(save.currentCar);
      const playerUp = getCarUpgrades(save.currentCar);
      const playerHpRatio = getCarHpRatio(save.currentCar);
      const rivalDrivers = (Array.isArray(forcedRivals) && forcedRivals.length === 3)
        ? forcedRivals
        : pickDriversForTier(save.selectedTier, 3);

      const s0 = activeTrack.samples[0];
      const startAng = Math.atan2(s0.ty, s0.tx);
      const gridOffsets = [[-45, -24], [-45, 24], [-96, -24], [-96, 24]];

      const entries = [
        ...rivalDrivers.map(d => ({ driver: d, spec: getCarSpec(d.carId), isPlayer: false })),
        { driver: playerDriver, spec: playerSpec, isPlayer: true },
      ];

      racers = entries.map((ent, i) => {
        const [back, lat] = gridOffsets[i];
        const up = ent.isPlayer ? playerUp : {
          engine: Math.min(3, save.selectedTier - 1 + Math.floor(save.round / 5)),
          tires:  Math.min(3, save.selectedTier - 1 + Math.floor(save.round / 5)),
          armor:  Math.min(3, save.selectedTier - 1 + Math.floor(save.round / 5)),
          gun:    Math.min(3, save.selectedTier - 1 + Math.floor(save.round / 6)),
          bumper: Math.min(2, save.selectedTier - 1),
          mines:  1,
        };
        const maxHp = Math.round(ent.spec.armor * (1 + up.armor * 0.28));
        const startHp = ent.isPlayer ? Math.max(1, Math.round(maxHp * playerHpRatio)) : maxHp;
        const maxAmmo = 40 + (up.gun || 0) * 10;
        return {
          id: i,
          driverId: ent.driver.id,
          driverRef: ent.driver,
          isPlayer: ent.isPlayer,
          name: ent.isPlayer ? 'TÚ' : ent.driver.name,
          spec: ent.spec,
          skill: ent.isPlayer ? 1.0 : ent.driver.skill,
          x: s0.x + s0.tx * back + s0.nx * lat,
          y: s0.y + s0.ty * back + s0.ny * lat,
          vx: 0, vy: 0, angle: startAng, steer: 0,
          hp: startHp, maxHp, nitro: 100, ammo: maxAmmo, maxAmmo, dryClickCd: 0, minesLeft: 1 + (up.mines || 0),
          fireCd: 0, firingVis: 0, gunSide: 1, hitFlash: 0, braking: false, bumpCd: 0, wallCd: 0, destroyed: false,
          segIdx: 0, lap: 1, maxSector: 0, totalProgress: 0,
          finished: false, finishTime: 0, laneBias: (i - 1.5) * 14,
          maxSpeed: ent.spec.speed * (1 + up.engine * 0.07),
          accel: ent.spec.accel * (1 + up.engine * 0.07),
          grip: ent.spec.grip * (1 + up.tires * 0.12),
          gunDmg: ent.spec.weaponDmg * (1 + up.gun * 0.25),
          fireRate: Math.max(0.08, 0.145 - up.gun * 0.018),
          bumperLvl: up.bumper || 0,
        };
      });

      const player = racers.find(r => r.isPlayer);
      cam.x = player.x; cam.y = player.y; cam.shake = 0;
      document.getElementById('countdown-el').classList.remove('hidden');
      document.getElementById('stick-hint').style.opacity = '1';
      const pcPill = document.getElementById('pc-controls-pill');
      if (pcPill) pcPill.style.opacity = '1';
      if (playerHpRatio < 0.99) {
        triggerKillFeed(`⚠️ ${T('badgeDamaged', { hp: Math.round(playerHpRatio * 100) })}`);
      } else if (!playerSpec.tiers.includes(save.selectedTier) && Math.max(...playerSpec.tiers) < save.selectedTier) {
        const tShort = window.I18N ? window.I18N.tierShort(save.selectedTier) : tierDef.short;
        triggerKillFeed(T('kfUnderpowered', { car: playerSpec.name, tier: tShort }));
      }
    }

    function findNearestSeg(x, y, hint) {
      const samps = activeTrack.samples, N = samps.length;
      let bi = hint, bd2 = Infinity;
      for (let off = -18; off <= 18; off++) {
        const i = (hint + off + N) % N;
        const d2 = (x - samps[i].x) ** 2 + (y - samps[i].y) ** 2;
        if (d2 < bd2) { bd2 = d2; bi = i; }
      }
      if (bd2 > 260 * 260) {
        for (let i = 0; i < N; i++) {
          const d2 = (x - samps[i].x) ** 2 + (y - samps[i].y) ** 2;
          if (d2 < bd2) { bd2 = d2; bi = i; }
        }
      }
      return { idx: bi, dist: Math.sqrt(bd2), seg: samps[bi] };
    }

    function wrapAngle(a) { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a; }

    function spawnExplosion(x, y, count = 28) {
      if (!titleDemo) sfx.explosion();
      cam.shake = Math.min(20, cam.shake + (titleDemo ? 5 : 13));
      // Expanding fiery shockwave ring
      shockwaves.push({ x, y, r: 8, maxR: 52 + count * 1.15, life: 0.34, max: 0.34 });
      // Permanent charred blast crater baked into the track surface
      if (activeTrack && activeTrack.sctx) {
        const sc = activeTrack.sctx;
        sc.save();
        const cg = sc.createRadialGradient(x, y, 2, x, y, 24 + count * 0.45);
        cg.addColorStop(0, 'rgba(8,8,10,0.72)');
        cg.addColorStop(0.55, 'rgba(20,16,14,0.38)');
        cg.addColorStop(1, 'rgba(0,0,0,0)');
        sc.fillStyle = cg;
        sc.beginPath(); sc.arc(x, y, 24 + count * 0.45, 0, Math.PI * 2); sc.fill();
        sc.restore();
      }
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2, sp = 35 + Math.random() * 210;
        const kind = i < count * 0.18 ? 'spark' : i < count * 0.62 ? 'fire' : 'smoke';
        particles.push({
          x, y, vx: Math.cos(a) * sp * (kind === 'spark' ? 1.5 : 1), vy: Math.sin(a) * sp * (kind === 'spark' ? 1.5 : 1),
          r: kind === 'spark' ? 2.2 : 5 + Math.random() * 12,
          life: kind === 'spark' ? 0.35 + Math.random() * 0.25 : 0.55 + Math.random() * 0.42,
          max: 0.95, kind,
        });
      }
    }

    function damageRacer(target, amount, attacker) {
      if (target.destroyed || target.finished || raceState !== 'racing' || titleDemo) return;
      target.hp -= amount;
      target.hitFlash = 0.085;
      if (target.hp <= 0) {
        target.hp = 0;
        target.destroyed = true;
        target.usingNitro = false;
        target.vx *= 0.18;
        target.vy *= 0.18;
        spawnExplosion(target.x, target.y, 40);
        if (target.isPlayer) {
          save.carHpRatio[save.currentCar] = 0;
          persistSave();
          sfx.setEngine(0, 60, false);
          if (playerDeadDelay <= 0) playerDeadDelay = 1.75;
          triggerKillFeed(T('kfPlayerWrecked'));
          spawnFloatText(target.x, target.y, '💥 WRECKED!', '#f87171');
        } else {
          if (attacker && attacker.isPlayer) {
            const bounty = TIER_DEFS[save.selectedTier].killBounty || 250;
            runKills++; runCash += bounty;
            triggerKillFeed(T('kfRivalWrecked', { name: target.name, bounty: bounty.toLocaleString() }));
            spawnFloatText(target.x, target.y, `💥 KO! +${bounty}`, '#fde047');
          } else {
            triggerKillFeed(T('kfRivalBoom', { name: target.name }));
            spawnFloatText(target.x, target.y, '💥 KO!', '#fb923c');
          }
          const player = racers.find(r => r.isPlayer);
          const rivalsAlive = racers.filter(r => !r.isPlayer && !r.destroyed).length;
          if (rivalsAlive === 0 && player && !player.destroyed && koWinDelay <= 0) {
            koWinDelay = 1.25;
            const koBonus = Math.round(activeTrack.def.basePrize * 0.50);
            triggerKillFeed(T('kfKoBonus', { amt: koBonus.toLocaleString() }));
          }
        }
      }
    }

    function dropMine(r) {
      if (r.minesLeft <= 0 || r.destroyed || raceState !== 'racing' || titleDemo) return;
      r.minesLeft--;
      mines.push({ x: r.x - Math.cos(r.angle)*26, y: r.y - Math.sin(r.angle)*26, ownerId: r.id, armTimer: 0.55 });
      sfx.pickup();
      if (r.isPlayer) spawnFloatText(r.x, r.y, '💣 MINE', '#f59e0b');
    }

    function stepRace(dt) {
      if (raceState === 'countdown') {
        countdown -= dt;
        const pl = racers.find(r => r.isPlayer);
        if (pl) {
          const revGas = keys.up || touchBtns.gas || touchBtns.nitro || (touchStick.active && touchStick.mag > 0.25);
          sfx.setEngine(revGas ? 0.16 : 0, pl.spec.id, true, { gas: revGas, nitro: false, slip: 0, surface: 'asphalt', dt });
        }
        const el = document.getElementById('countdown-txt');
        if (countdown > 1.0) el.textContent = '3';
        else if (countdown > 0.5) el.textContent = '2';
        else if (countdown > 0) el.textContent = '1';
        else {
          raceState = 'racing'; raceClock = 0; el.textContent = T('goTxt');
          setTimeout(() => document.getElementById('countdown-el').classList.add('hidden'), 420);
        }
        return;
      }

      if (raceState === 'racing') {
        raceClock += dt;
        if (!titleDemo) {
          if (playerDeadDelay > 0) {
            playerDeadDelay -= dt;
            if (playerDeadDelay <= 0) {
              finishRaceAndSimulateLeague(true, false);
              return;
            }
          } else if (koWinDelay > 0) {
            koWinDelay -= dt;
            if (koWinDelay <= 0) {
              finishRaceAndSimulateLeague(false, true);
              return;
            }
          }
        }
      }
      const samps = activeTrack.samples, N = samps.length;

      for (const r of racers) {
        if (r.destroyed) {
          // Charred wreck stays on track and smokes — NO RESPAWN!
          r.vx *= Math.exp(-3.8 * dt);
          r.vy *= Math.exp(-3.8 * dt);
          r.x += r.vx * dt;
          r.y += r.vy * dt;
          if (Math.random() < 0.28) {
            particles.push({
              x: r.x + (Math.random() - 0.5) * 10,
              y: r.y + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 16,
              vy: -14 - Math.random() * 14,
              r: 4 + Math.random() * 5,
              life: 0.65, max: 0.65,
              kind: Math.random() < 0.22 ? 'fire' : 'smoke',
            });
          }
          continue;
        }
        if (r.fireCd > 0) r.fireCd -= dt;
        if (r.firingVis > 0) r.firingVis -= dt;
        if (r.hitFlash > 0) r.hitFlash -= dt;
        if (r.dryClickCd > 0) r.dryClickCd -= dt;
        if (r.bumpCd > 0) r.bumpCd -= dt;
        if (r.wallCd > 0) r.wallCd -= dt;

        let gas = false, brake = false, steerCmd = 0, wantFire = false, wantNitro = false;
        if (r.isPlayer && !r.finished && !titleDemo) {
          const kbSteer = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
          if (touchBtns.steer !== 0) {
            steerCmd = touchBtns.steer;
          } else if (touchStick.active && touchStick.mag > 0.14) {
            const diff = wrapAngle(touchStick.angle - r.angle);
            steerCmd = Math.max(-1, Math.min(1, diff * 2.2));
          } else {
            steerCmd = kbSteer;
          }
          brake = keys.down || touchBtns.brake;
          // Ergonomic handheld rule: GAS pedal, NITRO, or FIRE (unless braking) all keep throttle on!
          gas = !brake && (
            keys.up ||
            save.autoGas ||
            touchBtns.gas ||
            touchBtns.nitro ||
            touchBtns.fire ||
            (touchStick.active && touchStick.mag > 0.25)
          );
          wantFire = keys.fire || touchBtns.fire;
          wantNitro = keys.nitro || touchBtns.nitro;
        } else {
          const look = samps[(r.segIdx + 11) % N];
          const desired = Math.atan2(look.y + look.ny * r.laneBias - r.y, look.x + look.nx * r.laneBias - r.x);
          const diff = wrapAngle(desired - r.angle);
          steerCmd = Math.max(-1, Math.min(1, diff * 2.4));
          gas = Math.abs(diff) < 1.35; brake = Math.abs(diff) > 1.5;
          for (const other of racers) {
            if (other.id === r.id || other.destroyed) continue;
            const dx = other.x - r.x, dy = other.y - r.y, d = Math.hypot(dx, dy);
            if (d < (titleDemo ? 340 : 260) && Math.abs(wrapAngle(Math.atan2(dy, dx) - r.angle)) < (titleDemo ? 0.34 : 0.22)) { wantFire = true; break; }
          }
          if (Math.abs(diff) < 0.18 && r.nitro > 45 && Math.random() < (titleDemo ? 0.045 : 0.018)) wantNitro = true;
        }
        r.braking = brake;

        const hit = findNearestSeg(r.x, r.y, r.segIdx);
        r.segIdx = hit.idx;
        const surface = hit.dist > hit.seg.w + 4 ? 'offroad' : hit.seg.surface;

        r.steer += (steerCmd - r.steer) * Math.min(1, dt * 14);
        const speed = Math.hypot(r.vx, r.vy);
        r.angle = wrapAngle(r.angle + r.steer * 3.55 * Math.min(1, speed / 55 + 0.16) * dt);

        const fx = Math.cos(r.angle), fy = Math.sin(r.angle), rx = -fy, ry = fx;
        let vFwd = r.vx * fx + r.vy * fy, vLat = r.vx * rx + r.vy * ry;

        const useNitro = wantNitro && r.nitro > 4 && gas;
        if (useNitro) r.nitro = Math.max(0, r.nitro - 40 * dt);
        else r.nitro = Math.min(100, r.nitro + 9 * dt);

        const aiMult = r.isPlayer ? 1.0 : Math.min(1.06, r.skill);
        const surfMult = surface === 'offroad' ? 0.62 : surface === 'gravel' ? (0.86 * r.spec.gravelBonus) : 1.0;
        const maxV = r.maxSpeed * aiMult * Math.min(1.06, surfMult) * (useNitro ? 1.34 : 1.0);

        if (gas) vFwd += r.accel * aiMult * (useNitro ? 1.70 : 1.0) * dt;
        if (brake) vFwd -= 490 * dt;

        const latGrip = surface === 'asphalt' ? r.grip : surface === 'gravel' ? (r.grip * 0.52 * r.spec.gravelBonus) : 2.1;
        vLat *= Math.exp(-latGrip * dt);
        vFwd *= Math.exp(-(surface === 'offroad' ? 1.9 : 0.35) * dt);
        vFwd = Math.max(-110, Math.min(maxV, vFwd));

        r.vx = fx * vFwd + rx * vLat; r.vy = fy * vFwd + ry * vLat;
        r.x += r.vx * dt; r.y += r.vy * dt; r.usingNitro = useNitro;

        const maxCor = hit.seg.w + 46;
        if (hit.dist > maxCor) {
          const dx = r.x - hit.seg.x, dy = r.y - hit.seg.y, d = Math.hypot(dx, dy) || 1;
          const nx = dx / d, ny = dy / d;
          r.x = hit.seg.x + nx * maxCor; r.y = hit.seg.y + ny * maxCor;
          const vn = r.vx * nx + r.vy * ny;
          if (vn > 0) {
            r.vx -= nx * vn * 1.28; r.vy -= ny * vn * 1.28; r.vx *= 0.82; r.vy *= 0.82;
            if (vn > 32 && r.wallCd <= 0) {
              r.wallCd = 0.25;
              const wallDmg = Math.max(2.2, (vn - 24) * 0.08);
              damageRacer(r, wallDmg, null);
              if (r.isPlayer && !titleDemo) { sfx.crash(); cam.shake = Math.min(9, cam.shake + 3.5); }
              for (let s = 0; s < 5; s++) {
                particles.push({ x: r.x + nx * 8, y: r.y + ny * 8, vx: -nx * 60 + (Math.random() - 0.5) * 90, vy: -ny * 60 + (Math.random() - 0.5) * 90, r: 2.2, life: 0.22, max: 0.22, kind: 'spark' });
              }
            }
          }
        }

        const slip = speed > 45 ? Math.abs(vLat) / speed : 0;
        if (slip > 0.20 || surface === 'gravel') {
          const rearX = r.x - fx * 15, rearY = r.y - fy * 15;
          activeTrack.sctx.fillStyle = surface === 'asphalt' ? 'rgba(10,12,16,0.34)' : 'rgba(72,48,24,0.25)';
          activeTrack.sctx.beginPath();
          activeTrack.sctx.arc(rearX + rx * 7.5, rearY + ry * 7.5, 2.5, 0, Math.PI * 2);
          activeTrack.sctx.arc(rearX - rx * 7.5, rearY - ry * 7.5, 2.5, 0, Math.PI * 2);
          activeTrack.sctx.fill();
          if (surface === 'gravel' && Math.random() < 0.55) {
            particles.push({ x: rearX + (Math.random() - 0.5) * 10, y: rearY + (Math.random() - 0.5) * 10, vx: -r.vx * 0.14, vy: -r.vy * 0.14, r: 5.5 + Math.random() * 3, life: 0.46, max: 0.46, kind: 'dust' });
          } else if (surface === 'asphalt' && slip > 0.26 && Math.random() < 0.55) {
            particles.push({ x: rearX + (Math.random() - 0.5) * 10, y: rearY + (Math.random() - 0.5) * 10, vx: -r.vx * 0.10 + (Math.random() - 0.5) * 18, vy: -r.vy * 0.10 + (Math.random() - 0.5) * 18, r: 4.5 + Math.random() * 2.5, life: 0.38, max: 0.38, kind: 'drift' });
          }
        }
        if (r.hp < r.maxHp * 0.38 && Math.random() < 0.35) {
          particles.push({ x: r.x + fx * 10, y: r.y + fy * 10, vx: (Math.random()-0.5)*20, vy: -15, r: 5, life: 0.5, max: 0.5, kind: 'smoke' });
        }

        if (wantFire && r.fireCd <= 0) {
          if (r.ammo > 0) {
            if (!titleDemo) r.ammo--;
            r.fireCd = r.fireRate; r.firingVis = 0.075;
            r.gunSide = (r.gunSide || 1) * -1;
            if (!titleDemo && (r.isPlayer || Math.hypot(r.x - cam.x, r.y - cam.y) < 420)) sfx.shot();
            const ba = r.angle + (Math.random() - 0.5) * 0.055;
            const latOff = r.gunSide * (r.spec.width * 0.34);
            const fwdOff = r.spec.length * 0.68;
            const bx = r.x + Math.cos(r.angle) * fwdOff - Math.sin(r.angle) * latOff;
            const by = r.y + Math.sin(r.angle) * fwdOff + Math.cos(r.angle) * latOff;
            bullets.push({
              x: bx, y: by,
              vx: Math.cos(ba) * 820 + r.vx * 0.3, vy: Math.sin(ba) * 820 + r.vy * 0.3,
              dmg: r.gunDmg, owner: r, life: 0.62,
            });
            // Eject tiny hot brass shell casing sideways!
            if (Math.random() < 0.65) {
              const ejSp = 45 + Math.random() * 45;
              debris.push({
                x: r.x + fx * 8 + rx * latOff, y: r.y + fy * 8 + ry * latOff,
                vx: r.vx * 0.35 + rx * r.gunSide * ejSp, vy: r.vy * 0.35 + ry * r.gunSide * ejSp,
                kind: 'shell', ang: r.angle, spin: r.gunSide * 22, life: 0.55,
              });
            }
          } else if (r.isPlayer && !titleDemo && r.dryClickCd <= 0) {
            r.dryClickCd = 0.65;
            sfx.dryClick();
            triggerKillFeed(T('kfAmmoEmpty'));
          }
        }

        const sec = Math.floor(hit.seg.progress * 4);
        if (sec === r.maxSector + 1) r.maxSector = sec;
        else if (r.maxSector === 3 && sec === 0 && hit.seg.progress < 0.12) {
          r.lap++; r.maxSector = 0;
          if (!titleDemo && r.lap > totalLaps && !r.finished) {
            r.finished = true; r.finishTime = raceClock;
            if (r.isPlayer) finishRaceAndSimulateLeague(false, false);
          }
        }
        r.totalProgress = (r.lap - 1) + hit.seg.progress;
        if (r.isPlayer && !titleDemo) {
          sfx.setEngine(Math.min(1.22, speed / r.maxSpeed), r.spec.id, raceState === 'racing' && !r.destroyed, {
            gas, nitro: useNitro, slip, surface, dt,
          });
        }
      }

      for (let i = 0; i < racers.length; i++) {
        for (let j = i + 1; j < racers.length; j++) {
          const a = racers[i], b = racers[j];
          if (a.destroyed && b.destroyed) continue;
          const colR = Math.max(28, (a.spec.length + b.spec.length) * 0.38);
          const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
          if (d < colR) {
            const nx = dx / d, ny = dy / d;
            const ov = (colR - d) * 0.56;
            const massA = a.destroyed ? a.spec.armor * 1.4 : a.spec.armor;
            const massB = b.destroyed ? b.spec.armor * 1.4 : b.spec.armor;
            const totM = massA + massB;
            const shareA = massB / totM, shareB = massA / totM;
            a.x -= nx * ov * shareA * 2; a.y -= ny * ov * shareA * 2;
            b.x += nx * ov * shareB * 2; b.y += ny * ov * shareB * 2;

            const relVn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
            const imp = relVn < 0 ? -relVn * 0.85 : 0;
            if (imp > 0) {
              a.vx -= nx * imp * shareA * 1.85; a.vy -= ny * imp * shareA * 1.85;
              b.vx += nx * imp * shareB * 1.85; b.vy += ny * imp * shareB * 1.85;
            }
            // EVERY car collision deals real chassis damage (and spikes multiply ramming damage!)
            if ((imp > 8 || ov > 2.2) && (a.bumpCd <= 0 || b.bumpCd <= 0)) {
              a.bumpCd = 0.18; b.bumpCd = 0.18;
              const camNear = a.isPlayer || b.isPlayer || Math.hypot((a.x + b.x) * 0.5 - cam.x, (a.y + b.y) * 0.5 - cam.y) < 420;
              if (camNear) sfx.crash();
              if (a.isPlayer || b.isPlayer) cam.shake = Math.min(12, cam.shake + 3 + Math.min(6, imp * 0.04));

              const baseDmg = 3.2 + imp * 0.14;
              if (!a.destroyed && !b.destroyed) {
                const spikeMultA = 1 + a.bumperLvl * 0.90;
                const spikeMultB = 1 + b.bumperLvl * 0.90;
                const shieldA = Math.max(0.45, 1 - a.bumperLvl * 0.16);
                const shieldB = Math.max(0.45, 1 - b.bumperLvl * 0.16);
                const dmgToB = Math.max(2.0, baseDmg * spikeMultA * shieldB);
                const dmgToA = Math.max(2.0, baseDmg * spikeMultB * shieldA);
                damageRacer(b, dmgToB, a);
                damageRacer(a, dmgToA, b);
                if (a.isPlayer && a.bumperLvl > 0 && imp > 52 && killFeedTimer < 0.7) {
                  triggerKillFeed(T('kfSpikeRam', { name: b.name, dmg: Math.round(dmgToB) }));
                } else if (b.isPlayer && b.bumperLvl > 0 && imp > 52 && killFeedTimer < 0.7) {
                  triggerKillFeed(T('kfSpikeRam', { name: a.name, dmg: Math.round(dmgToA) }));
                }
              } else if (!a.destroyed) {
                damageRacer(a, Math.max(2.5, baseDmg * 0.85), null);
              } else if (!b.destroyed) {
                damageRacer(b, Math.max(2.5, baseDmg * 0.85), null);
              }
              const sparkCount = Math.min(12, 4 + Math.floor(imp / 28));
              for (let s = 0; s < sparkCount; s++) {
                particles.push({
                  x: (a.x + b.x) * 0.5, y: (a.y + b.y) * 0.5,
                  vx: (Math.random() - 0.5) * 190, vy: (Math.random() - 0.5) * 190,
                  r: 2.2 + Math.random() * 1.4, life: 0.25, max: 0.25, kind: 'fire',
                });
              }
            }
          }
        }
      }

      function triggerDestructible(d, hitVx, hitVy, attacker) {
        if (!d.alive) return;
        d.alive = false;
        d.respawn = 18;
        if (d.kind === 'barrel') {
          spawnExplosion(d.x, d.y, 34);
          // Splash damage to ANY car caught near the exploding fuel barrel!
          for (const r of racers) {
            if (r.destroyed) continue;
            const distB = Math.hypot(r.x - d.x, r.y - d.y);
            if (distB < 82) {
              const dmg = (1 - distB / 82) * 58;
              damageRacer(r, dmg, attacker);
              const ang = Math.atan2(r.y - d.y, r.x - d.x);
              r.vx += Math.cos(ang) * 140;
              r.vy += Math.sin(ang) * 140;
            }
          }
          if (attacker && attacker.isPlayer) triggerKillFeed(T('kfBarrelBoom'));
        } else if (d.kind === 'crate') {
          sfx.crash();
          // Burst into rolling Spanish oranges & wood splinters!
          for (let k = 0; k < 10; k++) {
            const a = Math.random() * Math.PI * 2, sp = 55 + Math.random() * 140;
            debris.push({
              x: d.x, y: d.y,
              vx: hitVx * 0.35 + Math.cos(a) * sp,
              vy: hitVy * 0.35 + Math.sin(a) * sp,
              kind: k < 7 ? 'orange' : 'wood',
              ang: Math.random() * 6, spin: (Math.random() - 0.5) * 12,
              life: 4.5,
            });
          }
        } else {
          sfx.crash();
          debris.push({
            x: d.x, y: d.y,
            vx: hitVx * 0.75 + (Math.random() - 0.5) * 80,
            vy: hitVy * 0.75 + (Math.random() - 0.5) * 80,
            kind: 'cone', ang: Math.random() * 6, spin: 14, life: 4.0,
          });
        }
      }

      for (let i = bullets.length - 1; i >= 0; i--) {
        const b = bullets[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
        if (b.life <= 0) { bullets.splice(i, 1); continue; }
        let consumed = false;
        for (const r of racers) {
          if (r.id === b.owner.id || r.destroyed) continue;
          if (Math.hypot(b.x - r.x, b.y - r.y) < 18) {
            damageRacer(r, b.dmg, b.owner);
            for (let k = 0; k < 4; k++) particles.push({ x: b.x, y: b.y, vx: (Math.random()-0.5)*120, vy: (Math.random()-0.5)*120, r: 2.5, life: 0.2, max: 0.2, kind: 'fire' });
            bullets.splice(i, 1); consumed = true; break;
          }
        }
        if (consumed) continue;
        // Bullets can detonate roadside fuel barrels or smash crates!
        for (const d of destructibles) {
          if (!d.alive) continue;
          if (Math.hypot(b.x - d.x, b.y - d.y) < 15) {
            triggerDestructible(d, b.vx * 0.25, b.vy * 0.25, b.owner);
            bullets.splice(i, 1); consumed = true; break;
          }
        }
        if (consumed) continue;
        // Helper: classic Death Rally 1996 retro crimson pixel-splatter on track surface
        function splatSpectator(sp, vx, vy, byPlayer, wasBullet) {
          sp.dead = true;
          const sc = activeTrack.sctx;
          const ang = Math.atan2(vy || 1, vx || 1);
          const spd = Math.min(260, Math.hypot(vx, vy));
          // Dark crimson core + scarlet splatter + directional tire smear
          sc.save();
          sc.translate(sp.x, sp.y);
          sc.rotate(ang);
          sc.fillStyle = 'rgba(127,29,29,0.88)';
          sc.beginPath(); sc.ellipse(2, 0, 7 + spd * 0.025, 5.2, 0, 0, Math.PI * 2); sc.fill();
          sc.fillStyle = 'rgba(185,28,28,0.85)';
          sc.beginPath(); sc.ellipse(4, 0.5, 4.5 + spd * 0.018, 3.3, 0, 0, Math.PI * 2); sc.fill();
          // Tire smear streak in car travel direction
          if (!wasBullet && spd > 50) {
            sc.fillStyle = 'rgba(153,27,27,0.52)';
            sc.fillRect(4, -2.5, 14 + spd * 0.06, 5);
          }
          // Scattered retro droplets
          for (let d = 0; d < 9; d++) {
            const da = (Math.random() - 0.5) * 2.2;
            const dr = 5 + Math.random() * (11 + spd * 0.04);
            sc.fillStyle = d % 2 === 0 ? 'rgba(185,28,28,0.85)' : 'rgba(127,29,29,0.8)';
            sc.beginPath();
            sc.arc(Math.cos(da) * dr, Math.sin(da) * dr, 1.1 + Math.random() * 2.2, 0, Math.PI * 2);
            sc.fill();
          }
          sc.restore();

          // Airborne crimson splash particles + flying hat
          for (let k = 0; k < 10; k++) {
            const pa = ang + (Math.random() - 0.5) * 1.9;
            const ps = 35 + Math.random() * 115;
            particles.push({
              x: sp.x, y: sp.y,
              vx: Math.cos(pa) * ps, vy: Math.sin(pa) * ps,
              r: 1.8 + Math.random() * 2.4, life: 0.34 + Math.random() * 0.16, max: 0.5,
              kind: 'blood',
            });
          }
          debris.push({
            x: sp.x, y: sp.y,
            vx: vx * 0.35 + (Math.random() - 0.5) * 95,
            vy: vy * 0.35 + (Math.random() - 0.5) * 95,
            kind: 'hat', color: sp.hat, ang: 0, spin: 14, life: 4.0,
          });
          const camDist = Math.hypot(sp.x - cam.x, sp.y - cam.y);
          if (byPlayer || camDist < 500) {
            sfx.splat();
            sfx.scream(byPlayer ? 1.0 : Math.max(0.25, 1 - camDist / 500));
          }
        }

        // Bullets hitting or whizzing near spectators
        for (const sp of spectators) {
          if (sp.dead) continue;
          const distB = Math.hypot(b.x - sp.x, b.y - sp.y);
          if (save.classicBlood && distB < 11) {
            splatSpectator(sp, b.vx * 0.25, b.vy * 0.25, b.owner && b.owner.isPlayer, true);
            bullets.splice(i, 1); consumed = true; break;
          } else if (sp.fleeTimer <= 0 && distB < 28) {
            sp.fleeTimer = 2.0;
            sp.vx = sp.outNx * 95 + (Math.random() - 0.5) * 35;
            sp.vy = sp.outNy * 95 + (Math.random() - 0.5) * 35;
            const duckList = window.I18N ? window.I18N.crowdList('crowdDuck') : ['DUCK!'];
            sp.shout = duckList[Math.floor(Math.random() * duckList.length)];
            sp.shoutTimer = 1.4;
          }
        }
      }

      // Cars smashing roadside destructible props
      for (const d of destructibles) {
        if (!d.alive) {
          d.respawn -= dt;
          if (d.respawn <= 0) d.alive = true;
          continue;
        }
        for (const r of racers) {
          if (r.destroyed) continue;
          if (Math.hypot(r.x - d.x, r.y - d.y) < 22) {
            triggerDestructible(d, r.vx, r.vy, r);
            break;
          }
        }
      }

      // Update animated trackside spectators (cheer & dive away safely)
      const panicShouts = window.I18N ? window.I18N.crowdList('crowdPanic') : ['WATCH OUT!'];
      for (const sp of spectators) {
        if (sp.dead) continue;
        if (sp.shoutTimer > 0) sp.shoutTimer -= dt;
        if (sp.fleeTimer > 0) {
          sp.fleeTimer -= dt;
          sp.x += sp.vx * dt; sp.y += sp.vy * dt;
          sp.vx *= Math.exp(-3.2 * dt); sp.vy *= Math.exp(-3.2 * dt);
        } else {
          // Slowly drift back to original cheering spot
          sp.x += (sp.homeX - sp.x) * Math.min(1, dt * 1.4);
          sp.y += (sp.homeY - sp.y) * Math.min(1, dt * 1.4);
        }
        for (const r of racers) {
          if (r.destroyed) continue;
          const distS = Math.hypot(r.x - sp.x, r.y - sp.y);
          if (save.classicBlood && distS < 18 && Math.hypot(r.vx, r.vy) > 30) {
            // Direct car impact in Modo Gore — visual only, 0 points/money!
            sp.dead = true;
            const sc = activeTrack.sctx;
            const ang = Math.atan2(r.vy || 1, r.vx || 1);
            const spd = Math.min(260, Math.hypot(r.vx, r.vy));
            sc.save();
            sc.translate(sp.x, sp.y);
            sc.rotate(ang);
            sc.fillStyle = 'rgba(127,29,29,0.9)';
            sc.beginPath(); sc.ellipse(2, 0, 7.5 + spd * 0.028, 5.5, 0, 0, Math.PI * 2); sc.fill();
            sc.fillStyle = 'rgba(185,28,28,0.88)';
            sc.beginPath(); sc.ellipse(4, 0.5, 4.8 + spd * 0.02, 3.5, 0, 0, Math.PI * 2); sc.fill();
            sc.fillStyle = 'rgba(153,27,27,0.55)';
            sc.fillRect(4, -3, 16 + spd * 0.07, 6);
            for (let d = 0; d < 9; d++) {
              const da = (Math.random() - 0.5) * 2.2;
              const dr = 5 + Math.random() * (12 + spd * 0.04);
              sc.fillStyle = d % 2 === 0 ? 'rgba(185,28,28,0.88)' : 'rgba(127,29,29,0.82)';
              sc.beginPath();
              sc.arc(Math.cos(da) * dr, Math.sin(da) * dr, 1.2 + Math.random() * 2.3, 0, Math.PI * 2);
              sc.fill();
            }
            sc.restore();
            for (let k = 0; k < 11; k++) {
              const pa = ang + (Math.random() - 0.5) * 1.9;
              const ps = 40 + Math.random() * 125;
              particles.push({
                x: sp.x, y: sp.y,
                vx: Math.cos(pa) * ps, vy: Math.sin(pa) * ps,
                r: 1.8 + Math.random() * 2.5, life: 0.35 + Math.random() * 0.16, max: 0.52,
                kind: 'blood',
              });
            }
            debris.push({
              x: sp.x, y: sp.y,
              vx: r.vx * 0.45 + (Math.random() - 0.5) * 95,
              vy: r.vy * 0.45 + (Math.random() - 0.5) * 95,
              kind: 'hat', color: sp.hat, ang: 0, spin: 14, life: 4.0,
            });
            const camDist = Math.hypot(sp.x - cam.x, sp.y - cam.y);
            if (r.isPlayer || camDist < 500) {
              sfx.splat();
              sfx.scream(r.isPlayer ? 1.0 : Math.max(0.25, 1 - camDist / 500));
            }
            break;
          } else if (distS < 40 && sp.fleeTimer <= 0.1) {
            // Dive out of the way and drop hat into the air!
            const awayX = sp.x - r.x, awayY = sp.y - r.y, al = Math.hypot(awayX, awayY) || 1;
            sp.fleeTimer = 2.2;
            sp.vx = (awayX / al) * 105 + sp.outNx * 32;
            sp.vy = (awayY / al) * 105 + sp.outNy * 32;
            sp.shout = panicShouts[Math.floor(Math.random() * 3)];
            sp.shoutTimer = 1.5;
            debris.push({
              x: sp.x, y: sp.y,
              vx: r.vx * 0.45 + (Math.random() - 0.5) * 90,
              vy: r.vy * 0.45 + (Math.random() - 0.5) * 90,
              kind: 'hat', color: sp.hat, ang: 0, spin: 12, life: 3.5,
            });
          } else if (distS < 110 && sp.shoutTimer <= 0 && Math.random() < 0.008) {
            sp.shout = panicShouts[3 + Math.floor(Math.random() * 2)];
            sp.shoutTimer = 1.1;
          }
        }
      }

      // Update flying roadside debris (oranges, wood splinters, hats, cones)
      for (let i = debris.length - 1; i >= 0; i--) {
        const db = debris[i];
        db.x += db.vx * dt; db.y += db.vy * dt;
        db.vx *= Math.exp(-2.8 * dt); db.vy *= Math.exp(-2.8 * dt);
        db.ang += db.spin * dt; db.spin *= Math.exp(-2.0 * dt);
        db.life -= dt;
        if (db.life <= 0) debris.splice(i, 1);
      }

      for (let i = mines.length - 1; i >= 0; i--) {
        const m = mines[i]; if (m.armTimer > 0) m.armTimer -= dt;
        for (const r of racers) {
          if (r.destroyed || (m.armTimer > 0 && r.id === m.ownerId)) continue;
          if (Math.hypot(m.x - r.x, m.y - r.y) < 22) {
            damageRacer(r, 72, racers.find(o => o.id === m.ownerId));
            spawnExplosion(m.x, m.y, 24); mines.splice(i, 1); break;
          }
        }
      }

      for (const p of pickups) {
        if (!p.active) { p.respawn -= dt; if (p.respawn <= 0) p.active = true; continue; }
        for (const r of racers) {
          if (r.destroyed) continue;
          if (Math.hypot(p.x - r.x, p.y - r.y) < 26) {
            p.active = false; p.respawn = 12;
            if (titleDemo) break;
            if (p.type === 'cash' && r.isPlayer) {
              const cashVal = TIER_DEFS[save.selectedTier].cashPickup || 150;
              runCash += cashVal; sfx.pickup();
              triggerKillFeed(`💰 +${cashVal.toLocaleString()} ${T('currency')}`);
              spawnFloatText(r.x, r.y, `+${cashVal} ${T('currency')}`, '#fde047');
            }
            else if (p.type === 'ammo') {
              r.ammo = Math.min(r.maxAmmo, r.ammo + 30);
              if (r.isPlayer) {
                sfx.pickup();
                triggerKillFeed(`🔫 +30 (${r.ammo}/${r.maxAmmo})`);
                spawnFloatText(r.x, r.y, '+30 AMMO', '#facc15');
              }
            }
            else if (p.type === 'repair') {
              r.hp = Math.min(r.maxHp, r.hp + r.maxHp * 0.35);
              if (r.isPlayer) {
                sfx.pickup();
                triggerKillFeed('🔧 +35% HP');
                spawnFloatText(r.x, r.y, '+35% HP', '#34d399');
              }
            }
            else if (p.type === 'nitro') {
              r.nitro = 100;
              if (r.isPlayer) {
                sfx.pickup();
                triggerKillFeed('⚡ NITRO 100%');
                spawnFloatText(r.x, r.y, '⚡ NITRO!', '#38bdf8');
              }
            }
            break;
          }
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt;
        p.r += (p.kind === 'spark' ? -2 : p.kind === 'drift' ? 18 : 15) * dt;
        if (p.kind === 'spark') { p.vx *= Math.exp(-3.5 * dt); p.vy *= Math.exp(-3.5 * dt); }
        if (p.life <= 0 || p.r <= 0.2) particles.splice(i, 1);
      }
      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.life -= dt;
        sw.r = sw.maxR * (1 - Math.pow(Math.max(0, sw.life / sw.max), 2));
        if (sw.life <= 0) shockwaves.splice(i, 1);
      }
      for (let i = floatTexts.length - 1; i >= 0; i--) {
        const ft = floatTexts[i];
        ft.life -= dt;
        ft.y -= 34 * dt;
        if (ft.life <= 0) floatTexts.splice(i, 1);
      }
      if (killFeedTimer > 0) { killFeedTimer -= dt; if (killFeedTimer <= 0) document.getElementById('kill-feed').style.opacity = '0'; }
    }

    // =========================================================================
    // 9. BACKGROUND TIER SIMULATION + ANIMATED CHAMPIONSHIP SUMMARY TABLE!
    // =========================================================================
    let lastRaceRewardCash = 0;
    let lastRaceDoubled = false;

    function finishRaceAndSimulateLeague(playerDestroyed = false, koVictory = false) {
      if (raceState === 'finished') return;
      raceState = 'finished';
      sfx.setEngine(0, 60, false);
      if (window.Platform) {
        window.Platform.gameplayStop();
        window.Platform.recordRaceFinished();
      }

      // Persist player's ending chassis damage into Garage (0% if destroyed!)
      const playerRacer = racers.find(r => r.isPlayer);
      const endHpRatio = (playerDestroyed || !playerRacer || playerRacer.destroyed)
        ? 0
        : Math.max(0.05, Math.min(1, playerRacer.hp / playerRacer.maxHp));
      save.carHpRatio[save.currentCar] = endHpRatio;
      const endHpPct = Math.round(endHpRatio * 100);

      // Snapshot previous rankings & points BEFORE applying this round's gains
      const prevOrder = getSortedStandings();
      const prevRankMap = new Map(prevOrder.map((d, idx) => [d.id, idx + 1]));
      const prevPtsMap = new Map(save.drivers.map(d => [d.id, d.points]));
      const roundGains = new Map(); // driverId -> { pts, tier, pos }

      // 1. Score the player's actual race! Destroyed racers rank below survivors & score 0 pts!
      const playerTier = save.selectedTier;
      const pTierDef = TIER_DEFS[playerTier];
      const sortedPlayerRace = [...racers].sort((a, b) => {
        if (koVictory) {
          if (a.isPlayer) return -1;
          if (b.isPlayer) return 1;
        }
        if (a.destroyed !== b.destroyed) return a.destroyed ? 1 : -1;
        if (a.finished && b.finished) return a.finishTime - b.finishTime;
        if (a.finished) return -1;
        if (b.finished) return 1;
        return b.totalProgress - a.totalProgress;
      });

      const usedIds = new Set(racers.map(r => r.driverId));
      const roundCards = [];

      const playerRaceRows = sortedPlayerRace.map((r, idx) => {
        const pts = r.destroyed ? 0 : (pTierDef.points[idx] || 0);
        r.driverRef.points += pts;
        if (idx === 0 && !r.destroyed) r.driverRef.wins++;
        roundGains.set(r.driverId, { pts, tier: playerTier, pos: idx + 1 });
        return { driver: r.driverRef, pts, pos: idx + 1, ko: r.destroyed };
      });
      roundCards.push({ tier: playerTier, isPlayerRace: true, rows: playerRaceRows });

      // 2. Statistically simulate the OTHER 2 tiers in background (car speed + skill + luck!)
      for (const tNum of [1, 2, 3]) {
        if (tNum === playerTier) continue;
        const tDef = TIER_DEFS[tNum];
        const bgDrivers = pickDriversForTier(tNum, 4, usedIds);
        bgDrivers.forEach(d => usedIds.add(d.id));

        const scored = bgDrivers.map(d => {
          const sp = getCarSpec(d.carId);
          const luck = (Math.random() + Math.random() - 1) * 85;
          const perf = sp.speed * 0.72 + d.skill * 110 + luck;
          return { driver: d, perf };
        }).sort((a, b) => b.perf - a.perf);

        const bgRows = scored.map((entry, idx) => {
          const pts = tDef.points[idx] || 0;
          entry.driver.points += pts;
          if (idx === 0) entry.driver.wins++;
          roundGains.set(entry.driver.id, { pts, tier: tNum, pos: idx + 1 });
          return { driver: entry.driver, pts, pos: idx + 1, ko: false };
        });
        roundCards.push({ tier: tNum, isPlayerRace: false, rows: bgRows });
      }
      roundCards.sort((a, b) => a.tier - b.tier);

      // 3. Award Player Cash Prize scaled by Tier + KO TOTAL Bonus strictly capped at 50% of track prize!
      const playerPos = sortedPlayerRace.findIndex(r => r.isPlayer) + 1;
      const playerPtsWon = playerDestroyed ? 0 : (pTierDef.points[playerPos - 1] || 0);
      const basePrize = activeTrack.def.basePrize;
      const prize = playerDestroyed
        ? 0
        : playerPos === 1 ? basePrize : playerPos === 2 ? Math.round(basePrize * 0.55) : playerPos === 3 ? Math.round(basePrize * 0.30) : Math.round(basePrize * 0.10);
      const koBonus = koVictory ? Math.round(basePrize * 0.50) : 0;
      const totalMoney = prize + koBonus + runCash;
      save.cash += totalMoney;
      lastRaceRewardCash = totalMoney;
      lastRaceDoubled = false;
      const completedRound = save.round;
      save.round++;

      // Check if player just reached #1 overall in the 16-driver championship!
      const newStandings = getSortedStandings();
      const playerIsChampion = !!(newStandings[0] && newStandings[0].isPlayer);
      if (playerIsChampion) save.champion = true;
      if (window.Platform && (playerIsChampion || playerPos === 1 || koVictory)) {
        window.Platform.happytime();
      }
      persistSave();

      // 4. Populate Post-Race Modal (Ranking General front-and-center!)
      const cur = T('currency');
      const pTierLabel = window.I18N ? window.I18N.tierName(playerTier) : pTierDef.name;
      document.getElementById('res-title').textContent = playerIsChampion
        ? `👑 ${T('vicTitle')}`
        : playerDestroyed
        ? T('resKoTitle')
        : koVictory
        ? T('resExtermTitle', { pts: playerPtsWon })
        : playerPos === 1
        ? T('resWinTitle', { pts: playerPtsWon })
        : T('resPosTitle', { pos: playerPos, pts: playerPtsWon });
      document.getElementById('res-subtitle').textContent =
        `${pTierLabel} · ${activeTrack.def.name} · ${getCarSpec(save.currentCar).name}`;
      document.getElementById('res-total-money').textContent = `+${totalMoney.toLocaleString()} ${cur}`;
      const koPart = koBonus > 0 ? T('resBreakKo', { amt: koBonus.toLocaleString() }) : '';
      document.getElementById('res-money-break').textContent =
        `${T('resBreak', { prize: prize.toLocaleString(), run: runCash.toLocaleString(), ko: koPart })} · HP ${endHpPct}%`;
      const rankTabBtn = document.getElementById('res-tab-btn-ranking');
      rankTabBtn.innerHTML = T('resTabRanking', { round: `<span id="res-round-num">${completedRound}</span>` });

      const koBanner = document.getElementById('res-ko-banner');
      if (koBonus > 0) {
        koBanner.classList.remove('hidden');
        document.getElementById('res-ko-bonus-amt').textContent = `+${koBonus.toLocaleString()} ${cur}`;
      } else {
        koBanner.classList.add('hidden');
      }

      // Rewarded Ad 2x Payout Bar
      const doubleBar = document.getElementById('res-double-bar');
      const doubleBtn = document.getElementById('btn-res-double-ad');
      const doubleMsg = document.getElementById('res-double-msg');
      if (totalMoney > 0) {
        doubleBar.classList.remove('hidden');
        doubleMsg.textContent = `💰 +${totalMoney.toLocaleString()} ${cur}`;
        doubleBtn.disabled = false;
        doubleBtn.classList.remove('opacity-50');
        doubleBtn.textContent = T('resDoubleBtn', { amt: totalMoney.toLocaleString() });
      } else {
        doubleBar.classList.add('hidden');
      }

      const rematchBtn = document.getElementById('btn-res-rematch');
      if (playerIsChampion) {
        rematchBtn.textContent = T('ctaChampion');
      } else if (endHpRatio <= 0.01) {
        rematchBtn.textContent = T('ctaRepairFirst');
      } else if (endHpPct < 99) {
        rematchBtn.textContent = `${T('resBtnNext')} (${endHpPct}% HP)`;
      } else {
        rematchBtn.textContent = T('resBtnNext');
      }

      // Render the 3 tier cards (Player race + 2 background simulated races)
      const cardsWrap = document.getElementById('res-round-races');
      cardsWrap.innerHTML = roundCards.map(rc => {
        const tLabel = window.I18N ? window.I18N.tierName(rc.tier) : TIER_DEFS[rc.tier].name;
        return `
          <div class="metal-card rounded-xl p-2.5 space-y-1.5 ${rc.isPlayerRace ? '!border-amber-400' : ''}">
            <div class="flex items-center justify-between gap-1">
              <span class="font-bold text-[11px]">${tLabel}</span>
              <span class="text-[10px] font-mono px-1.5 py-0.5 rounded ${rc.isPlayerRace ? 'bg-amber-400 text-black font-bold' : 'bg-black/40 text-slate-300'}">
                ${rc.isPlayerRace ? T('resYourRace') : T('resSimulated')}
              </span>
            </div>
            <div class="space-y-1">
              ${rc.rows.map(row => `
                <div class="flex items-center justify-between gap-1.5 text-[11px] ${row.driver.isPlayer ? 'font-bold text-amber-300' : ''} ${row.ko ? 'opacity-60' : ''}">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-mono w-3 opacity-70">${row.ko ? '💀' : row.pos + '.'}</span>
                    <span class="portrait-avatar w-5 h-5 rounded-md border border-white/20" style="${portraitStyle(row.driver.portrait)}"></span>
                    <span class="truncate">${row.driver.isPlayer ? T('playerHudName') : row.driver.name}</span>
                  </div>
                  <span class="font-mono font-bold shrink-0 ${row.ko ? 'text-red-400' : row.pts > 0 ? 'text-emerald-400' : 'opacity-40'}">
                    ${row.ko ? 'KO (0)' : row.pts > 0 ? '+' + row.pts : '0'}
                  </span>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }).join('');

      // Render Full 16-Driver Championship Table with Portraits, Rank Delta & Explicit Before + Gain = Total!
      const tbl = document.getElementById('res-championship-table');
      tbl.innerHTML = newStandings.map((d, idx) => {
        const rank = idx + 1;
        const oldRank = prevRankMap.get(d.id) || rank;
        const deltaRank = oldRank - rank;
        const gain = roundGains.get(d.id);
        const oldPts = prevPtsMap.get(d.id) || 0;
        const carSp = getCarSpec(d.carId);
        const td = TIER_DEFS[d.tier];
        const tShort = window.I18N ? window.I18N.tierShort(d.tier) : td.short;
        const gainShort = gain && window.I18N ? window.I18N.tierShort(gain.tier) : (gain ? TIER_DEFS[gain.tier].short : '');
        const scored = gain && gain.pts > 0;

        const rankMove = deltaRank > 0 ? `<span class="text-emerald-400 font-mono text-[10px] font-bold">▲${deltaRank}</span>`
          : deltaRank < 0 ? `<span class="text-red-400 font-mono text-[10px]">▼${Math.abs(deltaRank)}</span>`
          : `<span class="opacity-30 font-mono text-[10px]">•</span>`;

        const gainBadge = scored
          ? `<span class="pts-pop font-mono font-black text-[11px] px-1.5 py-0.5 rounded-md bg-emerald-500/25 text-emerald-400 border border-emerald-500/50">+${gain.pts}</span>`
          : `<span class="font-mono text-[10px] opacity-30 w-8 text-center">+0</span>`;

        return `
          <div ${d.isPlayer ? 'id="res-player-row"' : ''} class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border ${d.isPlayer ? 'border-[var(--primary)] bg-[var(--primary)]/18 ring-1 ring-[var(--primary)]/40' : scored ? 'border-emerald-500/35 bg-emerald-500/5' : d.id === 'adversario' ? 'border-red-500/40 bg-red-500/5' : 'border-[var(--border)]/60 bg-[var(--secondary)]/20'}">
            <div class="flex items-center gap-2 min-w-0">
              <div class="w-9 flex items-center gap-1 shrink-0">
                <span class="font-mono font-bold text-xs w-5">${rank}.</span>
                ${rankMove}
              </div>
              <div class="portrait-avatar w-8 h-8 rounded-lg border ${d.isPlayer ? 'border-[var(--primary)]' : 'border-white/20'}" style="${portraitStyle(d.portrait)}"></div>
              <div class="min-w-0">
                <div class="font-bold truncate flex items-center gap-1.5">
                  <span>${d.isPlayer ? T('playerName') : d.name}</span>
                  <span class="text-[9px] font-mono px-1 py-0.5 rounded ${td.badgeColor}">${tShort}</span>
                </div>
                <div class="text-[10px] text-[var(--muted-foreground)] truncate">${carSp.name}${gain ? ` · #${gain.pos} ${gainShort}` : ''}</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 font-mono">
              <span class="text-[10px] opacity-50 hidden sm:inline">${oldPts}</span>
              ${gainBadge}
              <div class="text-right w-14">
                <span class="anim-pts text-sm font-black tabular-nums ${scored ? 'text-emerald-300' : ''}" data-from="${oldPts}" data-to="${d.points}">${oldPts}</span>
                <span class="text-[10px] opacity-60">pts</span>
              </div>
            </div>
          </div>
        `;
      }).join('');

      // Ensure Ranking General tab is active by default so user immediately sees all +pts!
      switchResultsTab('ranking');
      document.getElementById('results-modal').classList.remove('hidden');
      const scrollBox = document.getElementById('res-scroll-body');
      if (scrollBox) scrollBox.scrollTop = 0;

      // Play smooth Death Rally point-summing animation!
      playResultsPointsAnim();

      // If player reached #1 overall, end the championship with the Victory modal right after the points animate!
      if (playerIsChampion) {
        setTimeout(() => {
          if (!document.getElementById('results-modal').classList.contains('hidden')) {
            openVictoryModal();
          }
        }, 1750);
      }
    }

    function openVictoryModal() {
      music.setTrack('intro');
      const pl = save.drivers.find(d => d.isPlayer);
      const curCar = getCarSpec(save.currentCar);
      document.getElementById('vic-car-img').src = getCarPhoto(save.currentCar, false);
      if (pl) {
        document.getElementById('vic-avatar').setAttribute('style', portraitStyle(pl.portrait));
        document.getElementById('vic-pts').textContent = pl.points;
        document.getElementById('vic-wins').textContent = pl.wins;
      }
      document.getElementById('vic-rounds').textContent = Math.max(1, save.round - 1);
      document.getElementById('vic-subtitle').textContent =
        `Con tu ${curCar.name} has derrotado a EL ADVERSARIO y conquistado el #1 absoluto.`;
      document.getElementById('victory-modal').classList.remove('hidden');
    }

    function switchResultsTab(tabName) {
      document.querySelectorAll('[data-restab]').forEach(b => b.classList.toggle('active', b.dataset.restab === tabName));
      document.getElementById('res-view-ranking').classList.toggle('hidden', tabName !== 'ranking');
      document.getElementById('res-view-races').classList.toggle('hidden', tabName !== 'races');
    }

    function playResultsPointsAnim() {
      const tbl = document.getElementById('res-championship-table');
      if (!tbl) return;
      const elems = tbl.querySelectorAll('.anim-pts');
      elems.forEach(el => { el.textContent = el.dataset.from; });
      const startAnim = performance.now() + 420;
      const animDur = 1050;
      function tickPts(now) {
        const t = Math.max(0, Math.min(1, (now - startAnim) / animDur));
        const eased = 1 - Math.pow(1 - t, 3);
        elems.forEach(el => {
          const f = Number(el.dataset.from), to = Number(el.dataset.to);
          el.textContent = Math.round(f + (to - f) * eased);
        });
        if (t < 1) requestAnimationFrame(tickPts);
      }
      requestAnimationFrame(tickPts);
    }

    function drawRace(dt) {
      const player = racers.find(r => r.isPlayer) || racers[0];
      const w = window.innerWidth, h = window.innerHeight;
      cam.x += (player.x + player.vx * 0.30 - cam.x) * Math.min(1, dt * 6.5);
      cam.y += (player.y + player.vy * 0.30 - cam.y) * Math.min(1, dt * 6.5);
      const isMobileView = Math.min(w, h) < 540;
      const baseZoom = activeTrack.def.tier === 3 ? (isMobileView ? 0.68 : 0.96) : (isMobileView ? 0.78 : 1.08);
      const nitroZoomDelta = (!titleDemo && player.usingNitro) ? -0.085 : 0;
      const targetZoom = baseZoom + nitroZoomDelta;
      cam.zoom += (targetZoom - cam.zoom) * Math.min(1, dt * 4.5);
      cam.shake *= Math.pow(0.004, dt);

      ctx.fillStyle = activeTrack.def.bgColor; ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.translate(w * 0.5 + (Math.random() - 0.5) * cam.shake, h * 0.5 + (Math.random() - 0.5) * cam.shake);
      ctx.scale(cam.zoom, cam.zoom); ctx.translate(-cam.x, -cam.y);

      ctx.drawImage(activeTrack.bg, 0, 0);
      ctx.drawImage(activeTrack.skid, 0, 0);

      const pulse = 1 + Math.sin(performance.now() * 0.008) * 0.14;
      for (const p of pickups) {
        if (!p.active) continue;
        const pCol = p.type === 'cash' ? '#f59e0b' : p.type === 'ammo' ? '#eab308' : p.type === 'repair' ? '#10b981' : '#0ea5e9';
        ctx.save(); ctx.translate(p.x, p.y);
        // Glowing halo ring for instant readability at high speed
        const halo = ctx.createRadialGradient(0, 0, 6, 0, 0, 22 * pulse);
        halo.addColorStop(0, p.type === 'repair' ? 'rgba(16,185,129,0.45)' : p.type === 'nitro' ? 'rgba(14,165,233,0.48)' : 'rgba(250,204,21,0.45)');
        halo.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(0, 0, 22 * pulse, 0, Math.PI * 2); ctx.fill();
        ctx.scale(pulse, pulse);
        ctx.fillStyle = pCol;
        ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = p.type === 'ammo' ? '#fef08a' : '#ffffff'; ctx.lineWidth = 2.2; ctx.stroke();
        ctx.font = '12px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(p.type === 'cash' ? '💰' : p.type === 'ammo' ? '🔫' : p.type === 'repair' ? '🔧' : '⚡', 0, 1);
        ctx.restore();
      }
      for (const m of mines) {
        ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.arc(m.x + 2, m.y + 2, 8.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#111827'; ctx.beginPath(); ctx.arc(m.x, m.y, 7.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2; ctx.stroke();
        const blink = (Math.floor(performance.now() / 150) % 2 === 0);
        ctx.fillStyle = blink ? '#ef4444' : '#f59e0b';
        ctx.beginPath(); ctx.arc(m.x, m.y, 3.2, 0, Math.PI * 2); ctx.fill();
      }

      // Roadside destructible props (painted explosive barrels, crates of Spanish oranges, rally cones)
      const barrelImg = getSpriteImg('barrel');
      for (const d of destructibles) {
        if (!d.alive) continue;
        ctx.save();
        ctx.translate(d.x, d.y);
        ctx.fillStyle = 'rgba(0,0,0,0.38)';
        ctx.beginPath(); ctx.arc(2.5, 3.5, 10.5, 0, Math.PI * 2); ctx.fill();
        if (d.kind === 'barrel') {
          if (barrelImg) {
            ctx.drawImage(barrelImg, -11, -13, 22, 22);
          } else {
            ctx.fillStyle = '#dc2626';
            ctx.beginPath(); ctx.arc(0, -2, 8.5, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#facc15'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#fef08a';
            ctx.beginPath(); ctx.arc(0, -2, 2.5, 0, Math.PI * 2); ctx.fill();
          }
        } else if (d.kind === 'crate') {
          ctx.fillStyle = '#92400e';
          ctx.fillRect(-8, -9, 16, 15);
          ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.5; ctx.strokeRect(-8, -9, 16, 15);
          // Bright oranges peeking out of wooden crate!
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.arc(-3, -4, 3, 0, Math.PI * 2); ctx.arc(3, -3, 3, 0, Math.PI * 2); ctx.arc(0, 1, 3, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = '#f97316';
          ctx.beginPath(); ctx.arc(0, -1, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath(); ctx.arc(0, -2, 2.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // Flying & rolling debris (oranges, wood splinters, hats, cones, brass shell casings)
      for (const db of debris) {
        ctx.save();
        ctx.translate(db.x, db.y); ctx.rotate(db.ang);
        ctx.globalAlpha = Math.min(1, db.life);
        if (db.kind === 'shell') {
          ctx.fillStyle = '#fde047'; ctx.fillRect(-2.4, -0.9, 4.8, 1.8);
        } else if (db.kind === 'orange') {
          ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.arc(0, 0, 3.3, 0, Math.PI * 2); ctx.fill();
        } else if (db.kind === 'wood') {
          ctx.fillStyle = '#b45309'; ctx.fillRect(-5, -1.8, 10, 3.6);
        } else if (db.kind === 'hat') {
          ctx.fillStyle = db.color || '#facc15'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#111827'; ctx.fillRect(2, -2, 4, 4);
        } else {
          ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(4, 4); ctx.lineTo(-4, 4); ctx.closePath(); ctx.fill();
        }
        ctx.restore();
      }

      // Animated Iberian spectators waving arms & checkered flags along the roadside!
      const tAnim = performance.now() * 0.011;
      for (const sp of spectators) {
        if (sp.dead) continue;
        const wave = Math.sin(tAnim + sp.phase);
        const hop = Math.abs(Math.sin(tAnim * 0.7 + sp.phase)) * (sp.fleeTimer > 0 ? 5.0 : 2.2);
        ctx.save();
        ctx.translate(sp.x, sp.y);
        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.32)';
        ctx.beginPath(); ctx.ellipse(1.5, 3, 5.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();

        ctx.translate(0, -hop);
        ctx.rotate(sp.faceAng);
        // Waving arms!
        ctx.strokeStyle = sp.shirt;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -5); ctx.lineTo(4 + wave * 3.5, -9 + wave * 2);
        ctx.moveTo(0,  5); ctx.lineTo(4 - wave * 3.5,  9 - wave * 2);
        ctx.stroke();

        // Checkered flag waving in hand!
        if (sp.hasFlag && sp.fleeTimer <= 0) {
          ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(4 + wave * 3.5, -9 + wave * 2); ctx.lineTo(10 + wave * 5, -13); ctx.stroke();
          ctx.fillStyle = '#f8fafc'; ctx.fillRect(8 + wave * 5, -15, 6, 4.5);
          ctx.fillStyle = '#111827'; ctx.fillRect(8 + wave * 5, -15, 3, 2.2); ctx.fillRect(11 + wave * 5, -12.8, 3, 2.2);
        }

        // Torso + Head/Hat
        ctx.fillStyle = sp.shirt;
        ctx.beginPath(); ctx.ellipse(0, 0, 4.2, 5.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f1c27d';
        ctx.beginPath(); ctx.arc(1.2, 0, 3.4, 0, Math.PI * 2); ctx.fill();
        if (sp.fleeTimer <= 0) {
          ctx.fillStyle = sp.hat;
          ctx.beginPath(); ctx.arc(0.4, 0, 3.1, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();

        // Comic Spanish shoutout bubble!
        if (sp.shoutTimer > 0 && sp.shout) {
          ctx.save();
          ctx.font = '800 9px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillStyle = 'rgba(0,0,0,0.75)';
          const tw = ctx.measureText(sp.shout).width + 8;
          ctx.beginPath(); ctx.roundRect(sp.x - tw * 0.5, sp.y - 24, tw, 13, 4); ctx.fill();
          ctx.fillStyle = sp.fleeTimer > 0 ? '#fde047' : '#ffffff';
          ctx.fillText(sp.shout, sp.x, sp.y - 14.5);
          ctx.restore();
        }
      }

      // Glowing golden tracer rounds with bright white-hot core!
      if (bullets.length > 0) {
        ctx.save();
        ctx.lineCap = 'round';
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = 'rgba(249,115,22,0.75)'; ctx.lineWidth = 5.0;
        for (const b of bullets) { ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.026, b.y - b.vy * 0.026); ctx.stroke(); }
        ctx.strokeStyle = '#fef9c3'; ctx.lineWidth = 2.2;
        for (const b of bullets) { ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x - b.vx * 0.020, b.y - b.vy * 0.020); ctx.stroke(); }
        ctx.restore();
      }

      // Draw charred smoking wrecks first so live cars can pass cleanly over/around them
      const wreckImg = getSpriteImg('wreck');
      for (const r of racers) {
        if (!r.destroyed) continue;
        ctx.save();
        ctx.translate(r.x, r.y);
        ctx.rotate(r.angle);
        const L = r.spec.length * 1.44, W = r.spec.width * 1.48;
        // Scorch mark on asphalt/gravel
        ctx.fillStyle = 'rgba(0,0,0,0.58)';
        ctx.beginPath(); ctx.ellipse(0, 0, L * 0.62, W * 0.78, 0, 0, Math.PI * 2); ctx.fill();
        if (wreckImg) {
          const wh = L * (wreckImg.naturalHeight / wreckImg.naturalWidth);
          ctx.drawImage(wreckImg, -L * 0.5, -wh * 0.5, L, wh);
        } else {
          ctx.fillStyle = '#18181b';
          ctx.strokeStyle = '#3f3f46';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.roundRect(-L * 0.42, -W * 0.42, L * 0.84, W * 0.84, 3.5); ctx.fill(); ctx.stroke();
        }
        // Subtle pulsing ember glow in engine bay
        const glow = 0.40 + 0.30 * Math.sin(performance.now() * 0.012 + r.id);
        ctx.fillStyle = `rgba(249,115,22,${glow.toFixed(2)})`;
        ctx.beginPath(); ctx.arc(L * 0.20, 0, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        // Floating KO tag
        ctx.save();
        ctx.font = '800 9px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(0,0,0,0.78)';
        ctx.fillRect(r.x - 16, r.y - W * 0.7 - 14, 32, 12);
        ctx.fillStyle = '#f87171';
        ctx.fillText('💥 KO', r.x, r.y - W * 0.7 - 5);
        ctx.restore();
      }

      for (const r of racers) {
        if (r.destroyed) continue;
        drawCarSprite(r.x, r.y, r.angle, r.spec, {
          steer: r.steer, nitro: r.usingNitro, firing: r.firingVis > 0, gunSide: r.gunSide || 1,
          bumperLvl: r.bumperLvl, hpRatio: r.hp / r.maxHp, night: activeTrack.def.night,
          name: r.name, isPlayer: r.isPlayer, hitFlash: r.hitFlash || 0, braking: !!r.braking,
        });
      }

      // Expanding fiery explosion shockwaves
      for (const sw of shockwaves) {
        const a = Math.max(0, sw.life / sw.max);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.strokeStyle = `rgba(254,215,170,${(a * 0.9).toFixed(2)})`;
        ctx.lineWidth = 2 + a * 6;
        ctx.beginPath(); ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }

      for (const p of particles) {
        const a = Math.max(0, p.life / p.max);
        if (p.kind === 'spark') {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.fillStyle = `rgba(254,240,138,${a.toFixed(2)})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, Math.max(1.2, p.r), 0, Math.PI * 2); ctx.fill();
          ctx.restore();
          continue;
        }
        ctx.fillStyle = p.kind === 'fire'
          ? `rgba(249,115,22,${a.toFixed(2)})`
          : p.kind === 'blood'
          ? `rgba(185,28,28,${Math.min(1, a * 1.15).toFixed(2)})`
          : p.kind === 'drift'
          ? `rgba(226,232,240,${(a * 0.34).toFixed(2)})`
          : p.kind === 'dust'
          ? `rgba(196,154,104,${(a * 0.55).toFixed(2)})`
          : `rgba(51,65,85,${(a * 0.65).toFixed(2)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      // Elevated 2.5D Start/Finish Gantry (cars drive UNDERNEATH it!)
      {
        const s0 = activeTrack.samples[0];
        ctx.save();
        ctx.translate(s0.x, s0.y);
        ctx.rotate(Math.atan2(s0.ty, s0.tx));
        const span = s0.w + 14;
        // Left & right steel truss pillars
        ctx.fillStyle = '#334155';
        ctx.fillRect(-7, -span - 8, 14, 12);
        ctx.fillRect(-7, span - 4, 14, 12);
        // Overhead bridge deck (shifted slightly up-left for 2.5D height!)
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(-10, -span - 4, 20, span * 2 + 8);
        ctx.fillStyle = '#b91c1c';
        ctx.fillRect(-8, -span, 16, span * 2);
        ctx.strokeStyle = '#facc15'; ctx.lineWidth = 1.6;
        ctx.strokeRect(-8, -span, 16, span * 2);
        // Circuit name banner along gantry
        ctx.save();
        ctx.rotate(-Math.PI * 0.5);
        ctx.fillStyle = '#f8fafc';
        ctx.font = '900 8px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(`★ ${activeTrack.def.name.toUpperCase()} ★`, 0, 0);
        ctx.restore();
        // Live starting lights (Red during 3-2-1, Green on GO!)
        const lightCol = raceState === 'countdown' ? '#ef4444' : '#22c55e';
        for (const ly of [-18, 0, 18]) {
          ctx.fillStyle = '#09090b'; ctx.beginPath(); ctx.arc(8, ly, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = lightCol; ctx.beginPath(); ctx.arc(8, ly, 2.7, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }

      // 2.5D Biome Landmarks & Props (frustum-culled for 60 FPS on mobile!)
      const viewHalfW = (w * 0.5) / cam.zoom + 180;
      const viewHalfH = (h * 0.5) / cam.zoom + 180;
      const nowMs = performance.now();
      for (const pr of activeTrack.props) {
        if (Math.abs(pr.x - cam.x) > viewHalfW || Math.abs(pr.y - cam.y) > viewHalfH) continue;

        if (pr.kind === 'grandstand') {
          ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.ang);
          ctx.fillStyle = 'rgba(0,0,0,0.42)'; ctx.fillRect(-56, -15, 124, 44);
          // Stepped spectator tiers
          ctx.fillStyle = '#475569'; ctx.fillRect(-60, -21, 120, 40);
          const crowdCols = ['#ef4444', '#facc15', '#3b82f6', '#f8fafc', '#10b981', '#f97316'];
          for (let row = 0; row < 3; row++) {
            ctx.fillStyle = row % 2 === 0 ? '#334155' : '#1e293b';
            ctx.fillRect(-58, -19 + row * 11, 116, 9);
            for (let seat = -52; seat <= 52; seat += 8) {
              ctx.fillStyle = crowdCols[(Math.abs(seat) + row * 3) % crowdCols.length];
              ctx.beginPath(); ctx.arc(seat, -14.5 + row * 11, 2.5, 0, Math.PI * 2); ctx.fill();
            }
          }
          // Overhead canopy roof
          ctx.fillStyle = '#e2e8f0'; ctx.fillRect(-62, -26, 124, 15);
          ctx.fillStyle = '#dc2626'; ctx.fillRect(-62, -13, 124, 3);
          ctx.restore();
        } else if (pr.kind === 'windmill') {
          // Iconic La Mancha white windmill with rotating wooden sails!
          ctx.save(); ctx.translate(pr.x, pr.y);
          ctx.fillStyle = 'rgba(0,0,0,0.34)';
          ctx.beginPath(); ctx.ellipse(12, 10, 22, 15, 0.3, 0, Math.PI * 2); ctx.fill();
          // Whitewashed cylindrical tower
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath(); ctx.arc(0, -4, 15, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath(); ctx.arc(-2, -6, 12, 0, Math.PI * 2); ctx.fill();
          // Conical slate-blue roof
          ctx.fillStyle = '#1e3a5f';
          ctx.beginPath(); ctx.arc(0, -10, 12, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#3b82f6';
          ctx.beginPath(); ctx.arc(-2, -12, 5.5, 0, Math.PI * 2); ctx.fill();
          // Rotating 4 wooden lattice blades
          ctx.save();
          ctx.translate(0, -10);
          ctx.rotate(nowMs * 0.0012 + pr.phase);
          for (let b = 0; b < 4; b++) {
            ctx.rotate(Math.PI * 0.5);
            ctx.fillStyle = '#78350f'; ctx.fillRect(0, -1.3, 30, 2.6);
            ctx.fillStyle = 'rgba(254,243,199,0.88)'; ctx.fillRect(7, 1.2, 21, 5.5);
            ctx.strokeStyle = '#92400e'; ctx.lineWidth = 0.8; ctx.strokeRect(7, 1.2, 21, 5.5);
          }
          ctx.restore();
          ctx.restore();
        } else if (pr.kind === 'container') {
          // Vigo maritime corrugated shipping container
          ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.ang);
          const cw = pr.w * 0.95, ch = 22;
          ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.fillRect(-cw * 0.5 + 6, -ch * 0.5 + 7, cw, ch);
          ctx.fillStyle = '#111827'; ctx.fillRect(-cw * 0.5, -ch * 0.5 - 6, cw, ch + 6);
          ctx.fillStyle = pr.color; ctx.fillRect(-cw * 0.5, -ch * 0.5 - 10, cw, ch);
          ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.2;
          for (let rx = -cw * 0.44; rx < cw * 0.46; rx += 6) {
            ctx.beginPath(); ctx.moveTo(rx, -ch * 0.5 - 9); ctx.lineTo(rx, ch * 0.5 - 11); ctx.stroke();
          }
          ctx.strokeStyle = 'rgba(0,0,0,0.35)'; ctx.strokeRect(-cw * 0.5, -ch * 0.5 - 10, cw, ch);
          ctx.restore();
        } else if (pr.kind === 'cortijo') {
          // Painted Iberian whitewashed farmhouse with terracotta tiled roof
          const cImg = getSpriteImg('cortijo');
          ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.ang * 0.4);
          const bw = pr.w * 0.86, bh = pr.h * 0.82;
          ctx.fillStyle = 'rgba(0,0,0,0.36)'; ctx.fillRect(-bw * 0.5 + 9, -bh * 0.5 + 9, bw, bh);
          if (cImg) {
            ctx.drawImage(cImg, -bw * 0.5, -bh * 0.5 - 6, bw, bh);
          } else {
            ctx.fillStyle = '#e5e7eb'; ctx.fillRect(-bw * 0.5, -bh * 0.5 - 6, bw, bh + 6);
            ctx.fillStyle = '#b45309'; ctx.fillRect(-bw * 0.5 - 2, -bh * 0.5 - 12, bw + 4, bh * 0.52);
            ctx.fillStyle = '#9a3412'; ctx.fillRect(-bw * 0.5 - 2, -12, bw + 4, bh * 0.52);
          }
          ctx.restore();
        } else if (pr.kind === 'building') {
          // 2.5D Industrial warehouse / urban block with painted corrugated rusty roof + lit night facade
          const wImg = getSpriteImg('warehouse');
          ctx.fillStyle = 'rgba(0,0,0,0.46)'; ctx.fillRect(pr.x + 10, pr.y + 10, pr.w, pr.h);
          ctx.fillStyle = '#1a202c'; ctx.fillRect(pr.x, pr.y - 10, pr.w, pr.h + 10);
          if (wImg) {
            ctx.drawImage(wImg, pr.x, pr.y - 18, pr.w, pr.h);
          } else {
            ctx.fillStyle = '#2d3748'; ctx.fillRect(pr.x + 2, pr.y - 18, pr.w - 4, pr.h - 2);
          }
          // Lit facade windows & retro neon sign at night
          if (pr.lit) {
            ctx.fillStyle = activeTrack.def.night ? 'rgba(251,191,36,0.82)' : 'rgba(148,163,184,0.45)';
            for (let wx = pr.x + 7; wx < pr.x + pr.w - 10; wx += 11) {
              ctx.fillRect(wx, pr.y + pr.h - 10, 6, 4.5);
            }
            if (activeTrack.def.night && pr.w > 60) {
              ctx.fillStyle = 'rgba(220,38,38,0.92)';
              ctx.fillRect(pr.x + 8, pr.y - 23, 32, 9);
              ctx.fillStyle = '#fef08a';
              ctx.font = '900 6.5px ui-sans-serif, system-ui, sans-serif';
              ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
              ctx.fillText(pr.sign, pr.x + 24, pr.y - 18.5);
            }
          }
        } else if (pr.kind === 'palm') {
          // Painted Mediterranean coastal palm tree
          const pImg = getSpriteImg('palm');
          ctx.save(); ctx.translate(pr.x, pr.y);
          ctx.fillStyle = 'rgba(0,0,0,0.32)';
          ctx.beginPath(); ctx.ellipse(10, 9, pr.r * 0.95, pr.r * 0.70, 0, 0, Math.PI * 2); ctx.fill();
          if (pImg) {
            ctx.rotate(pr.phase);
            const sz = pr.r * 2.45;
            ctx.drawImage(pImg, -sz * 0.5, -sz * 0.5 - 6, sz, sz);
          } else {
            ctx.strokeStyle = '#78350f'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(-2, -12); ctx.stroke();
            ctx.fillStyle = '#15803d'; ctx.beginPath(); ctx.arc(-2, -13, pr.r * 0.85, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        } else if (pr.kind === 'olive') {
          // Painted Iberian olive tree canopy
          const oImg = getSpriteImg('olive');
          ctx.save(); ctx.translate(pr.x, pr.y);
          ctx.fillStyle = 'rgba(0,0,0,0.30)';
          ctx.beginPath(); ctx.ellipse(8, 7, pr.r * 0.9, pr.r * 0.72, 0, 0, Math.PI * 2); ctx.fill();
          if (oImg) {
            ctx.rotate(pr.phase);
            const sz = pr.r * 2.25;
            ctx.drawImage(oImg, -sz * 0.5, -sz * 0.5 - 5, sz, sz);
          } else {
            ctx.fillStyle = '#4d5d33'; ctx.beginPath(); ctx.arc(0, -4, pr.r * 0.82, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        } else if (pr.kind === 'pine') {
          // Painted Iberian alpine pine tree canopy (+ optional winter snow cap in Pirineos)
          const tImg = getSpriteImg('pine');
          ctx.save(); ctx.translate(pr.x, pr.y);
          ctx.fillStyle = 'rgba(0,0,0,0.36)';
          ctx.beginPath(); ctx.ellipse(10, 9, pr.r * 0.96, pr.r * 0.76, 0, 0, Math.PI * 2); ctx.fill();
          if (tImg) {
            ctx.rotate(pr.phase);
            const sz = pr.r * 2.4;
            ctx.drawImage(tImg, -sz * 0.5, -sz * 0.5 - 6, sz, sz);
            if (pr.snow) {
              ctx.fillStyle = 'rgba(241,245,249,0.55)';
              ctx.beginPath(); ctx.arc(-2, -8, pr.r * 0.36, 0, Math.PI * 2); ctx.fill();
            }
          } else {
            ctx.fillStyle = '#142919'; ctx.beginPath(); ctx.arc(0, -4, pr.r, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        } else {
          // Painted stratified Iberian boulder cluster
          const rImg = getSpriteImg('rock');
          ctx.save(); ctx.translate(pr.x, pr.y); ctx.rotate(pr.phase);
          ctx.fillStyle = 'rgba(0,0,0,0.34)';
          ctx.beginPath(); ctx.ellipse(6, 6, pr.r * 0.88, pr.r * 0.65, 0, 0, Math.PI * 2); ctx.fill();
          if (rImg) {
            const sz = pr.r * 2.1;
            ctx.drawImage(rImg, -sz * 0.5, -sz * 0.5 - 3, sz, sz);
          } else {
            ctx.fillStyle = pr.snow ? '#475569' : '#6b5438';
            ctx.beginPath(); ctx.arc(0, 0, pr.r * 0.75, 0, Math.PI * 2); ctx.fill();
          }
          ctx.restore();
        }
      }

      // Nocturnal sodium streetlight fixtures & warm overhead glow halos
      if (activeTrack.def.night && activeTrack.streetLights) {
        for (const sl of activeTrack.streetLights) {
          if (Math.abs(sl.lx - cam.x) > viewHalfW || Math.abs(sl.ly - cam.y) > viewHalfH) continue;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(sl.lx, sl.ly); ctx.lineTo(sl.gx, sl.gy); ctx.stroke();
          ctx.fillStyle = '#fef08a';
          ctx.beginPath(); ctx.arc(sl.gx, sl.gy, 3.2, 0, Math.PI * 2); ctx.fill();
          const halo = ctx.createRadialGradient(sl.gx, sl.gy, 2, sl.gx, sl.gy, 42);
          halo.addColorStop(0, 'rgba(253,224,71,0.38)');
          halo.addColorStop(1, 'rgba(253,224,71,0)');
          ctx.fillStyle = halo;
          ctx.beginPath(); ctx.arc(sl.gx, sl.gy, 42, 0, Math.PI * 2); ctx.fill();
        }
      }

      // World-space floating combat & pickup popups!
      for (const ft of floatTexts) {
        const a = Math.min(1, (ft.life / ft.max) * 1.4);
        ctx.save();
        ctx.globalAlpha = Math.max(0, a);
        ctx.font = '900 13px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.strokeStyle = 'rgba(0,0,0,0.9)';
        ctx.lineWidth = 3.5;
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }
      ctx.restore();

      // Nitro speed-rush radial edge streaks!
      if (!titleDemo && player && player.usingNitro && !player.destroyed) {
        ctx.save();
        ctx.strokeStyle = 'rgba(56,189,248,0.22)';
        ctx.lineWidth = 2;
        const cx = w * 0.5, cy = h * 0.5, maxR = Math.hypot(cx, cy);
        for (let k = 0; k < 14; k++) {
          const ang = (k / 14) * Math.PI * 2 + (nowMs * 0.002 % 0.4);
          const r1 = maxR * (0.68 + ((k * 37) % 10) * 0.015);
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
          ctx.lineTo(cx + Math.cos(ang) * maxR, cy + Math.sin(ang) * maxR);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Subtle atmospheric vignette (deeper midnight vibe on nocturnal tracks, warm sun rim by day)
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.5, Math.min(w, h) * 0.34, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, activeTrack.def.night ? 'rgba(2,6,23,0.48)' : 'rgba(15,10,5,0.22)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);

      if (titleDemo) return;

      // Sleek Corner Minimap Radar (docked bottom-left on desktop, top-right under buttons on touch!)
      {
        const isTouchUI = document.body.classList.contains('touch-ui');
        const mapW = isMobileView ? 104 : 148;
        const mapH = Math.round(mapW * (activeTrack.def.worldH / activeTrack.def.worldW));
        const mx = isTouchUI ? (w - mapW - 12) : 16;
        const my = isTouchUI ? 54 : (h - mapH - 16);
        const pad = 8;
        const sx = (mapW - pad * 2) / activeTrack.def.worldW;
        const sy = (mapH - pad * 2) / activeTrack.def.worldH;

        ctx.save();
        ctx.fillStyle = 'rgba(9, 12, 18, 0.76)';
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(mx, my, mapW, mapH, 10); ctx.fill(); ctx.stroke();

        // Circuit outline
        const samps = activeTrack.samples;
        ctx.beginPath();
        for (let i = 0; i < samps.length; i += 2) {
          const px = mx + pad + samps[i].x * sx;
          const py = my + pad + samps[i].y * sy;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.strokeStyle = 'rgba(148,163,184,0.42)';
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(241,245,249,0.82)';
        ctx.lineWidth = 1.8;
        ctx.stroke();

        // Start/Finish marker dot
        const sf = samps[0];
        ctx.fillStyle = '#facc15';
        ctx.fillRect(mx + pad + sf.x * sx - 2.5, my + pad + sf.y * sy - 2.5, 5, 5);

        // Rivals & Player dots
        for (const r of racers) {
          if (r.destroyed) continue;
          const rx = mx + pad + r.x * sx;
          const ry = my + pad + r.y * sy;
          ctx.beginPath();
          ctx.arc(rx, ry, r.isPlayer ? 4.2 : 2.8, 0, Math.PI * 2);
          ctx.fillStyle = r.isPlayer ? '#22c55e' : '#ef4444';
          ctx.fill();
          if (r.isPlayer) {
            ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4; ctx.stroke();
          }
        }
        ctx.restore();
      }

      if (touchStick.active) {
        ctx.save();
        ctx.beginPath(); ctx.arc(touchStick.ox, touchStick.oy, 48, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(15,23,42,0.38)'; ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 2; ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.arc(touchStick.cx, touchStick.cy, 22, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(251,191,36,0.9)'; ctx.fill();
        ctx.restore();
      }

      const sorted = [...racers].sort((a, b) => {
        if (a.destroyed !== b.destroyed) return a.destroyed ? 1 : -1;
        return b.totalProgress - a.totalProgress;
      });
      document.getElementById('hud-pos').textContent = player.destroyed ? 'KO' : (sorted.findIndex(r => r.isPlayer) + 1);
      document.getElementById('hud-lap').textContent = Math.min(totalLaps, player.lap);
      document.getElementById('hud-cash-run').textContent = runCash.toLocaleString();
      const speedEl = document.getElementById('hud-speed');
      if (speedEl) {
        const kmh = player.destroyed ? 0 : Math.round(Math.hypot(player.vx, player.vy) * 0.44);
        speedEl.textContent = kmh;
        speedEl.style.color = player.usingNitro ? '#38bdf8' : kmh > 180 ? '#facc15' : '#6ee7b7';
      }
      const hpPct = player.destroyed ? 0 : Math.round((player.hp / player.maxHp) * 100);
      document.getElementById('hud-hp-txt').textContent = `${hpPct}%`;
      const hpBar = document.getElementById('hud-hp-bar');
      hpBar.style.width = `${hpPct}%`;
      hpBar.style.backgroundColor = hpPct > 50 ? '#22c55e' : hpPct > 25 ? '#f59e0b' : '#ef4444';

      const ammoPct = Math.round((player.ammo / Math.max(1, player.maxAmmo)) * 100);
      document.getElementById('hud-ammo-txt').textContent = player.ammo;
      const ammoBar = document.getElementById('hud-ammo-bar');
      ammoBar.style.width = `${ammoPct}%`;
      ammoBar.style.backgroundColor = ammoPct > 25 ? '#facc15' : '#ef4444';
      document.getElementById('btn-fire-ammo').textContent = player.ammo;
      document.getElementById('btn-fire').style.opacity = player.ammo > 0 ? '' : '0.4';

      document.getElementById('hud-nitro-bar').style.width = `${Math.round(player.nitro)}%`;
      document.getElementById('btn-nitro').style.opacity = player.nitro > 4 ? '' : '0.45';
      document.getElementById('hud-mines-txt').textContent = `💣${player.minesLeft}`;
      document.getElementById('btn-mine-count').textContent = player.minesLeft;
      document.getElementById('btn-mine').style.opacity = player.minesLeft > 0 ? '' : '0.38';
    }

    // =========================================================================
    // 10. GARAGE UI & CLASSIC DEATH RALLY LIVE 3-TIER RACE ENTRY LOBBY
    // =========================================================================
    let lobbyState = null;
    let lobbyInterval = null;
    let lobbyTimeout = null;

    function stopRaceLobbyTimers() {
      if (lobbyInterval) { clearInterval(lobbyInterval); lobbyInterval = null; }
      if (lobbyTimeout) { clearTimeout(lobbyTimeout); lobbyTimeout = null; }
    }

    function buildTrackSvg(tr) {
      const ptsStr = tr.points.map(p => `${((p[0] / tr.worldW) * 56 + 2).toFixed(1)},${((p[1] / tr.worldH) * 40 + 2).toFixed(1)}`).join(' ');
      const s0x = ((tr.points[0][0] / tr.worldW) * 56 + 2).toFixed(1);
      const s0y = ((tr.points[0][1] / tr.worldH) * 40 + 2).toFixed(1);
      const hasGravel = tr.points.some(p => p[3] === 'gravel');
      const roadStroke = hasGravel && tr.points.every(p => p[3] === 'gravel') ? '#d4a36a' : tr.night ? '#cbd5e1' : '#e2e8f0';
      return `
        <svg viewBox="0 0 60 44" class="w-14 h-11 rounded-lg border border-white/15 shrink-0" style="background:${tr.bgColor}">
          <polygon points="${ptsStr}" fill="none" stroke="rgba(0,0,0,0.55)" stroke-width="${tr.tier === 3 ? 6.2 : 4.6}" stroke-linejoin="round" />
          <polygon points="${ptsStr}" fill="none" stroke="${roadStroke}" stroke-width="${tr.tier === 3 ? 3.8 : 2.6}" stroke-linejoin="round" />
          <circle cx="${s0x}" cy="${s0y}" r="2.6" fill="#ef4444" stroke="#ffffff" stroke-width="1" />
        </svg>`;
    }

    function openGarage() {
      stopRaceLobbyTimers();
      if (window.Platform) window.Platform.gameplayStop();
      sfx.setEngine(0, 60, false);
      music.setTrack('garage');
      ensureValidTierForCar();
      screenMode = 'garage';
      titleDemo = false;
      document.getElementById('intro-overlay').classList.add('hidden');
      document.getElementById('race-hud').classList.add('hidden');
      document.getElementById('race-select-screen').classList.add('hidden');
      document.getElementById('results-modal').classList.add('hidden');
      document.getElementById('victory-modal').classList.add('hidden');
      document.getElementById('garage-screen').classList.remove('hidden');
      renderGarageUI();
    }

    function openRaceSelect() {
      sfx.unlock();
      if (save.champion) { openVictoryModal(); return; }
      if (getCarHpRatio(save.currentCar) <= 0.01) {
        openGarage();
        const tallerBtn = document.querySelector('[data-tab="upgrades"]');
        if (tallerBtn) tallerBtn.click();
        return;
      }

      stopRaceLobbyTimers();
      if (window.Platform) window.Platform.gameplayStop();
      sfx.setEngine(0, 60, false);
      music.setTrack('garage');
      screenMode = 'lobby';
      document.getElementById('intro-overlay').classList.add('hidden');
      document.getElementById('garage-screen').classList.add('hidden');
      document.getElementById('race-hud').classList.add('hidden');
      document.getElementById('results-modal').classList.add('hidden');
      document.getElementById('victory-modal').classList.add('hidden');
      document.getElementById('race-select-screen').classList.remove('hidden');

      // Pick 1 RANDOM circuit per level (T1, T2, T3) & 4 unique AI candidates per level!
      const usedIds = new Set(['player']);
      const tiers = {};
      const fillOrder = [];
      for (const tNum of [1, 2, 3]) {
        const list = getTracksForTier(tNum);
        const rndTrack = list[Math.floor(Math.random() * list.length)];
        const pool = pickDriversForTier(tNum, 4, usedIds);
        pool.forEach(d => usedIds.add(d.id));
        tiers[tNum] = { tier: tNum, track: rndTrack, slots: [], queue: pool };
        for (let k = 0; k < 4; k++) fillOrder.push(tNum);
      }
      // Shuffle fill order so all 3 grids fill organically in parallel!
      for (let i = fillOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [fillOrder[i], fillOrder[j]] = [fillOrder[j], fillOrder[i]];
      }

      lobbyState = {
        tiers,
        fillOrder,
        fillIdx: 0,
        playerTier: null,
        missed: false,
        launched: false,
      };

      const curCar = getCarSpec(save.currentCar);
      const rep = getRepairInfo(save.currentCar);
      document.getElementById('rs-title').textContent = T('lobbyTitle', { round: save.round });
      document.getElementById('rs-car-pill').textContent = `${curCar.name} · ${rep.hpPct}% HP`;
      document.getElementById('rs-banner').classList.add('hidden');
      document.getElementById('btn-rs-back').classList.remove('hidden');

      renderRaceSelectUI();
      // Start filling 1 AI driver every ~900ms until the player picks a tier or all 12 seats fill up!
      lobbyInterval = setInterval(stepRaceLobbyFill, 900);
    }

    function stepRaceLobbyFill() {
      if (!lobbyState || lobbyState.missed || lobbyState.launched) return;
      const holdR1Spot = (save.round === 1 && lobbyState.playerTier === null);
      // Find next tier in fillOrder that still has space (< 4) and an available AI driver
      let added = false;
      while (lobbyState.fillIdx < lobbyState.fillOrder.length) {
        const tNum = lobbyState.fillOrder[lobbyState.fillIdx++];
        const tc = lobbyState.tiers[tNum];
        // On Round 1 onboarding, hold the 4th seat in Tier 1 open so new players never get locked out while reading!
        const cap = (holdR1Spot && tNum === 1) ? 3 : 4;
        if (tc.slots.length < cap && tc.queue.length > 0) {
          tc.slots.push(tc.queue.shift());
          added = true;
          break;
        }
      }
      if (added) {
        sfx.dryClick();
        renderRaceSelectUI();
      }

      const allFull = [1, 2, 3].every(t => lobbyState.tiers[t].slots.length >= 4);
      if (lobbyState.playerTier !== null) {
        const myCard = lobbyState.tiers[lobbyState.playerTier];
        if (myCard.slots.length >= 4 && allFull) {
          stopRaceLobbyTimers();
          lobbyTimeout = setTimeout(() => launchFromRaceLobby(), 450);
        }
      } else if (allFull && !holdR1Spot) {
        // Player waited too long — ALL 3 races are full! No seat left!
        lobbyState.missed = true;
        stopRaceLobbyTimers();
        sfx.crash();
        renderRaceSelectUI();
        lobbyTimeout = setTimeout(() => {
          if (lobbyState && lobbyState.missed && !lobbyState.launched) {
            simulateMissedRound();
          }
        }, 2800);
      }
    }

    function joinRaceLobbyTier(tNum) {
      if (!lobbyState || lobbyState.playerTier !== null || lobbyState.missed || lobbyState.launched) return;
      const tc = lobbyState.tiers[tNum];
      if (!tc || tc.slots.length >= 4) return;
      const playerDriver = save.drivers.find(d => d.isPlayer);
      tc.slots.push(playerDriver);
      lobbyState.playerTier = tNum;
      save.selectedTier = tNum;
      save.selectedTrack = tc.track.id;
      ensureValidTierForCar();
      persistSave();
      sfx.pickup();

      // Speed up filling the remaining seats so player quickly sees their exact 3 rivals and launches!
      stopRaceLobbyTimers();
      renderRaceSelectUI();
      lobbyInterval = setInterval(stepRaceLobbyFill, 170);
    }

    function launchFromRaceLobby() {
      if (!lobbyState || lobbyState.playerTier === null || lobbyState.launched) return;
      lobbyState.launched = true;
      stopRaceLobbyTimers();
      const tc = lobbyState.tiers[lobbyState.playerTier];
      while (tc.slots.length < 4 && tc.queue.length > 0) tc.slots.push(tc.queue.shift());
      const rivals = tc.slots.filter(d => !d.isPlayer);
      save.selectedTier = tc.tier;
      save.selectedTrack = tc.track.id;
      ensureValidTierForCar();
      persistSave();
      startRace(rivals);
    }

    function simulateMissedRound() {
      if (!lobbyState || lobbyState.launched) return;
      lobbyState.launched = true;
      stopRaceLobbyTimers();
      document.getElementById('race-select-screen').classList.add('hidden');

      const prevOrder = getSortedStandings();
      const prevRankMap = new Map(prevOrder.map((d, idx) => [d.id, idx + 1]));
      const prevPtsMap = new Map(save.drivers.map(d => [d.id, d.points]));
      const roundGains = new Map();
      const roundCards = [];

      for (const tNum of [1, 2, 3]) {
        const td = TIER_DEFS[tNum];
        const tc = lobbyState.tiers[tNum];
        while (tc.slots.length < 4 && tc.queue.length > 0) tc.slots.push(tc.queue.shift());
        const scored = tc.slots.map(d => {
          const sp = getCarSpec(d.carId);
          const luck = (Math.random() + Math.random() - 1) * 85;
          return { driver: d, perf: sp.speed * 0.72 + d.skill * 110 + luck };
        }).sort((a, b) => b.perf - a.perf);

        const rows = scored.map((entry, idx) => {
          const pts = td.points[idx] || 0;
          entry.driver.points += pts;
          if (idx === 0) entry.driver.wins++;
          roundGains.set(entry.driver.id, { pts, tier: tNum, pos: idx + 1 });
          return { driver: entry.driver, pts, pos: idx + 1, ko: false };
        });
        roundCards.push({ tier: tNum, isPlayerRace: false, rows });
      }

      const completedRound = save.round;
      save.round++;
      persistSave();

      document.getElementById('res-title').textContent = T('resMissedTitle');
      document.getElementById('res-subtitle').textContent = T('resMissedSub', { round: completedRound });
      document.getElementById('res-total-money').textContent = `+0 ${T('currency')}`;
      document.getElementById('res-money-break').textContent = T('resMissedBreak');
      const rankTabBtn = document.getElementById('res-tab-btn-ranking');
      rankTabBtn.innerHTML = T('resTabRanking', { round: `<span id="res-round-num">${completedRound}</span>` });
      document.getElementById('res-ko-banner').classList.add('hidden');
      document.getElementById('res-double-bar').classList.add('hidden');
      lastRaceRewardCash = 0;
      lastRaceDoubled = true;
      document.getElementById('btn-res-rematch').textContent = T('resBtnNextRound', { round: save.round });

      const cardsWrap = document.getElementById('res-round-races');
      cardsWrap.innerHTML = roundCards.map(rc => {
        const tLabel = window.I18N ? window.I18N.tierName(rc.tier) : TIER_DEFS[rc.tier].name;
        return `
          <div class="metal-card rounded-xl p-2.5 space-y-1.5">
            <div class="flex items-center justify-between gap-1">
              <span class="font-bold text-[11px]">${tLabel}</span>
              <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/40 text-slate-300">${T('resSimulated')}</span>
            </div>
            <div class="space-y-1">
              ${rc.rows.map(row => `
                <div class="flex items-center justify-between gap-1.5 text-[11px]">
                  <div class="flex items-center gap-1.5 min-w-0">
                    <span class="font-mono w-3 opacity-70">${row.pos}.</span>
                    <span class="portrait-avatar w-5 h-5 rounded-md border border-white/20" style="${portraitStyle(row.driver.portrait)}"></span>
                    <span class="truncate">${row.driver.name}</span>
                  </div>
                  <span class="font-mono font-bold shrink-0 ${row.pts > 0 ? 'text-emerald-400' : 'opacity-40'}">${row.pts > 0 ? '+' + row.pts : '0'}</span>
                </div>
              `).join('')}
            </div>
          </div>`;
      }).join('');

      const newStandings = getSortedStandings();
      const tbl = document.getElementById('res-championship-table');
      tbl.innerHTML = newStandings.map((d, idx) => {
        const rank = idx + 1;
        const oldRank = prevRankMap.get(d.id) || rank;
        const deltaRank = oldRank - rank;
        const gain = roundGains.get(d.id);
        const oldPts = prevPtsMap.get(d.id) || 0;
        const carSp = getCarSpec(d.carId);
        const td = TIER_DEFS[d.tier];
        const scored = gain && gain.pts > 0;
        const rankMove = deltaRank > 0 ? `<span class="text-emerald-400 font-mono text-[10px] font-bold">▲${deltaRank}</span>`
          : deltaRank < 0 ? `<span class="text-red-400 font-mono text-[10px]">▼${Math.abs(deltaRank)}</span>`
          : `<span class="opacity-30 font-mono text-[10px]">•</span>`;
        const gainBadge = scored
          ? `<span class="pts-pop font-mono font-black text-[11px] px-1.5 py-0.5 rounded-md bg-emerald-500/25 text-emerald-400 border border-emerald-500/50">+${gain.pts}</span>`
          : `<span class="font-mono text-[10px] opacity-30 w-8 text-center">+0</span>`;
        return `
          <div ${d.isPlayer ? 'id="res-player-row"' : ''} class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border ${d.isPlayer ? 'border-red-500/60 bg-red-500/10' : scored ? 'border-emerald-500/35 bg-emerald-500/5' : 'border-[var(--border)]/60 bg-[var(--secondary)]/20'}">
            <div class="flex items-center gap-2 min-w-0">
              <div class="w-9 flex items-center gap-1 shrink-0"><span class="font-mono font-bold text-xs w-5">${rank}.</span>${rankMove}</div>
              <div class="portrait-avatar w-8 h-8 rounded-lg border ${d.isPlayer ? 'border-red-400' : 'border-white/20'}" style="${portraitStyle(d.portrait)}"></div>
              <div class="min-w-0">
                <div class="font-bold truncate flex items-center gap-1.5"><span>${d.name}</span><span class="text-[9px] font-mono px-1 py-0.5 rounded ${td.badgeColor}">${td.short}</span></div>
                <div class="text-[10px] text-[var(--muted-foreground)] truncate">${carSp.name}${d.isPlayer ? ' · Sin plaza esta jornada' : gain ? ` · ${gain.pos}.º en ${TIER_DEFS[gain.tier].short}` : ''}</div>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 font-mono">
              <span class="text-[10px] opacity-50 hidden sm:inline">${oldPts}</span>
              ${gainBadge}
              <div class="text-right w-14"><span class="anim-pts text-sm font-black tabular-nums ${scored ? 'text-emerald-300' : ''}" data-from="${oldPts}" data-to="${d.points}">${oldPts}</span> <span class="text-[10px] opacity-60">pts</span></div>
            </div>
          </div>`;
      }).join('');

      switchResultsTab('ranking');
      document.getElementById('results-modal').classList.remove('hidden');
      const scrollBox = document.getElementById('res-scroll-body');
      if (scrollBox) scrollBox.scrollTop = 0;
      playResultsPointsAnim();
    }

    function renderRaceSelectUI() {
      if (!lobbyState) return;
      const curCar = getCarSpec(save.currentCar);
      const maxTier = curCar.tiers[curCar.tiers.length - 1];
      const minTier = curCar.tiers[0];
      document.getElementById('rs-title').textContent = T('lobbyTitle', { round: save.round });

      const totalFilled = [1, 2, 3].reduce((acc, t) => acc + lobbyState.tiers[t].slots.length, 0);
      const freeSeats = Math.max(0, 12 - totalFilled);
      const slotsBadge = document.getElementById('rs-slots-badge');
      slotsBadge.textContent = lobbyState.playerTier
        ? T('lobbyJoinedBadge', { tier: lobbyState.playerTier })
        : freeSeats === 0
        ? T('lobbyNoSeatsBadge')
        : T('lobbyFreeSeatsBadge', { n: freeSeats });
      slotsBadge.className = `text-[11px] font-mono px-2 py-0.5 rounded-full border font-bold ${
        lobbyState.playerTier ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
        : freeSeats <= 3 ? 'bg-red-500/20 text-red-400 border-red-500/50 animate-pulse'
        : 'bg-amber-500/20 text-amber-400 border-amber-500/40'
      }`;

      const banner = document.getElementById('rs-banner');
      const bannerTxt = document.getElementById('rs-banner-txt');
      const bannerBtn = document.getElementById('btn-rs-action');
      const isFirstRaceGuide = (save.round === 1 && lobbyState.playerTier === null && !lobbyState.missed);
      if (lobbyState.missed) {
        banner.className = 'mx-3.5 mt-3 rounded-xl border border-red-500/70 bg-red-500/20 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0';
        bannerTxt.textContent = T('lobbyMissedBanner', { round: save.round });
        bannerBtn.textContent = T('lobbyMissedBtn');
        document.getElementById('btn-rs-back').classList.add('hidden');
      } else if (lobbyState.playerTier !== null) {
        const myCard = lobbyState.tiers[lobbyState.playerTier];
        const tName = window.I18N ? window.I18N.tierName(lobbyState.playerTier) : TIER_DEFS[lobbyState.playerTier].name;
        banner.className = 'mx-3.5 mt-3 rounded-xl border border-emerald-500/60 bg-emerald-500/15 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0';
        bannerTxt.textContent = T('lobbyJoinedBanner', { tierName: tName, track: myCard.track.name });
        bannerBtn.textContent = T('lobbyLaunchBtn');
        document.getElementById('btn-rs-back').classList.add('hidden');
      } else if (isFirstRaceGuide) {
        banner.className = 'mx-3.5 mt-3 rounded-xl border border-amber-400/75 bg-amber-500/15 p-2.5 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0';
        bannerTxt.textContent = T('lobbyR1Banner');
        bannerBtn.textContent = T('lobbyR1Btn');
      } else {
        banner.classList.add('hidden');
      }

      const wrap = document.getElementById('rs-cards');
      wrap.innerHTML = '';
      [1, 2, 3].forEach(tNum => {
        const td = TIER_DEFS[tNum];
        const tName = window.I18N ? window.I18N.tierName(tNum) : td.name;
        const tShort = window.I18N ? window.I18N.tierShort(tNum) : td.short;
        const tc = lobbyState.tiers[tNum];
        const tr = tc.track;
        const trBadge = window.I18N ? window.I18N.trackBadge(tr.id, tr.badge) : tr.badge;
        const koHalf = Math.round(tr.basePrize * 0.50);
        const isFull = tc.slots.length >= 4;
        const isMine = lobbyState.playerTier === tNum;
        const canJoin = lobbyState.playerTier === null && !lobbyState.missed && !isFull;

        const inHomeTier = curCar.tiers.includes(tNum);
        const isUnderpowered = !inHomeTier && maxTier < tNum;
        const isOverpowered = !inHomeTier && minTier > tNum;
        const fitBadge = isUnderpowered
          ? `<span class="text-[10px] font-mono text-red-400">${T('lobbyUnderpowered')}</span>`
          : isOverpowered
          ? `<span class="text-[10px] font-mono text-sky-400">${T('lobbyOverpowered')}</span>`
          : `<span class="text-[10px] font-mono text-emerald-400">${T('lobbyIdealFit')}</span>`;

        const card = document.createElement('div');
        card.className = `metal-card rounded-xl p-3 flex flex-col justify-between gap-2.5 transition-all ${
          isMine ? '!border-emerald-400 ring-2 ring-emerald-400/45'
          : (isFirstRaceGuide && tNum === 1) ? '!border-amber-400 ring-2 ring-amber-400/60 hover:brightness-110 cursor-pointer'
          : isFull ? 'opacity-65'
          : canJoin ? 'hover:!border-amber-400 hover:brightness-110 cursor-pointer'
          : 'opacity-60'
        }`;

        const slotsHtml = [0, 1, 2, 3].map(idx => {
          const d = tc.slots[idx];
          if (d) {
            const sp = getCarSpec(d.carId);
            return `
              <div class="flex items-center justify-between gap-2 px-2 py-1.5 rounded-lg border ${d.isPlayer ? 'border-amber-400 bg-amber-500/20 font-bold text-amber-200' : 'border-[var(--border)]/70 bg-[var(--secondary)]/45'}">
                <div class="flex items-center gap-2 min-w-0">
                  <div class="portrait-avatar w-7 h-7 rounded-md border ${d.isPlayer ? 'border-amber-400' : 'border-white/20'}" style="${portraitStyle(d.portrait)}"></div>
                  <div class="min-w-0">
                    <div class="truncate text-[11px] leading-tight">${d.isPlayer ? T('lobbyYouJoined') : d.name}</div>
                    <div class="truncate text-[10px] opacity-65 font-mono">${sp.name}</div>
                  </div>
                </div>
                <span class="font-mono text-[10px] opacity-60 shrink-0">#${idx + 1}</span>
              </div>`;
          }
          return `
            <div class="flex items-center justify-between gap-2 px-2 py-2 rounded-lg border border-dashed border-[var(--border)]/80 bg-black/15 text-[var(--muted-foreground)]">
              <span class="text-[11px] italic">${canJoin ? T('lobbyFreeSlotTap') : T('lobbyWaitingSlot')}</span>
              <span class="font-mono text-[10px] opacity-45">${idx + 1}/4</span>
            </div>`;
        }).join('');

        card.innerHTML = `
          <div class="space-y-2">
            <div class="flex items-center justify-between gap-1">
              <span class="font-black text-xs">${tName}</span>
              <span class="text-[10px] font-mono px-1.5 py-0.5 rounded ${td.badgeColor}">+${td.points[0]}/+${td.points[1]}/+${td.points[2]}</span>
            </div>
            <!-- Random Circuit for this Tier -->
            <div class="flex items-center gap-2.5 p-2 rounded-xl bg-[var(--secondary)]/35 border border-[var(--border)]/70">
              ${buildTrackSvg(tr)}
              <div class="min-w-0 flex-1 space-y-0.5">
                <div class="font-bold text-xs truncate">${tr.name}</div>
                <div class="flex items-center flex-wrap gap-1 text-[10px] font-mono">
                  <span class="text-amber-400 font-bold">🏆 ${tr.basePrize.toLocaleString()}</span>
                  <span class="opacity-70">· 💀 +${koHalf.toLocaleString()}</span>
                  ${tr.tier === 3 ? `<span class="text-emerald-400">${T('wideTag')}</span>` : ''}
                </div>
                <div class="flex items-center justify-between gap-1">
                  <span class="text-[10px] opacity-70">${tr.night ? T('nightTag') : T('dayTag')} · ${trBadge}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center justify-between text-[10px] font-mono px-0.5">
              ${fitBadge}
              <span class="${isFull ? 'text-red-400 font-bold' : 'text-[var(--muted-foreground)]'}">${T('lobbyDriversCount', { n: tc.slots.length })}</span>
            </div>
            <!-- 4 Live Filling Driver Slots -->
            <div class="space-y-1.5">${slotsHtml}</div>
          </div>

          <button class="btn w-full py-2 text-xs ${
            isMine ? 'bg-emerald-600 text-white border-none'
            : canJoin ? (isUnderpowered ? 'btn-danger' : 'btn-primary')
            : 'opacity-45'
          }" ${!canJoin ? 'disabled' : ''}>
            ${isMine ? T('lobbyBtnJoined') : isFull ? T('lobbyBtnFull') : canJoin ? T('lobbyBtnJoin', { short: tShort }) : T('lobbyBtnClosed')}
          </button>
        `;

        if (canJoin) {
          card.addEventListener('click', () => joinRaceLobbyTier(tNum));
        }
        wrap.appendChild(card);
      });
    }

    function renderGarageUI() {
      const curCar = getCarSpec(save.currentCar);
      const curUp = getCarUpgrades(save.currentCar);
      const rep = getRepairInfo(save.currentCar);
      const maxTier = curCar.tiers[curCar.tiers.length - 1];
      const standings = getSortedStandings();
      const playerRank = standings.findIndex(d => d.isPlayer) + 1;
      const pl = standings[playerRank - 1];
      const cur = T('currency');

      // Header & Player Avatar
      document.getElementById('player-header-avatar').setAttribute('style', portraitStyle(pl.portrait));
      document.getElementById('wallet-amount').textContent = save.cash.toLocaleString();
      document.getElementById('rank-badge').textContent = save.champion ? `👑 #1 · ${pl.points} pts` : `#${playerRank} · ${pl.points} pts`;
      document.getElementById('garage-car-subtitle').textContent = save.champion
        ? T('subtitleChamp', { car: curCar.name, year: curCar.year })
        : T('subtitleRound', { round: save.round, car: curCar.name, year: curCar.year });

      // Realistic Hero Garage Photo of Current Car (Switches to BATTLE-DAMAGED photo when HP < 100%!)
      const isDamaged = rep.dmgPct > 0;
      const heroImg = document.getElementById('garage-hero-img');
      heroImg.src = getCarPhoto(curCar.id, isDamaged);
      heroImg.style.filter = rep.hpPct === 0 ? 'brightness(0.72) contrast(1.18) saturate(0.75)' : '';
      const dmgBadge = document.getElementById('hero-dmg-badge');
      if (isDamaged) {
        dmgBadge.classList.remove('hidden');
        dmgBadge.textContent = rep.hpPct === 0 ? T('badgeTotaled') : T('badgeDamaged', { hp: rep.hpPct });
        dmgBadge.className = `absolute top-2.5 left-2.5 px-2.5 py-1 rounded-lg text-white font-mono font-bold text-[10px] tracking-wide shadow ${rep.hpPct === 0 ? 'bg-red-600/95' : 'bg-amber-600/90'}`;
      } else {
        dmgBadge.classList.add('hidden');
      }
      document.getElementById('hero-car-name').textContent = curCar.name;
      document.getElementById('hero-car-year').textContent = curCar.year;
      document.getElementById('hero-car-tier').textContent = curCar.tiers.map(t => `${T('levelWord')} ${t}`).join(' / ');
      document.getElementById('hero-car-tagline').textContent = window.I18N ? window.I18N.carTagline(curCar.id) : curCar.tagline;

      const hpPctEl = document.getElementById('hero-hp-pct');
      const hpBarEl = document.getElementById('hero-hp-bar');
      const heroRepBtn = document.getElementById('btn-hero-repair');
      hpPctEl.textContent = `${rep.hpPct}%`;
      hpBarEl.style.width = `${rep.hpPct}%`;
      hpBarEl.style.backgroundColor = rep.hpPct > 55 ? '#34d399' : rep.hpPct > 25 ? '#f59e0b' : '#ef4444';

      const canPayRepair = rep.needsEmergency || save.cash > 0;
      const repairBtnLabel = rep.needsEmergency
        ? T('btnTowFree')
        : save.cash >= rep.cost
        ? T('btnRepairPay', { cost: rep.cost.toLocaleString() })
        : save.cash > 0
        ? T('btnRepairPartial', { cost: save.cash.toLocaleString() })
        : T('btnNoFunds', { cost: rep.cost.toLocaleString() });

      if (rep.dmgPct > 0) {
        heroRepBtn.classList.remove('hidden');
        heroRepBtn.disabled = !canPayRepair;
        heroRepBtn.textContent = rep.needsEmergency
          ? T('btnHeroTow')
          : save.cash >= rep.cost
          ? `🔧 ${rep.cost.toLocaleString()} ${cur}`
          : save.cash > 0
          ? T('btnHeroPartial')
          : T('btnHeroNoFunds');
      } else {
        heroRepBtn.classList.add('hidden');
      }

      // Main CTA in Garage footer -> goes straight to the live 3-tier Race Select screen!
      const startBtn = document.getElementById('btn-start-race');
      if (save.champion) {
        startBtn.textContent = T('ctaChampion');
      } else if (rep.hpPct === 0) {
        startBtn.textContent = T('ctaRepairFirst');
      } else if (rep.dmgPct > 0) {
        startBtn.textContent = T('ctaGoRacesDmg', { round: save.round, hp: rep.hpPct });
      } else {
        startBtn.textContent = T('ctaGoRaces', { round: save.round });
      }

      const effKmh = Math.round(curCar.speed * (1 + (curUp.engine || 0) * 0.07) * 0.45);
      const effHp = Math.round(curCar.armor * (1 + (curUp.armor || 0) * 0.28));
      const effDmg = Math.round(curCar.weaponDmg * (1 + (curUp.gun || 0) * 0.25));
      const effAmmo = 40 + (curUp.gun || 0) * 10;
      document.getElementById('hero-car-stats').innerHTML = `
        <span>⚡ ${effKmh} km/h</span>
        <span>🛡 ${effHp} HP</span>
        <span>🔫 ${effDmg} (${effAmmo})</span>
      `;

      const tmBtn = document.getElementById('btn-touchmode-toggle');
      const isButtonsMode = (save.touchMode || 'buttons') === 'buttons';
      tmBtn.textContent = isButtonsMode ? T('btnButtonsMode') : T('btnJoystickMode');
      tmBtn.classList.toggle('btn-primary', isButtonsMode);

      const agBtn = document.getElementById('btn-autogas-toggle');
      agBtn.textContent = save.autoGas ? T('btnAutoGasOn') : T('btnAutoGasOff');
      agBtn.classList.toggle('btn-primary', save.autoGas);

      const bloodBtn = document.getElementById('btn-blood-toggle');
      if (bloodBtn && !(window.Platform && window.Platform.COMMERCIAL_SAFE)) {
        bloodBtn.classList.remove('hidden');
        bloodBtn.textContent = save.classicBlood ? '🩸 Modo Gore: ON' : '🩸 Modo Gore: OFF';
        bloodBtn.classList.toggle('btn-danger', !!save.classicBlood);
      }

      // Standings Tab (16 Drivers with Portraits!)
      const stList = document.getElementById('garage-standings-list');
      stList.innerHTML = standings.map((d, idx) => {
        const carSp = getCarSpec(d.carId);
        const td = TIER_DEFS[d.tier];
        const tShort = window.I18N ? window.I18N.tierShort(d.tier) : td.short;
        return `
          <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl border ${d.isPlayer ? 'border-[var(--primary)] bg-[var(--primary)]/15' : d.id === 'adversario' ? 'border-red-500/40 bg-red-500/5' : 'border-[var(--border)]/60'}">
            <div class="flex items-center gap-2.5 min-w-0">
              <span class="font-mono font-bold w-6 text-right opacity-80">${idx + 1}.</span>
              <div class="portrait-avatar w-9 h-9 rounded-lg border ${d.isPlayer ? 'border-[var(--primary)]' : 'border-white/20'}" style="${portraitStyle(d.portrait)}"></div>
              <div class="min-w-0">
                <div class="font-bold truncate flex items-center gap-1.5">
                  <span>${d.isPlayer ? T('playerName') : d.name}</span>
                  <span class="text-[9px] font-mono px-1 py-0.5 rounded ${td.badgeColor}">${tShort}</span>
                </div>
                <div class="text-[11px] text-[var(--muted-foreground)] truncate">${carSp.name} · ${d.wins} ${T('winsShort')}</div>
              </div>
            </div>
            <div class="font-mono font-black text-sm shrink-0">${d.points} <span class="text-[10px] font-normal opacity-60">pts</span></div>
          </div>
        `;
      }).join('');

      // Taller: Visual Damaged/Restored Car Photo Card + Free Rewarded Ad Repair + Upgrades
      const repairCard = document.getElementById('taller-repair-card');
      const tallerImgSrc = getCarPhoto(curCar.id, rep.dmgPct > 0);
      if (rep.dmgPct > 0) {
        repairCard.className = `rounded-xl border p-2.5 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 ${rep.hpPct === 0 ? 'border-red-500/70 bg-red-500/15' : 'border-amber-500/50 bg-amber-500/10'}`;
        repairCard.innerHTML = `
          <div class="flex items-center gap-3 min-w-0">
            <div class="relative w-28 h-16 rounded-lg overflow-hidden border border-white/15 shrink-0 bg-black">
              <img src="${tallerImgSrc}" alt="${curCar.name}" class="w-full h-full object-cover" style="${rep.hpPct === 0 ? 'filter:brightness(0.75) contrast(1.18)' : ''}" />
              <span class="absolute bottom-0.5 right-0.5 px-1 py-0.5 rounded bg-black/80 text-[9px] font-mono font-bold ${rep.hpPct === 0 ? 'text-red-400' : 'text-amber-300'}">${rep.hpPct}% HP</span>
            </div>
            <div class="space-y-0.5 min-w-0">
              <div class="font-bold text-xs ${rep.hpPct === 0 ? 'text-red-400' : 'text-amber-400'}">
                ${rep.hpPct === 0 ? T('tallerTotaled') : T('tallerDamaged', { car: curCar.name, dmg: rep.dmgPct })}
              </div>
              <div class="text-[11px] text-[var(--muted-foreground)] font-mono">
                ${T('tallerRepairCost', { tier: maxTier, cost: rep.cost.toLocaleString() })}
              </div>
            </div>
          </div>
          <div class="flex flex-wrap sm:flex-col gap-1.5 w-full sm:w-auto shrink-0">
            <button id="btn-taller-repair-ad" class="btn btn-primary py-1.5 px-3 text-[11px] flex-1 sm:flex-none">
              ${T('btnFreeRepairAd')}
            </button>
            <button id="btn-taller-repair" class="btn bg-emerald-600 hover:bg-emerald-500 text-white border-none py-1.5 px-3 text-[11px] flex-1 sm:flex-none ${!canPayRepair ? 'opacity-50' : ''}" ${!canPayRepair ? 'disabled' : ''}>
              ${repairBtnLabel}
            </button>
          </div>
        `;
        repairCard.querySelector('#btn-taller-repair').addEventListener('click', repairCurrentCar);
        repairCard.querySelector('#btn-taller-repair-ad').addEventListener('click', repairCurrentCarFreeAd);
      } else {
        repairCard.className = 'rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-2.5 flex items-center justify-between gap-3';
        repairCard.innerHTML = `
          <div class="flex items-center gap-3">
            <div class="relative w-24 h-14 rounded-lg overflow-hidden border border-emerald-400/30 shrink-0 bg-black">
              <img src="${tallerImgSrc}" alt="${curCar.name}" class="w-full h-full object-cover" />
              <span class="absolute bottom-0.5 right-0.5 px-1 py-0.5 rounded bg-black/80 text-[9px] font-mono font-bold text-emerald-400">100%</span>
            </div>
            <div>
              <div class="font-semibold text-emerald-400">${T('tallerClean', { car: curCar.name })}</div>
              <div class="text-[10px] font-mono opacity-70">${T('tallerFullCost', { tier: maxTier, cost: rep.fullCost.toLocaleString() })}</div>
            </div>
          </div>
        `;
      }

      document.getElementById('taller-car-banner').textContent = T('tallerBanner', { car: curCar.name });

      const ul = document.getElementById('upgrades-list');
      ul.innerHTML = '';
      UPGRADE_DEFS.forEach(u => {
        const uTxt = window.I18N ? window.I18N.upgradeInfo(u.id) : { name: u.name, desc: u.desc };
        const lvl = curUp[u.id] || 0, maxed = lvl >= u.max, cost = getUpgradeCost(u), can = save.cash >= cost;
        const bars = Array.from({ length: u.max }, (_, i) => `<div class="h-1.5 flex-1 rounded-sm ${i < lvl ? 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.5)]' : 'bg-black/60 border border-slate-700/70'}"></div>`).join('');
        const div = document.createElement('div');
        div.className = 'metal-card rounded-xl p-3 flex flex-col justify-between gap-2';
        div.innerHTML = `
          <div>
            <div class="flex items-center justify-between font-bold text-slate-100"><span>${u.icon} ${uTxt.name}</span><span class="font-mono text-[11px] text-amber-300/80">${lvl}/${u.max}</span></div>
            <div class="text-slate-400 mt-0.5">${uTxt.desc}</div>
            <div class="flex gap-1 mt-2">${bars}</div>
          </div>
          <button class="btn w-full ${maxed ? 'opacity-50' : can ? 'btn-primary' : 'opacity-50'}" ${maxed || !can ? 'disabled' : ''}>
            ${maxed ? T('upgradeMaxed') : T('upgradeBuy', { cost: cost.toLocaleString() })}
          </button>
        `;
        div.querySelector('button').addEventListener('click', () => {
          if (maxed || save.cash < cost) return;
          save.cash -= cost;
          curUp[u.id] = lvl + 1;
          sfx.unlock(); sfx.pickup(); persistSave(); renderGarageUI();
        });
        ul.appendChild(div);
      });

      // Dealership (7 Cars with Realistic Photos — Shows DAMAGED photo if owned & damaged!)
      const cg = document.getElementById('cars-grid');
      cg.innerHTML = '';
      CAR_CATALOG.forEach(c => {
        const owned = save.ownedCars.includes(c.id), eq = save.currentCar === c.id, canBuy = save.cash >= c.price;
        const cRep = owned ? getRepairInfo(c.id) : { hpPct: 100, dmgPct: 0 };
        const cHpPct = cRep.hpPct;
        const cUp = owned ? getCarUpgrades(c.id) : null;
        const totalUpLvls = cUp ? (cUp.engine + cUp.tires + cUp.armor + cUp.gun + cUp.bumper) : 0;
        const cTag = window.I18N ? window.I18N.carTagline(c.id) : c.tagline;
        const tPrefix = T('tierShortPrefix');
        const div = document.createElement('div');
        div.className = `metal-card rounded-xl overflow-hidden flex flex-col justify-between ${eq ? '!border-amber-400 ring-1 ring-amber-400/50' : ''}`;
        div.innerHTML = `
          <div>
            <div class="relative h-28 w-full bg-black overflow-hidden border-b border-slate-700/80">
              <img src="${getCarPhoto(c.id, owned && cRep.dmgPct > 0)}" alt="${c.name}" class="w-full h-full object-cover" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent"></div>
              <span class="absolute top-2 left-2 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-black/80 border border-slate-600/60 text-amber-300">
                ${c.tiers.map(t => tPrefix + t).join(' · ')}
              </span>
              <span class="absolute top-2 right-2 text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-black/80 border border-slate-600/60 ${owned ? (cHpPct === 0 ? 'text-red-400' : cRep.dmgPct > 0 ? 'text-amber-300' : 'text-emerald-400') : 'text-amber-400'}">
                ${owned ? (cHpPct === 0 ? T('carKo') : eq ? T('carOwnedActive', { hp: cHpPct }) : T('carOwned', { hp: cHpPct })) : c.price.toLocaleString() + ' ' + cur}
              </span>
              <div class="absolute bottom-1.5 left-2.5 font-black italic tracking-wide text-white text-sm">${c.name} <span class="font-normal not-italic opacity-75 text-xs">'${String(c.year).slice(2)}</span></div>
            </div>
            <div class="p-2.5 space-y-2">
              <p class="text-slate-300 leading-snug">${cTag}${owned ? ` · <span class="font-mono text-[10px] text-amber-300">${T('carUpgradesCount', { n: totalUpLvls })}</span>` : ` · <span class="font-mono text-[10px] text-slate-400">${T('carStock')}</span>`}</p>
              <div class="grid grid-cols-3 gap-1.5 font-mono text-[11px]">
                <div class="led-box rounded px-1.5 py-1 text-center text-amber-300">⚡ ${Math.round(c.speed * 0.45)}</div>
                <div class="led-box rounded px-1.5 py-1 text-center text-emerald-300">🛡 ${c.armor}</div>
                <div class="led-box rounded px-1.5 py-1 text-center text-red-300">🔫 ${c.weaponDmg}</div>
              </div>
              <button class="btn w-full ${eq ? 'opacity-60' : owned ? 'btn-primary' : canBuy ? 'btn-danger' : 'opacity-50'}" ${eq || (!owned && !canBuy) ? 'disabled' : ''}>
                ${eq ? T('carInGarage') : owned ? T('carSelect') : T('carBuy', { cost: c.price.toLocaleString() })}
              </button>
            </div>
          </div>
        `;
        div.querySelector('button').addEventListener('click', () => {
          sfx.unlock(); sfx.pickup();
          if (owned) {
            save.currentCar = c.id;
          } else if (save.cash >= c.price) {
            save.cash -= c.price;
            save.ownedCars.push(c.id);
            save.currentCar = c.id;
            save.carUpgrades[c.id] = freshCarUpgrades();
            save.carHpRatio[c.id] = 1.0;
            if (window.Platform) window.Platform.happytime();
          }
          ensureValidTierForCar(); persistSave(); renderGarageUI();
        });
        cg.appendChild(div);
      });
    }

    // =========================================================================
    // 11. INPUTS & EVENT WIRING
    // =========================================================================
    // Auto-detect mobile touchscreens vs desktop mouse/keyboard (safe for CrazyGames QA simulator!)
    const isCoarseOnly = window.matchMedia && window.matchMedia('(pointer: coarse)').matches && !window.matchMedia('(hover: hover)').matches;
    if (isCoarseOnly) document.body.classList.add('touch-ui');
    window.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') document.body.classList.add('touch-ui');
    }, { passive: true });

    const fadePcHint = () => {
      const pill = document.getElementById('pc-controls-pill');
      if (pill && pill.style.opacity !== '0') pill.style.opacity = '0';
    };

    const quickLaunchFromIntro = () => {
      sfx.unlock();
      if (save.round === 1 && !save.champion && getCarHpRatio(save.currentCar) > 0.01) {
        // First-minute CrazyGames onboarding: get the player straight onto the track in 1 click!
        save.selectedTier = 1;
        save.selectedTrack = 'poligono';
        ensureValidTierForCar();
        persistSave();
        startRace();
      } else {
        openRaceSelect();
      }
    };

    canvas.addEventListener('contextmenu', (e) => { if (screenMode === 'race') e.preventDefault(); });
    canvas.addEventListener('pointerdown', (e) => {
      sfx.unlock();
      if (screenMode === 'title') { quickLaunchFromIntro(); return; }
      if (screenMode === 'intro') { if (introT > 4.2) quickLaunchFromIntro(); return; }
      if (screenMode !== 'race') return;
      if (e.pointerType === 'mouse') {
        fadePcHint();
        if (e.button === 2) {
          const pl = racers.find(r => r.isPlayer);
          if (pl) dropMine(pl);
        } else {
          keys.fire = true;
        }
        return;
      }
      if ((save.touchMode || 'buttons') !== 'joystick') return;
      if (e.clientX < window.innerWidth * 0.62 && !touchStick.active) {
        touchStick.active = true; touchStick.id = e.pointerId;
        touchStick.ox = e.clientX; touchStick.oy = e.clientY;
        touchStick.cx = e.clientX; touchStick.cy = e.clientY; touchStick.mag = 0;
        document.getElementById('stick-hint').style.opacity = '0';
        canvas.setPointerCapture(e.pointerId);
      }
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!touchStick.active || e.pointerId !== touchStick.id) return;
      const dx = e.clientX - touchStick.ox, dy = e.clientY - touchStick.oy;
      const maxR = 46, d = Math.hypot(dx, dy), cl = Math.min(maxR, d), ang = Math.atan2(dy, dx);
      touchStick.cx = touchStick.ox + Math.cos(ang) * cl;
      touchStick.cy = touchStick.oy + Math.sin(ang) * cl;
      touchStick.mag = cl / maxR; touchStick.angle = ang;
    });
    const relStick = (e) => {
      if (e.pointerType === 'mouse') keys.fire = false;
      if (touchStick.active && e.pointerId === touchStick.id) { touchStick.active = false; touchStick.id = null; touchStick.mag = 0; }
    };
    canvas.addEventListener('pointerup', relStick);
    canvas.addEventListener('pointercancel', relStick);

    // Slideable ◀ ▶ Steering Rail (left thumb can tap or slide continuously between left & right!)
    const steerRail = document.getElementById('steer-rail');
    const steerLeftBtn = document.getElementById('steer-left-btn');
    const steerRightBtn = document.getElementById('steer-right-btn');
    function updateSteerFromX(clientX) {
      const rect = steerRail.getBoundingClientRect();
      const mid = rect.left + rect.width * 0.5;
      const dir = clientX < mid ? -1 : 1;
      touchBtns.steer = dir;
      steerLeftBtn.classList.toggle('pressed', dir < 0);
      steerRightBtn.classList.toggle('pressed', dir > 0);
    }
    steerRail.addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation(); sfx.unlock();
      touchBtns.steerId = e.pointerId;
      try { steerRail.setPointerCapture(e.pointerId); } catch (_) {}
      updateSteerFromX(e.clientX);
    });
    steerRail.addEventListener('pointermove', (e) => {
      if (touchBtns.steerId !== e.pointerId) return;
      e.preventDefault();
      updateSteerFromX(e.clientX);
    });
    const relSteer = (e) => {
      if (touchBtns.steerId !== e.pointerId) return;
      touchBtns.steerId = null;
      touchBtns.steer = 0;
      steerLeftBtn.classList.remove('pressed');
      steerRightBtn.classList.remove('pressed');
    };
    steerRail.addEventListener('pointerup', relSteer);
    steerRail.addEventListener('pointercancel', relSteer);
    steerRail.addEventListener('lostpointercapture', relSteer);

    // Pointer-captured multitouch hold buttons (finger wiggle never accidentally releases!)
    function bindOrb(id, onDown, onUp) {
      const el = document.getElementById(id);
      let activeId = null;
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation(); sfx.unlock();
        activeId = e.pointerId;
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
        el.classList.add('pressed');
        onDown();
      });
      const up = (e) => {
        if (activeId !== null && e.pointerId !== activeId) return;
        activeId = null;
        el.classList.remove('pressed');
        if (onUp) onUp();
      };
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('lostpointercapture', up);
    }
    bindOrb('btn-gas', () => { touchBtns.gas = true; }, () => { touchBtns.gas = false; });
    bindOrb('btn-brake', () => { touchBtns.brake = true; }, () => { touchBtns.brake = false; });
    bindOrb('btn-fire', () => { touchBtns.fire = true; }, () => { touchBtns.fire = false; });
    bindOrb('btn-nitro', () => { touchBtns.nitro = true; }, () => { touchBtns.nitro = false; });
    bindOrb('btn-mine', () => { const pl = racers.find(r => r.isPlayer); if (pl) dropMine(pl); });

    window.addEventListener('keydown', (e) => {
      sfx.unlock();
      const k = e.key.toLowerCase();
      if ((screenMode === 'title' || screenMode === 'intro') && (k === ' ' || k === 'enter')) { e.preventDefault(); quickLaunchFromIntro(); return; }
      if ((screenMode === 'title' || screenMode === 'intro') && k === 'escape') { openGarage(); return; }
      if (screenMode === 'race' && (k === 'arrowup' || k === 'w' || k === 'arrowleft' || k === 'a' || k === 'arrowright' || k === 'd')) {
        fadePcHint();
      }
      if (k === 'arrowup' || k === 'w') { e.preventDefault(); keys.up = true; }
      if (k === 'arrowdown' || k === 's') { e.preventDefault(); keys.down = true; }
      if (k === 'arrowleft' || k === 'a') { e.preventDefault(); keys.left = true; }
      if (k === 'arrowright' || k === 'd') { e.preventDefault(); keys.right = true; }
      if (k === ' ' || k === 'f' || k === 'j' || k === 'z') { e.preventDefault(); keys.fire = true; }
      if (k === 'shift') { e.preventDefault(); keys.nitro = true; }
      if ((k === 'x' || k === 'e' || k === 'k' || k === 'm') && screenMode === 'race') { const pl = racers.find(r => r.isPlayer); if (pl) dropMine(pl); }
    });
    window.addEventListener('keyup', (e) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w') keys.up = false;
      if (k === 'arrowdown' || k === 's') keys.down = false;
      if (k === 'arrowleft' || k === 'a') keys.left = false;
      if (k === 'arrowright' || k === 'd') keys.right = false;
      if (k === ' ' || k === 'f' || k === 'j' || k === 'z') keys.fire = false;
      if (k === 'shift') keys.nitro = false;
    });

    const watchCinBtn = document.getElementById('btn-watch-cinematic');
    if (watchCinBtn) watchCinBtn.addEventListener('click', () => { sfx.unlock(); startIntro(); });
    document.getElementById('btn-skip-intro').addEventListener('click', () => { sfx.unlock(); startTitleDemo(); });
    document.getElementById('btn-intro-quick-race').addEventListener('click', quickLaunchFromIntro);
    document.getElementById('btn-intro-play-now').addEventListener('click', quickLaunchFromIntro);
    document.getElementById('btn-enter-garage').addEventListener('click', () => { sfx.unlock(); openGarage(); });
    document.getElementById('btn-replay-intro').addEventListener('click', () => { sfx.unlock(); startIntro(); });
    document.getElementById('btn-hero-repair').addEventListener('click', repairCurrentCar);
    document.getElementById('btn-start-race').addEventListener('click', openRaceSelect);
    document.getElementById('btn-rs-back').addEventListener('click', openGarage);
    document.getElementById('btn-rs-action').addEventListener('click', () => {
      if (!lobbyState) return;
      if (lobbyState.missed) simulateMissedRound();
      else if (lobbyState.playerTier !== null) launchFromRaceLobby();
      else if (save.round === 1) joinRaceLobbyTier(1);
    });
    document.getElementById('btn-to-garage').addEventListener('click', () => {
      resetTouchInputs();
      // Persist any damage already taken before abandoning so quitting cannot dodge repair costs
      const pl = racers.find(r => r.isPlayer);
      if (pl && raceState === 'racing') {
        const ratio = pl.destroyed ? 0 : Math.max(0.05, Math.min(1, pl.hp / pl.maxHp));
        save.carHpRatio[save.currentCar] = Math.min(getCarHpRatio(save.currentCar), ratio);
        persistSave();
      }
      openGarage();
    });
    document.getElementById('btn-res-double-ad').addEventListener('click', () => {
      if (lastRaceDoubled || lastRaceRewardCash <= 0 || !window.Platform) return;
      sfx.unlock();
      window.Platform.showRewardedAd({
        label: T('adDoubleLabel'),
        onReward: () => {
          lastRaceDoubled = true;
          const bonus = lastRaceRewardCash;
          save.cash += bonus;
          persistSave();
          sfx.pickup();
          window.Platform.happytime();
          const cur = T('currency');
          document.getElementById('res-total-money').textContent = `+${(bonus * 2).toLocaleString()} ${cur}`;
          document.getElementById('res-double-msg').textContent = T('resDoubleDone', { amt: (bonus * 2).toLocaleString() });
          const btn = document.getElementById('btn-res-double-ad');
          btn.disabled = true;
          btn.classList.add('opacity-50');
          btn.textContent = '✓ ×2';
        },
      });
    });

    document.getElementById('btn-res-garage').addEventListener('click', () => {
      if (window.Platform) window.Platform.maybeShowMidgameAd(() => openGarage());
      else openGarage();
    });
    document.getElementById('btn-res-rematch').addEventListener('click', () => {
      if (window.Platform) window.Platform.maybeShowMidgameAd(() => openRaceSelect());
      else openRaceSelect();
    });
    document.getElementById('btn-vic-ranking').addEventListener('click', () => {
      document.getElementById('victory-modal').classList.add('hidden');
      if (document.getElementById('results-modal').classList.contains('hidden')) {
        openGarage();
        const stBtn = document.querySelector('[data-tab="standings"]');
        if (stBtn) stBtn.click();
      }
    });
    document.getElementById('btn-vic-newgame').addEventListener('click', () => {
      save = defaultSave();
      persistSave();
      document.getElementById('victory-modal').classList.add('hidden');
      openGarage();
    });
    const onLangToggle = () => {
      if (!window.I18N) return;
      sfx.unlock();
      window.I18N.toggle();
      renderGarageUI();
      if (lobbyState && screenMode === 'lobby') renderRaceSelectUI();
      syncTouchControlsUI();
    };
    document.getElementById('btn-intro-lang').addEventListener('click', onLangToggle);
    document.getElementById('btn-garage-lang').addEventListener('click', onLangToggle);

    document.getElementById('btn-touchmode-toggle').addEventListener('click', () => {
      save.touchMode = (save.touchMode || 'buttons') === 'buttons' ? 'joystick' : 'buttons';
      persistSave(); renderGarageUI(); syncTouchControlsUI();
    });
    document.getElementById('btn-autogas-toggle').addEventListener('click', () => {
      save.autoGas = !save.autoGas; persistSave(); renderGarageUI(); syncTouchControlsUI();
    });
    document.getElementById('btn-blood-toggle').addEventListener('click', () => {
      if (window.Platform && window.Platform.COMMERCIAL_SAFE) return;
      save.classicBlood = !save.classicBlood; persistSave(); renderGarageUI();
    });
    document.getElementById('btn-dismiss-portrait').addEventListener('click', () => {
      document.getElementById('portrait-tip').classList.remove('active');
    });
    document.getElementById('btn-reset-career').addEventListener('click', () => { save = defaultSave(); persistSave(); renderGarageUI(); });
    document.getElementById('btn-replay-pts').addEventListener('click', () => { switchResultsTab('ranking'); playResultsPointsAnim(); });
    document.querySelectorAll('[data-restab]').forEach(btn => {
      btn.addEventListener('click', () => switchResultsTab(btn.dataset.restab));
    });

    const syncMusicIcons = () => {
      const on = music.enabled;
      const gBtn = document.getElementById('btn-garage-music');
      const rBtn = document.getElementById('btn-race-music');
      gBtn.textContent = on ? '🎵' : '🔕';
      rBtn.textContent = on ? '🎵' : '🔕';
      gBtn.style.opacity = on ? '1' : '0.55';
      rBtn.style.opacity = on ? '1' : '0.55';
    };
    const toggleMusic = () => {
      sfx.unlock();
      save.musicOn = !music.enabled;
      music.setEnabled(save.musicOn);
      persistSave();
      syncMusicIcons();
    };
    document.getElementById('btn-garage-music').addEventListener('click', toggleMusic);
    document.getElementById('btn-race-music').addEventListener('click', toggleMusic);
    syncMusicIcons();

    // Auto-unlock audio & start soundtrack on first tap/click anywhere
    const firstUnlock = () => { sfx.unlock(); window.removeEventListener('pointerdown', firstUnlock); };
    window.addEventListener('pointerdown', firstUnlock, { passive: true });

    const toggleSound = () => {
      sfx.unlock(); sfx.enabled = !sfx.enabled;
      const ic = sfx.enabled ? '🔊' : '🔇';
      document.getElementById('btn-garage-sound').textContent = ic;
      document.getElementById('btn-race-sound').textContent = ic;
      if (!sfx.enabled) sfx.setEngine(0, 60, false);
    };
    document.getElementById('btn-garage-sound').addEventListener('click', toggleSound);
    document.getElementById('btn-race-sound').addEventListener('click', toggleSound);

    document.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.tab;
        document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('active', b === btn));
        ['upgrades', 'cars', 'standings'].forEach(id => {
          document.getElementById(`tab-${id}`).classList.toggle('hidden', id !== t);
        });
      });
    });

    // Apply auto-detected browser language (EN/ES) across static DOM before starting
    if (window.I18N) window.I18N.applyStaticDOM();

    // Main loop
    let lastNow = performance.now();
    function frame(now) {
      requestAnimationFrame(frame);
      const dt = Math.min(Math.max((now - lastNow) / 1000, 0), 0.05);
      lastNow = now;
      try {
        const { w, h } = ensureCanvasSize();
        if (screenMode === 'intro') updateAndDrawIntro(dt);
        else if (screenMode === 'title' || screenMode === 'race') { stepRace(dt); drawRace(dt); }
        else { ctx.fillStyle = '#0f141d'; ctx.fillRect(0, 0, w, h); }
      } catch (err) {
        console.error('Frame render error:', err);
      }
    }

    startTitleDemo();
    requestAnimationFrame(frame);
  })();
  