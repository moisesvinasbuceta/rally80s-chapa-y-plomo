# RALLY 80s: CHAPA Y PLOMO

Juego arcade 2.5D de **rally y combate vehicular ochentero** inspirado en los clásicos de vista cenital de los 90 (*Death Rally*), diseñado desde el primer día para **móvil y escritorio**, **100 % offline (PWA)** y sin motores ni dependencias pesadas en runtime.

> **Jugar online (GitHub Pages):** https://moisesvinasbuceta.github.io/rally80s-chapa-y-plomo/

---

## Características

- **7 vehículos clásicos** repartidos en 3 categorías de potencia (Nivel 1 Popular, Nivel 2 Intermedio, Nivel 3 Leyenda), con **fotografías de garaje en estado impecable y dañado**, mejoras independientes por coche y reparación de chasis obligatoria.
- **12 circuitos artesanales 2.5D** (4 por categoría: asfalto, grava, polígonos nocturnos, puerto, montaña, costa y circuito rápido) con texturas procedurales, pianos en curva, gradas, molinos y pórticos de salida.
- **Parrillas en vivo de 3 categorías**: al salir del taller se sortea un circuito por nivel y los 12 asientos se van llenando en tiempo real con los pilotos del campeonato; si tardas demasiado en elegir, pierdes la jornada.
- **Campeonato completo de 16 pilotos** con simulación paralela de las otras 2 categorías, tabla clasificatoria animada y trofeo final al derrotar al #1.
- **Combate vehicular y físicas sólidas**: choques chapa contra chapa con coste real de reparación, parachoques de pinchos, ametralladora con munición limitada, minas y nitro.
- **Audio 100 % procedural (Web Audio API)**:
  - Motor de combustión física personalizado para cada coche (cilindros, caja de 5 marchas, turbo, petardeo de escape y derrape).
  - Banda sonora original de 3 temas (*Carrera*, *Garaje*, *Intro/Victoria*).
- **Estética industrial metálica años 80** y **PWA instalable** en Android/iOS.

---

## Controles

- **Móvil / Táctil**: joystick virtual con el pulgar izquierdo + botones de cabina **FUEGO**, **NITRO** y **MINA** a la derecha (opcional `Auto-Gas` en el taller).
- **Teclado**:
  - `WASD` o `Flechas`: acelerar, frenar y girar
  - `Espacio`: disparar
  - `Shift`: nitro
  - `M` / `E`: soltar mina

---

## Estructura del proyecto

```text
.
├── index.html              # Entrada HTML + registro PWA
├── manifest.webmanifest    # Manifiesto PWA (pantalla completa móvil)
├── sw.js                   # Service Worker (caché offline)
├── src/
│   ├── assets.js           # Mapa de imágenes de coches y retratos
│   └── game.js             # Motor 2.5D, físicas, IA, audio y UI
├── styles/
│   ├── input.css           # Directivas Tailwind + tema metálico años 80
│   └── app.css             # CSS compilado y minificado (sin CDNs)
└── assets/                 # 15 imágenes (coches sanos/dañados + retratos) + icono SVG
```

---

## Desarrollo local

No requiere servidor de compilación para jugar (basta con abrirlo mediante cualquier servidor estático local):

```bash
# Servidor local rápido (o con Python: python3 -m http.server 8080)
npm run dev

# Recompilar styles/app.css tras cambiar clases Tailwind o styles/input.css
npm install
npm run build:css

# Verificar sintaxis JS
npm run verify
```

---

## Hoja de ruta sugerida

1. **Web / PWA (listo)**: Desplegado en GitHub Pages, jugable e instalable en móvil sin tiendas.
2. **Validación en itch.io**: Subir paquete ZIP estático para recoger feedback y métricas de retención.
3. **Versión comercial (CrazyGames / Google Play Android)**:
   - Internacionalización `ES / EN`.
   - Renombrado libre de marcas registradas para tiendas y portales.
   - Integración de anuncios voluntarios (*Rewarded Ads*: reparación gratis o bonus de pesetas) vía CrazyGames SDK y/o Capacitor + AdMob.
