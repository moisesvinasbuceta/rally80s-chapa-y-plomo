// RALLY 80s: STEEL & LEAD — Vehicle Photos, Driver Portraits & Top-Down Sprites
const DR_ASSETS = {
  "seat127": "./assets/seat127.jpg",
  "r4": "./assets/r4.jpg",
  "fiesta": "./assets/fiesta.jpg",
  "taunus": "./assets/taunus.jpg",
  "audi80": "./assets/audi80.jpg",
  "porsche911": "./assets/porsche911.jpg",
  "testarossa": "./assets/testarossa.jpg",
  "portraits": "./assets/portraits.jpg",
  "seat127_dmg": "./assets/seat127_dmg.jpg",
  "r4_dmg": "./assets/r4_dmg.jpg",
  "fiesta_dmg": "./assets/fiesta_dmg.jpg",
  "taunus_dmg": "./assets/taunus_dmg.jpg",
  "audi80_dmg": "./assets/audi80_dmg.jpg",
  "porsche911_dmg": "./assets/porsche911_dmg.jpg",
  "testarossa_dmg": "./assets/testarossa_dmg.jpg"
};

const DR_SPRITES = {
  "seat127": "./assets/sprites/car_seat127.png",
  "r4": "./assets/sprites/car_r4.png",
  "fiesta": "./assets/sprites/car_fiesta.png",
  "taunus": "./assets/sprites/car_taunus.png",
  "audi80": "./assets/sprites/car_audi80.png",
  "porsche911": "./assets/sprites/car_porsche911.png",
  "testarossa": "./assets/sprites/car_testarossa.png",
  "wreck": "./assets/sprites/car_wreck.png",
  "pine": "./assets/sprites/prop_pine.png",
  "olive": "./assets/sprites/prop_olive.png",
  "palm": "./assets/sprites/prop_palm.png",
  "rock": "./assets/sprites/prop_rock.png",
  "cortijo": "./assets/sprites/prop_cortijo.png",
  "warehouse": "./assets/sprites/prop_warehouse.png",
  "barrel": "./assets/sprites/prop_barrel.png"
};

const DR_SPRITE_IMGS = {};
for (const [key, src] of Object.entries(DR_SPRITES)) {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  DR_SPRITE_IMGS[key] = img;
}
window.DR_SPRITE_IMGS = DR_SPRITE_IMGS;
