// =========================================================================
// RALLY 80s — Lightweight EN / ES Internationalization (English default for CrazyGames)
// =========================================================================
(function (global) {
  const LANG_KEY = 'rally80s_lang_v1';

  const STRINGS = {
    es: {
      gameTitle: 'RALLY 80s: CHAPA Y PLOMO',
      gameSubtitle: 'CHAPA Y PLOMO',
      introBadge: 'CAMPEONATO CLÁSICO DE COMBATE',
      introSkip: 'Saltar ⏭',
      introTagline: '7 clásicos europeos · 3 categorías · 16 pilotos · 12 circuitos',
      introPlayNow: '🏁 CORRER YA',
      introEnter: '🔧 ENTRAR AL TALLER',
      introReplay: '↻ Repetir intro',
      introCap1: '«Madrugada en la Nacional IV. Un Brisa XR2 cree que se escapa…»',
      introCap2: '«…pero el Ibérico 127 lleva premio bajo el capó.»',
      introCap3: '«¡FUEGO A DISCRECIÓN! Sin reglas. Solo puntos, créditos y chapa.»',

      garageTitle: 'RALLY 80s · CHAPA Y PLOMO',
      garageHeroChassis: 'CHASIS',
      garageHeroRepair: '🔧 Reparar',
      tabUpgrades: '🔧 Taller / Armas',
      tabCars: '🚗 Concesionario (7)',
      tabStandings: '🏆 Ranking (16)',
      controlsTitle: 'Control móvil y opciones',
      controlsDesc: 'Izq: desliza ◀ ▶ para girar · Der: pedales GAS/FRENO + arco Fuego, Nitro y Mina',
      btnButtonsMode: '🎮 Botones ◀▶',
      btnJoystickMode: '🕹️ Joystick 360°',
      btnAutoGasOn: 'Auto-Gas: ON',
      btnAutoGasOff: 'Auto-Gas: OFF',
      standingsHeader: 'Clasificación general del campeonato · 16 pilotos',
      btnResetCareer: 'Reiniciar campeonato',
      pcControlsHint: 'PC: WASD / Flechas · Espacio Fuego · Shift Nitro · X Mina',
      pcHudPill: '⌨️ WASD / Flechas Conducir · Espacio / Clic Fuego · Shift Nitro · X Mina',
      ctaGoRaces: '🏁 IR A CARRERAS · JORNADA {round}',
      ctaGoRacesDmg: '🏁 IR A CARRERAS · JORNADA {round} ({hp}% HP)',
      ctaRepairFirst: '🔧 REPARAR COCHE PARA CORRER',
      ctaChampion: '👑 CAMPEÓN #1 · VER TROFEO FINAL',
      subtitleRound: 'Jornada {round} · {car} ({year})',
      subtitleChamp: '👑 CAMPEÓN RALLY 80s · {car} ({year})',
      badgeTotaled: '💥 SINIESTRO TOTAL (0%)',
      badgeDamaged: '⚠️ DAÑADO · CHASIS AL {hp}%',
      tallerBanner: 'Piezas instaladas en tu {car} · Cada coche tiene sus propias mejoras independientes (al comprar otro coche empieza de serie en Nv.0).',
      tallerTotaled: '💥 Siniestro total — Chasis al 0%',
      tallerDamaged: '🔧 {car} dañado ({dmg}% avería)',
      tallerRepairCost: 'Reparación Nivel {tier}: {cost} cr',
      tallerClean: '✅ {car} impecable (100% chasis)',
      tallerFullCost: 'Reparación completa N{tier}: {cost} cr',
      btnTowFree: '🔧 Grúa gratis (30%)',
      btnRepairPay: '🔧 Reparar · {cost} cr',
      btnRepairPartial: '🔧 Parcial · {cost} cr',
      btnNoFunds: '🔧 Sin saldo ({cost} cr)',
      btnHeroTow: '🔧 Grúa gratis',
      btnHeroPartial: '🔧 Parcial',
      btnHeroNoFunds: 'Sin saldo',
      btnFreeRepairAd: '🎬 Reparar 100% GRATIS',
      adRepairLabel: 'Reparando chasis al 100% gratis…',
      adDoubleLabel: 'Duplicando premio de la jornada…',
      upgradeMaxed: '✓ AL MÁXIMO',
      upgradeBuy: 'Mejorar · {cost} cr',
      carOwnedActive: 'ACTIVO · {hp}%',
      carOwned: 'TUYO · {hp}%',
      carKo: '💥 KO',
      carUpgradesCount: '{n} mejoras',
      carStock: 'De serie (Nv.0)',
      carInGarage: '✓ En tu garaje',
      carSelect: 'Seleccionar coche',
      carBuy: 'Comprar · {cost} cr',
      winsShort: 'vic.',

      lobbyTitle: '🏁 JORNADA {round} — ELIGE TU CARRERA',
      lobbySubtitle: 'Toca un nivel para inscribirte antes de que los pilotos llenen las 4 plazas de cada parrilla.',
      lobbyR1Banner: '👉 PRIMERA CARRERA: ¡Toca Nivel 1 (izquierda) para salir a pista!',
      lobbyR1Btn: '🏁 ¡CORRER NIVEL 1!',
      lobbyBack: '← Taller',
      lobbyFooterLeft: 'Las otras 2 carreras se corren en paralelo y reparten puntos del campeonato.',
      lobbyJoinedBadge: '✓ Inscrito en N{tier}',
      lobbyNoSeatsBadge: '⛔ 0 plazas libres',
      lobbyFreeSeatsBadge: '{n} plazas libres',
      lobbyMissedBanner: '⛔ ¡TE HAS QUEDADO SIN SITIO! Todas las parrillas de la Jornada {round} están llenas (4/4).',
      lobbyMissedBtn: '📊 Ver Resultados de la Jornada',
      lobbyJoinedBanner: '✅ ¡INSCRITO en {tierName} — {track}! Arrancando parrilla...',
      lobbyLaunchBtn: '🔥 ¡SALIR A PISTA YA!',
      lobbyUnderpowered: '⚠️ Coche inferior',
      lobbyOverpowered: '✓ Coche superior',
      lobbyIdealFit: '✓ Nivel ideal',
      lobbyDriversCount: '{n}/4 pilotos',
      lobbyYouJoined: '★ TÚ (INSCRITO)',
      lobbyFreeSlotTap: 'Plaza libre — pulsa para entrar',
      lobbyWaitingSlot: 'Esperando piloto...',
      lobbyBtnJoined: '✓ INSCRITO EN ESTA CARRERA',
      lobbyBtnFull: '⛔ PARRILLA COMPLETA (4/4)',
      lobbyBtnJoin: '🏁 PARTICIPAR EN {short}',
      lobbyBtnClosed: 'Cerrada',
      wideTag: '· Ancha',
      nightTag: '🌙 Noche',
      dayTag: '☀️ Día',

      hudPos: 'Pos',
      hudLap: 'Vuelta',
      hudTier: 'Nivel',
      hudGarage: 'Garaje',
      hudLeft: 'IZQ',
      hudRight: 'DER',
      hudFire: 'FUEGO',
      hudNitro: 'NITRO',
      hudBrake: 'FRENO',
      hudGas: 'GAS',
      hudAuto: 'AUTO',
      portraitTip: '📱 Gira el móvil en horizontal para jugar como en consola',
      stickHint: '🕹️ Arrastra con el pulgar izquierdo para girar',
      goTxt: '¡YA!',
      kfUnderpowered: '⚠️ {car} es inferior para {tier} — ¡suerte!',
      kfPlayerWrecked: '💥 ¡COCHE DESTROZADO! Eliminado (0 pts)',
      kfRivalWrecked: '💥 ¡{name} DESTROZADO! +{bounty} cr',
      kfRivalBoom: '💥 ¡{name} HA EXPLOTADO!',
      kfKoBonus: '💀 ¡KO TOTAL! BONUS +{amt} cr (50% premio)',
      kfAmmoEmpty: '🔫 ¡SIN BALAS! Recoge cajas amarillas en pista',
      kfSpikeRam: '⚡ ¡EMBESTIDA CON PINCHOS a {name}! (-{dmg} HP)',
      kfBarrelBoom: '🛢️ ¡BIDÓN EXPLOSIVO DETONADO!',

      resTabRanking: '🏆 Ranking General (J.{round})',
      resTabRaces: '🏁 3 Carreras de la Jornada',
      resReplayPts: '🔄 Repetir suma',
      resLiveHint: 'Suma en vivo · N1: +3/+2/+1 · N2: +7/+5/+3 · N3: +10/+7/+5',
      resLiveCol: 'Antes + Jornada = Total',
      resRacesDesc: 'Resultados de las 3 categorías disputadas en esta jornada (las otras 2 se simularon según velocidad de coche, piloto y suerte):',
      resBtnGarage: '🔧 Ir al Taller',
      resBtnNext: '🔥 Siguiente Carrera',
      resBtnNextRound: '🏁 Ir a Jornada {round}',
      resKoBanner: '💀 ¡BONUS EXTERMINIO — TODOS LOS RIVALES DESTRUIDOS!',
      resDoubleBtn: '🎬 ×2 Premio (+{amt} cr)',
      resDoubleDone: '✅ ¡PREMIO DUPLICADO! (+{amt} cr)',
      resYourRace: 'TU CARRERA',
      resSimulated: 'SIMULADA',
      resMissedTitle: '⛔ SIN PLAZA — JORNADA PERDIDA (0 pts)',
      resMissedSub: 'Jornada {round} disputada sin ti · Los 12 pilotos llenaron todas las parrillas',
      resMissedBreak: 'No elegiste nivel a tiempo · Los rivales sumaron puntos en el campeonato',
      resKoTitle: '💀 ¡COCHE DESTROZADO! (+0 pts)',
      resExtermTitle: '💀 ¡EXTERMINIO TOTAL · 1.º! (+{pts} pts)',
      resWinTitle: '🏆 ¡1.º PUESTO! (+{pts} pts)',
      resPosTitle: '🏁 {pos}.º PUESTO (+{pts} pts)',
      resBreak: 'Premio +{prize} · Pista/Bajas +{run}{ko}',
      resBreakKo: ' · Exterminio +{amt}',

      vicBadge: '👑 FIN DEL CAMPEONATO · #1 ABSOLUTO',
      vicTitle: '¡CAMPEÓN RALLY 80s!',
      vicSubtitle: 'Has derrotado a EL ADVERSARIO y conquistado el 1.º puesto.',
      vicBody: 'Arrancaste último en la tabla con un hierro de barrio y has llegado a la cima de <strong>RALLY 80s: CHAPA Y PLOMO</strong>. La leyenda del asfalto y la grava ya tiene nuevo rey.',
      vicPts: 'Puntos',
      vicRounds: 'Jornadas',
      vicWins: 'Victorias',
      vicBtnRanking: '🏆 Ver Ranking Final',
      vicBtnNew: '🔥 Nuevo Campeonato',

      tier1Name: 'Nivel 1 · Popular',
      tier2Name: 'Nivel 2 · Turismos',
      tier3Name: 'Nivel 3 · Superdeportivos',
      tierShortPrefix: 'N',
      levelWord: 'Nivel',

      carTaglines: {
        seat127: 'Tu primer hierro. Ideal en Nivel 1, pero sin opciones ante coches mayores.',
        r4: 'Indestructible en tierra de Nivel 1. Suspensión eterna y gran aguante.',
        fiesta: 'El rey de Nivel 1 y puente hacia Nivel 2 con mejoras a tope.',
        taunus: 'Tanque de Nivel 2. Mucho motor y chapa dura para sacar rivales de pista.',
        audi80: 'Tracción total imparable en Nivel 2 y listo para dar guerra en Nivel 3.',
        porsche911: 'Alerón trasero y patada brutal de Nivel 3. Derrapes de infarto.',
        testarossa: 'La joya definitiva de los 80. 12 cilindros y rey absoluto de Nivel 3.',
      },
      upgrades: {
        engine: ['Motor / Carburación', '+7% velocidad punta y aceleración'],
        tires:  ['Neumáticos Rally', '+12% agarre y control en derrape'],
        armor:  ['Chasis Reforzado', '+28% resistencia a balas y choques'],
        gun:    ['Ametralladora Capó', '+25% daño y +8 balas máximas'],
        bumper: ['Parachoques Pinchos', 'Doble daño al embestir rivales'],
        mines:  ['Cargador de Minas', '+1 mina extra por carrera'],
      },
      trackBadges: {
        poligono: 'ASFALTO NOCTURNO',
        monegros: 'TIERRA SUELTA',
        mancha: 'MIXTO RURAL',
        vigo: 'PUERTO NOCTURNO',
        despenaperros: 'MIXTO MONTAÑA',
        fito: 'ASFALTO VERDE',
        montjuic: 'URBANO RÁPIDO',
        alentejo: 'TIERRA PORTUGUESA',
        jarama: 'GP ANCHO ASFALTO',
        costasol: 'AUTOVÍA 300 KM/H',
        pirineos: 'MONTAÑA ANCHA',
        estoril: 'ÉLITE GP ANCHO',
      },
      crowdDuck: ['¡AGÁCHATE!', '¡CUIDAO!', '¡AY MADRE!'],
      crowdPanic: ['¡OJO!', '¡APARTA!', '¡QUE ME LLEVA!', '¡DALE GAS!', '¡OLE!'],
      currency: 'cr',
      playerName: 'TÚ (Santi)',
      playerHudName: 'TÚ',
    },

    en: {
      gameTitle: 'RALLY 80s: STEEL & LEAD',
      gameSubtitle: 'STEEL & LEAD',
      introBadge: 'CLASSIC COMBAT CHAMPIONSHIP',
      introSkip: 'Skip ⏭',
      introTagline: '7 Euro classics · 3 tiers · 16 drivers · 12 circuits',
      introPlayNow: '🏁 RACE NOW',
      introEnter: '🔧 GARAGE',
      introReplay: '↻ Replay Intro',
      introCap1: '“Midnight on Highway IV. A Brisa XR2 thinks it can outrun you…”',
      introCap2: '“…but your Ibérico 127 packs a surprise under the hood.”',
      introCap3: '“OPEN FIRE! No rules. Just points, credits, and twisted steel.”',

      garageTitle: 'RALLY 80s · STEEL & LEAD',
      garageHeroChassis: 'CHASSIS',
      garageHeroRepair: '🔧 Repair',
      tabUpgrades: '🔧 Garage / Arms',
      tabCars: '🚗 Dealership (7)',
      tabStandings: '🏆 Standings (16)',
      controlsTitle: 'Mobile Controls & Options',
      controlsDesc: 'Left: slide ◀ ▶ to steer · Right: GAS/BRAKE pedals + Fire, Nitro & Mine arc',
      btnButtonsMode: '🎮 ◀▶ Buttons',
      btnJoystickMode: '🕹️ 360° Joystick',
      btnAutoGasOn: 'Auto-Gas: ON',
      btnAutoGasOff: 'Auto-Gas: OFF',
      standingsHeader: 'Overall Championship Standings · 16 Drivers',
      btnResetCareer: 'Reset Career',
      pcControlsHint: 'PC: WASD / Arrows · Space Fire · Shift Nitro · X Mine',
      pcHudPill: '⌨️ WASD / Arrows Drive · Space / Click Fire · Shift Nitro · X Mine',
      ctaGoRaces: '🏁 GO TO RACES · ROUND {round}',
      ctaGoRacesDmg: '🏁 GO TO RACES · ROUND {round} ({hp}% HP)',
      ctaRepairFirst: '🔧 REPAIR CAR TO RACE',
      ctaChampion: '👑 #1 CHAMPION · VIEW TROPHY',
      subtitleRound: 'Round {round} · {car} ({year})',
      subtitleChamp: '👑 RALLY 80s CHAMPION · {car} ({year})',
      badgeTotaled: '💥 TOTALED (0%)',
      badgeDamaged: '⚠️ DAMAGED · CHASSIS {hp}%',
      tallerBanner: 'Parts installed on your {car} · Each car has independent upgrades (newly bought cars start stock at Lv.0).',
      tallerTotaled: '💥 Totaled — Chassis at 0%',
      tallerDamaged: '🔧 {car} damaged ({dmg}% wear)',
      tallerRepairCost: 'Tier {tier} Repair: {cost} cr',
      tallerClean: '✅ {car} mint condition (100% chassis)',
      tallerFullCost: 'Full T{tier} repair: {cost} cr',
      btnTowFree: '🔧 Free Tow (30%)',
      btnRepairPay: '🔧 Repair · {cost} cr',
      btnRepairPartial: '🔧 Partial · {cost} cr',
      btnNoFunds: '🔧 Low funds ({cost} cr)',
      btnHeroTow: '🔧 Free Tow',
      btnHeroPartial: '🔧 Partial',
      btnHeroNoFunds: 'No funds',
      btnFreeRepairAd: '🎬 Free 100% Repair (Ad)',
      adRepairLabel: 'Restoring chassis to 100% for free…',
      adDoubleLabel: 'Doubling your race payout…',
      upgradeMaxed: '✓ MAXED OUT',
      upgradeBuy: 'Upgrade · {cost} cr',
      carOwnedActive: 'ACTIVE · {hp}%',
      carOwned: 'OWNED · {hp}%',
      carKo: '💥 KO',
      carUpgradesCount: '{n} upgrades',
      carStock: 'Stock (Lv.0)',
      carInGarage: '✓ In your garage',
      carSelect: 'Select Car',
      carBuy: 'Buy · {cost} cr',
      winsShort: 'wins',

      lobbyTitle: '🏁 ROUND {round} — PICK YOUR RACE',
      lobbySubtitle: 'Tap a tier to join before rival drivers fill all 4 grid spots in each race.',
      lobbyR1Banner: '👉 FIRST RACE: Tap Tier 1 (left) to hit the track right away!',
      lobbyR1Btn: '🏁 START TIER 1!',
      lobbyBack: '← Garage',
      lobbyFooterLeft: 'The other 2 tiers run in parallel and award championship points.',
      lobbyJoinedBadge: '✓ Joined T{tier}',
      lobbyNoSeatsBadge: '⛔ 0 spots left',
      lobbyFreeSeatsBadge: '{n} spots left',
      lobbyMissedBanner: '⛔ NO SPOTS LEFT! All grids for Round {round} are full (4/4).',
      lobbyMissedBtn: '📊 View Round Results',
      lobbyJoinedBanner: '✅ JOINED {tierName} — {track}! Starting grid...',
      lobbyLaunchBtn: '🔥 HIT THE TRACK NOW!',
      lobbyUnderpowered: '⚠️ Underpowered car',
      lobbyOverpowered: '✓ Overpowered car',
      lobbyIdealFit: '✓ Ideal tier',
      lobbyDriversCount: '{n}/4 drivers',
      lobbyYouJoined: '★ YOU (ENTERED)',
      lobbyFreeSlotTap: 'Open spot — tap to enter',
      lobbyWaitingSlot: 'Waiting for driver...',
      lobbyBtnJoined: '✓ ENTERED IN THIS RACE',
      lobbyBtnFull: '⛔ GRID FULL (4/4)',
      lobbyBtnJoin: '🏁 ENTER {short}',
      lobbyBtnClosed: 'Closed',
      wideTag: '· Wide',
      nightTag: '🌙 Night',
      dayTag: '☀️ Day',

      hudPos: 'Pos',
      hudLap: 'Lap',
      hudTier: 'Tier',
      hudGarage: 'Garage',
      hudLeft: 'LEFT',
      hudRight: 'RIGHT',
      hudFire: 'FIRE',
      hudNitro: 'NITRO',
      hudBrake: 'BRAKE',
      hudGas: 'GAS',
      hudAuto: 'AUTO',
      portraitTip: '📱 Rotate phone to landscape for console-style controls',
      stickHint: '🕹️ Drag with left thumb to steer',
      goTxt: 'GO!',
      kfUnderpowered: '⚠️ {car} is underpowered for {tier} — good luck!',
      kfPlayerWrecked: '💥 CAR DESTROYED! Knocked out (0 pts)',
      kfRivalWrecked: '💥 {name} WRECKED! +{bounty} cr',
      kfRivalBoom: '💥 {name} BLEW UP!',
      kfKoBonus: '💀 TOTAL WIPEOUT! +{amt} cr BONUS (50% prize)',
      kfAmmoEmpty: '🔫 OUT OF AMMO! Grab yellow crates on track',
      kfSpikeRam: '⚡ SPIKED RAM on {name}! (-{dmg} HP)',
      kfBarrelBoom: '🛢️ EXPLOSIVE BARREL DETONATED!',

      resTabRanking: '🏆 Standings (R.{round})',
      resTabRaces: '🏁 3 Round Races',
      resReplayPts: '🔄 Replay sum',
      resLiveHint: 'Live tally · T1: +3/+2/+1 · T2: +7/+5/+3 · T3: +10/+7/+5',
      resLiveCol: 'Prev + Round = Total',
      resRacesDesc: 'Results from all 3 tiers raced this round (the other 2 tiers were simulated by car speed, skill & luck):',
      resBtnGarage: '🔧 Go to Garage',
      resBtnNext: '🔥 Next Race',
      resBtnNextRound: '🏁 Go to Round {round}',
      resKoBanner: '💀 WIPEOUT BONUS — ALL RIVALS DESTROYED!',
      resDoubleBtn: '🎬 2× Reward (+{amt} cr)',
      resDoubleDone: '✅ REWARD DOUBLED! (+{amt} cr)',
      resYourRace: 'YOUR RACE',
      resSimulated: 'SIMULATED',
      resMissedTitle: '⛔ NO SPOT — MISSED ROUND (0 pts)',
      resMissedSub: 'Round {round} ran without you · All 12 drivers filled every grid',
      resMissedBreak: 'You did not join in time · Rivals scored championship points',
      resKoTitle: '💀 CAR WRECKED! (+0 pts)',
      resExtermTitle: '💀 TOTAL WIPEOUT · 1st! (+{pts} pts)',
      resWinTitle: '🏆 1ST PLACE! (+{pts} pts)',
      resPosTitle: '🏁 #{pos} PLACE (+{pts} pts)',
      resBreak: 'Prize +{prize} · Track/KOs +{run}{ko}',
      resBreakKo: ' · Wipeout +{amt}',

      vicBadge: '👑 CHAMPIONSHIP FINALE · #1 OVERALL',
      vicTitle: 'RALLY 80s CHAMPION!',
      vicSubtitle: 'You defeated THE ADVERSARY and claimed #1 overall.',
      vicBody: 'You started dead last in a beat-up hatchback and climbed to the top of <strong>RALLY 80s: STEEL & LEAD</strong>. The asphalt and gravel have a new king.',
      vicPts: 'Points',
      vicRounds: 'Rounds',
      vicWins: 'Wins',
      vicBtnRanking: '🏆 Final Standings',
      vicBtnNew: '🔥 New Championship',

      tier1Name: 'Tier 1 · Street',
      tier2Name: 'Tier 2 · Touring',
      tier3Name: 'Tier 3 · Supercars',
      tierShortPrefix: 'T',
      levelWord: 'Tier',

      carTaglines: {
        seat127: 'Your first beater. Great in Tier 1, outclassed by heavier iron.',
        r4: 'Unbreakable on Tier 1 gravel. Soft suspension and rugged chassis.',
        fiesta: 'King of Tier 1 and your upgraded bridge into Tier 2.',
        taunus: 'Tier 2 brawler. Heavy steel built to ram rivals off the road.',
        audi80: 'AWD grip monster in Tier 2 and a feisty contender in Tier 3.',
        porsche911: 'Whale-tail turbo punch for Tier 3. Razor-sharp drifts.',
        testarossa: 'Ultimate 1980s icon. Flat-12 power and undisputed Tier 3 king.',
      },
      upgrades: {
        engine: ['Engine / Carburetor', '+7% top speed & acceleration'],
        tires:  ['Rally Tires', '+12% grip & drift control'],
        armor:  ['Reinforced Chassis', '+28% bullet & crash armor'],
        gun:    ['Hood Machine Gun', '+25% damage & +10 max ammo'],
        bumper: ['Spiked Bumper', '2× ramming damage to rivals'],
        mines:  ['Mine Rack', '+1 extra mine per race'],
      },
      trackBadges: {
        poligono: 'NIGHT ASPHALT',
        monegros: 'LOOSE GRAVEL',
        mancha: 'RURAL MIX',
        vigo: 'NIGHT HARBOR',
        despenaperros: 'MOUNTAIN MIX',
        fito: 'GREEN ASPHALT',
        montjuic: 'FAST STREET',
        alentejo: 'IBERIAN DIRT',
        jarama: 'WIDE GP ASPHALT',
        costasol: '300 KM/H HIGHWAY',
        pirineos: 'WIDE MOUNTAIN',
        estoril: 'WIDE GP ELITE',
      },
      crowdDuck: ['DUCK!', 'WATCH OUT!', 'YIKES!'],
      crowdPanic: ['WATCH OUT!', 'MOVE!', 'WHOA!', 'GAS IT!', 'YEAH!'],
      currency: 'cr',
      playerName: 'YOU (Santi)',
      playerHudName: 'YOU',
    },
  };

  // CrazyGames requirement: Default language is always English unless player explicitly switched to ES
  function detectLang() {
    try {
      const saved = global.localStorage.getItem(LANG_KEY);
      if (saved === 'es' || saved === 'en') return saved;
    } catch (_) {}
    return 'en';
  }

  let currentLang = detectLang();

  const I18N = {
    get lang() { return currentLang; },
    setLang(next) {
      currentLang = (next === 'es') ? 'es' : 'en';
      try { global.localStorage.setItem(LANG_KEY, currentLang); } catch (_) {}
      document.documentElement.lang = currentLang;
      document.title = `${STRINGS[currentLang].gameTitle} — ${STRINGS[currentLang].introBadge}`;
      this.applyStaticDOM();
    },
    toggle() {
      this.setLang(currentLang === 'es' ? 'en' : 'es');
      return currentLang;
    },
    t(key, vars) {
      const dict = STRINGS[currentLang] || STRINGS.en;
      let str = dict[key] !== undefined ? dict[key] : (STRINGS.en[key] || key);
      if (vars && typeof str === 'string') {
        for (const [k, v] of Object.entries(vars)) {
          str = str.replaceAll(`{${k}}`, String(v));
        }
      }
      return str;
    },
    carTagline(carId) {
      const dict = STRINGS[currentLang] || STRINGS.en;
      return (dict.carTaglines && dict.carTaglines[carId]) || '';
    },
    tierName(tNum) {
      return this.t(`tier${tNum}Name`);
    },
    tierShort(tNum) {
      return `${this.t('tierShortPrefix')}${tNum}`;
    },
    upgradeInfo(id) {
      const dict = STRINGS[currentLang] || STRINGS.en;
      const pair = (dict.upgrades && dict.upgrades[id]) || [id, ''];
      return { name: pair[0], desc: pair[1] };
    },
    trackBadge(trackId, fallback = '') {
      const dict = STRINGS[currentLang] || STRINGS.en;
      return (dict.trackBadges && dict.trackBadges[trackId]) || fallback;
    },
    crowdList(key) {
      const dict = STRINGS[currentLang] || STRINGS.en;
      return dict[key] || STRINGS.en[key] || ['!'];
    },
    applyStaticDOM() {
      document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (key) el.textContent = this.t(key);
      });
      document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (key) el.innerHTML = this.t(key);
      });
      document.querySelectorAll('.lang-toggle-btn').forEach((btn) => {
        btn.textContent = currentLang === 'es' ? '🌐 ES' : '🌐 EN';
      });
    },
  };

  global.I18N = I18N;
})(window);
