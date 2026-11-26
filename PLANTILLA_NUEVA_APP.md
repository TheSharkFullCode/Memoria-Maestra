# 🧱 PLANTILLA PARA CONSTRUIR UNA APP NUEVA

> **Cómo se usa (Oscar):** copia este archivo en la carpeta del proyecto nuevo, rellena **solo la
> sección 1** (lo marcado con `✏️`) y dile a Claude:
> *«Lee PLANTILLA_NUEVA_APP.md entero y construye la app siguiendo todas sus reglas»*.
>
> **Para Claude:** lee este documento **entero** antes de tocar nada. Eres un **desarrollador web
> senior**. Vas a construir tú el proyecto completo. El usuario es **Oscar Rodríguez**; su asistente se
> llama **NEXUS**. Oscar está aprendiendo: el código tiene que quedar **limpio, sin errores y
> documentado** para que él (y otra IA) lo entiendan sin leerlo entero.
>
> Esta plantilla sale de la arquitectura de **«Mi Camino»** (repo `TheSharkFullCode/hecho-con-Angular`),
> que es el **proyecto de referencia**: si dudas de cómo hacer algo, hazlo como allí.

---

## 1. ✏️ La app (lo rellena Oscar)

| Campo | Respuesta |
|---|---|
| **Nombre de la app** | Memoria Maestra |
| **Nombre de la carpeta / repo** | `Memoria-Maestra` (repo `TheSharkFullCode/Memoria-Maestra`) |
| **Framework** | React + Vite (JavaScript) con CSS Modules y tokens de Mi Camino |
| **Qué es, en una frase** | Un Pomodoro que mide a qué dedico cada minuto de estudio, con objetivos semanales, gráficos y un libro de técnicas de memoria |
| **Para quién es** | Para mí y para el portfolio |
| **Problema que resuelve o idea principal** | Medir mi compromiso con el estudio antes de DAW: cuánto estudio, a qué (memorizar, repasar, estudiar, código, inglés), qué días y a qué horas |
| **Argumentos o mensajes clave** (3–5) | Cada tomate es una meta cumplida · Lo que no se mide no se logra · No existe la mala memoria, existe la memoria sin entrenar · Alternar modos; sábado y domingo también cuentan · Frases de Brian Tracy |
| **Tono de los textos** | Cercano, español de España, tuteando |
| **Pantallas o secciones** | Hoy (tomate gigante) → Semana (objetivos) → Estadísticas (gráficos) → Historial → Fichas (Leitner) → Libro (14 capítulos) → Ritual |
| **Datos que maneja** | Tomates con tramos por modo, sesiones de conexión, objetivos, fichas, frases, capítulos |
| **¿Guarda algo?** | `localStorage` |
| **Estilo visual** | Como Mi Camino: fondo blanco, moderno, colorido, con muchas ilustraciones |
| **Colores de marca** | Los de Mi Camino (un color por modo) |
| **Imágenes o ilustraciones** | Las de Mi Camino + nuevas en SVG con el mismo estilo |
| **Despliegue** | Ninguno por ahora (Netlify más adelante) |
| **Fecha límite o versión mínima** | v1 completa el 26/11/2026 |

### Antes de empezar, Claude pregunta UNA sola tanda
Si algo imprescindible de esta tabla está vacío (nombre, qué es o pantallas), pregúntalo **todo junto en
un solo mensaje**. Si un dato no es imprescindible, usa el valor por defecto y deja un comentario
`// TODO Oscar: …` en el código y una tarea en `HOJA_DE_RUTA.md`.

---

## 2. Reglas técnicas OBLIGATORIAS

### 2.1 Angular moderno (por defecto)
- Crear con `ng new <carpeta>` → **CSS, sin SSR, sin herramientas de IA**. Usa la versión de Angular
  instalada (en Mi Camino: **21.2**, sin zone.js, con Vitest).
- **Componentes standalone** (sin `NgModule`).
- **Signals** para el estado: `signal()`, `computed()`, `effect()`, `input()`, `output()`,
  `viewChild()`. Nada de `@Input()` / `@Output()` con decoradores.
- **Control flow nuevo** en las plantillas: `@if`, `@for (…; track …)`, `@switch`, `@defer`. Nada de
  `*ngIf` ni `*ngFor`.
- **`inject()`** en lugar de inyectar por el constructor.
- **`ChangeDetectionStrategy.OnPush`** en **todos** los componentes.
- Rutas con **`loadComponent`** (carga perezosa) y `'**'` → redirige a `''`.
- `provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' }))` en
  `app.config.ts`.
- RxJS → signal con **`toSignal()`**. Intervalos y listeners se limpian con **`DestroyRef`**.
- Imágenes con **`NgOptimizedImage`** (`ngSrc` + `width` + `height` + `alt`; `priority` en la principal).
- Archivos creados con **`ng generate`** y la convención de nombres de la CLI (`hero.ts`, `hero.html`,
  `hero.css`).
- **TypeScript estricto**: nada de `any`. Todos los datos tipados con `interface` o tipos unión.
- Prettier: `printWidth: 100`, `singleQuote: true`, parser `angular` en los `.html`.

### 2.2 Si el framework es React + Vite + Tailwind v4
Se mantiene **la misma arquitectura y las mismas reglas**, con estas equivalencias:

| Angular | React |
|---|---|
| `core/models` | `src/types/` (tipos con JSDoc o TypeScript) |
| `core/data` | `src/data/` |
| `core/services` | `src/hooks/` (custom hooks: `usePasos`, `useContenido`…) o `src/context/` |
| `core/utils` | `src/utils/` |
| `shared/ui` | `src/components/ui/` |
| `layout` | `src/components/layout/` |
| `features/<pantalla>` | `src/features/<pantalla>/` |
| `app.routes.ts` + `loadComponent` | React Router + `lazy()` + `<Suspense>` |
| `signal` / `computed` | `useState` / `useMemo` |
| tokens en `styles/tokens.css` | `@theme` de Tailwind v4 en `src/index.css` |
| `OnPush` | componentes pequeños y `memo` solo cuando haga falta |
| Vitest | Vitest + Testing Library |

### 2.3 Regla de las 50 líneas
- **Ningún archivo** (`.ts`, `.tsx`, `.jsx`, `.html`, `.css`) pasa de **50 líneas**.
- Si algo crece, **se divide** en componentes más pequeños.
- **Cada componente hace UNA sola cosa.**

### 2.4 SOLID (se explica luego en `ARQUITECTURA.md`)
| Principio | Cómo se aplica |
|---|---|
| **S** — Responsabilidad única | Un componente = una sección o una pieza de UI. Los datos van en `data/`, la lógica en servicios, los cálculos en `utils/`. |
| **O** — Abierto/cerrado | Para añadir contenido (una frase, un producto, un paso) se edita **solo** el archivo de datos, sin tocar componentes. |
| **L** — Sustitución de Liskov | Los componentes reutilizables reciben la misma forma de datos (`interface`) y son intercambiables. |
| **I** — Segregación de interfaces | Interfaces pequeñas y concretas, no un «objeto gigante». Se amplían con `extends` solo donde hace falta. |
| **D** — Inversión de dependencias | Los componentes piden los datos a **servicios** con `inject()`; **nunca** importan los arrays de `data/` directamente. |

### 2.5 Calidad (no negociable)
- **Cero errores y cero warnings** en `ng build`.
- **Cero errores** en la consola del navegador.
- **Código muerto prohibido:** si un archivo, import, clase CSS, token, variable o componente no se usa,
  **se elimina**. Se borra también la página de bienvenida del framework.
- `app.spec.ts` actualizado; tests de los servicios y utilidades con lógica. `ng test` no puede fallar.
- **Responsive** (móvil primero): sin scroll horizontal a **375, 768 y 1280 px**.
- **Accesible:** HTML semántico (`header`, `nav`, `main`, `section`, `footer`), enlace «Saltar al
  contenido», `alt` en las imágenes (vacío si es decorativa), foco visible, contraste **AA**,
  navegable con teclado y animaciones desactivadas con `prefers-reduced-motion`.
- **Sin dependencias nuevas** salvo que sean imprescindibles (y se justifican en `ARQUITECTURA.md`).
- **Sin `innerHTML`**: todo se pinta con interpolación `{{ }}`.
- **Sin valores sueltos en el CSS:** colores, espacios, radios, sombras y tamaños de letra, solo con tokens.
- **Sin rutas de imágenes escritas a mano:** las imágenes se piden por nombre a un catálogo tipado.

### 2.6 ⚠️ Trampa con los ejemplos de código
Las plantillas de Angular interpretan `{`, `}` y `@`. Si la app muestra código, se guarda como **string**
en `data/` y se pinta con `<pre><code>{{ ejemplo().codigo }}</code></pre>`.

---

## 3. Estructura de carpetas (la de Mi Camino)

```
<carpeta>/
├── public/
│   ├── ilustraciones/          ← escenas grandes (SVG)
│   │   └── piezas/             ← iconos ilustrados pequeños (SVG, 160×160)
│   └── fotos/LEEME.txt         ← «Oscar: pon aquí tus fotos y dile a Claude que las coloque»
├── docs/
│   ├── LEEME_PRIMERO.md        ← el md de enganche (ver sección 7)
│   ├── ARQUITECTURA.md
│   └── HOJA_DE_RUTA.md
├── README.md
├── PLANTILLA_NUEVA_APP.md      ← este archivo, relleno (el encargo original)
└── src/
    ├── index.html              ← lang="es", <title>, meta description, fuentes
    ├── main.ts
    ├── styles.css              ← SOLO @import de src/styles/ (el orden importa)
    ├── styles/
    │   ├── tokens.css              ← colores, fondos al 12 %, textos AA, degradados
    │   ├── tokens-tipografia.css   ← fuentes y escala tipográfica con clamp()
    │   ├── tokens-medidas.css      ← espacios, radios, bordes, sombras, anchos, duración
    │   ├── colores.css             ← temas por atributo data-color="…"
    │   ├── base.css                ← reset, body, títulos, :focus-visible
    │   ├── utilidades.css          ← .contenedor, .sr-only, .texto-grad…
    │   ├── textos.css · botones.css
    │   └── animaciones.css         ← @keyframes aparecer, flotar + prefers-reduced-motion
    └── app/
        ├── app.ts / app.html / app.css   ← saltar al contenido + cabecera + <main><router-outlet> + pie
        ├── app.config.ts
        ├── app.routes.ts
        ├── app.spec.ts
        ├── core/
        │   ├── models/     ← interfaces (un archivo por modelo)
        │   ├── data/       ← contenido + catálogos de imágenes + pasos.ts
        │   ├── services/   ← exponen los datos y la lógica (con sus .spec.ts)
        │   └── utils/      ← funciones puras (con sus .spec.ts)
        ├── shared/ui/      ← piezas reutilizables y «tontas» (solo input/output)
        ├── layout/         ← cabecera, navegacion, pie
        ├── pages/inicio/   ← portada: solo COMPONE, sin lógica
        └── features/       ← una carpeta por pantalla, con sus subcomponentes dentro
```

### Piezas base que se crean siempre (adaptando nombres y contenido)
| Pieza | Qué hace |
|---|---|
| `core/data/pasos.ts` | **Única fuente de verdad** de las pantallas: `{ ruta, titulo, descripcion, pieza, color }`. De aquí salen el menú, los puntos de progreso, Anterior/Siguiente y las tarjetas de la portada. |
| `core/services/pasos.service.ts` | Convierte los eventos del `Router` en signal con `toSignal()` y calcula `indice`, `pasoActual`, `anterior`, `siguiente`, `total`. |
| `core/services/contenido.service.ts` | Expone los datos a las pantallas. **Si pasa de ~6 propiedades, se parte en un servicio por pantalla.** |
| `core/data/ilustraciones.ts` + `escenas.ts` | Catálogos `nombre → { src, alt }` con un tipo unión (`NombrePieza`, `NombreEscena`): si escribes mal un nombre, TypeScript avisa. |
| `shared/ui/pieza` · `escena` | **Únicos** componentes que pintan imágenes (tamaño `sm/md/lg`, estilo `suelta/burbuja/tarjeta`, `color`, `flotar`, `decorativa`, `prioridad`). |
| `shared/ui/pantalla-paso` | Plantilla común de cada pantalla: antetítulo + título con palabra en degradado + huecos `[ventana-1]` y `[ventana-2]` + navegación. |
| `shared/ui/navegacion-pasos` | «Paso 3 de 9», puntos pulsables, Anterior/Siguiente («Volver al inicio» en el último) y flechas ← → (sin actuar si se está escribiendo en un campo). |
| `shared/ui/pestanas` · `etiqueta` · `barra-progreso` | Pestañas reutilizables, etiquetas de estado y barra con `role="progressbar"`. |
| `layout/cabecera` · `navegacion` · `pie` | Cabecera fija de cristal (`sticky` + `backdrop-filter`), menú con `routerLinkActive`, botón ☰ en móvil; pie con autoría y año calculado. |
| `app.spec.ts` | Comprueba que la app se crea, que se pintan el menú y el pie y que **cada paso de `pasos.ts` tiene su ruta**. |

### Patrón de pantalla (el estilo que le gusta a Oscar)
- **Portada + N pasos**, cada uno en su ruta. Nada de página infinita.
- Cada pantalla tiene **como máximo 2 «ventanas»** (tarjetas grandes) y debe caber en un portátil
  (unos 900 px de alto) **casi sin scroll**.
- **Dos columnas:** texto corto a la izquierda e **ilustración grande** a la derecha. Una palabra clave
  en degradado. Mucho color, pero ordenado. Una pantalla que sea solo texto está mal.
- Transición `aparecer` al entrar en cada pantalla.

---

## 4. Diseño visual por defecto (tokens de Mi Camino)

Si Oscar no dice otra cosa, se usan estos valores. Todos van como **variables CSS** y ningún componente
escribe valores sueltos.

### Colores (`tokens.css`)
| Token | Valor | Uso |
|---|---|---|
| `--fondo` / `--fondo-suave` | `#ffffff` / `#f6f7fb` | Fondo general / tarjetas y secciones alternas |
| `--texto` / `--texto-suave` | `#0b1020` / `#5b6178` | Texto principal / secundario |
| `--linea` | `#e6e8f0` | Bordes |
| `--primario` | `#2f5bff` | Enlaces, botones y foco |
| `--violeta` · `--coral` · `--menta` · `--sol` · `--naranja` · `--rosa` | `#7c3aed` · `#ff5a5f` · `#00c2a8` · `#ffd23f` · `#ff9f1c` · `#e83e8c` | Acentos |
| `--azul-12`, `--violeta-12`… | el color al 12 % | Fondos suaves (burbujas, etiquetas) |
| `--azul-texto`, `--violeta-texto`… | `#1f47d6`, `#6527d1`, `#00695c`, `#a14a00`, `#b0145f` | Texto con contraste AA sobre fondos suaves |
| `--grad-marca` | `linear-gradient(100deg, naranja, coral 45%, rosa 75%, violeta)` | Palabra destacada de los títulos |
| `--grad-frio` | `linear-gradient(135deg, primario, violeta)` | Botones y barras de progreso |
| `--codigo-*` | fondo `#0e1225`, texto `#e6e8f0` + colores de resaltado | Bloques de código (lo único oscuro) |

### Temas por atributo (`colores.css`)
`data-color="azul|violeta|menta|naranja|rosa"` define `--c-suave`, `--c-texto` y `--c-fuerte`. El tipo
`ColorTema` en `core/models/color.ts` tiene exactamente esos 5 nombres.

### Tipografía (`tokens-tipografia.css`)
- Fuentes (Google Fonts en `index.html`): **Space Grotesk** (títulos), **Inter** (texto),
  **JetBrains Mono** (código).
- `--fs-hero: clamp(2.2rem, 4.5vw, 3.6rem)` (solo portada) · `--fs-h2: clamp(1.6rem, 2.6vw, 2.3rem)` ·
  `--fs-h3: clamp(1.1rem, 1.6vw, 1.35rem)` · `--fs-cita: clamp(1.15rem, 1.8vw, 1.5rem)` ·
  `--fs-texto: clamp(1rem, 0.97rem + 0.15vw, 1.075rem)` · `--fs-peque: 0.875rem` ·
  `--ancho-lectura: 65ch`.

### Medidas (`tokens-medidas.css`)
`--esp-1` a `--esp-8` (0.25 · 0.5 · 0.75 · 1 · 1.5 · 2 · 3 · 5 rem) · `--radio-s/m/l/total`
(8px · 14px · 24px · 999px) · `--sombra-1/2` · `--foco: 3px solid var(--primario)` ·
`--desenfoque: blur(12px)` · `--elevar: translateY(-4px)` · `--ancho-max: 76rem` ·
`--alto-cabecera: 4.5rem` · `--duracion: 0.5s`.

### Efectos
Tarjetas que se elevan al pasar el ratón, piezas que flotan, cabecera de cristal y aparición suave.
Todo desactivado con `@media (prefers-reduced-motion: reduce)`.

---

## 5. Orden de trabajo para Claude

1. Leer este documento entero y hacer la **única tanda de preguntas** (sección 1).
2. Revisar el proyecto (`package.json`, `angular.json`, `src/`) y anotar versiones.
3. Limpiar la plantilla de bienvenida.
4. Estilos globales (tokens → base → utilidades → animaciones) y fuentes.
5. **Modelos → datos → servicios** (con tests).
6. Componentes de `shared/ui`.
7. `layout` y rutas (`pasos.ts` + `app.routes.ts`).
8. Cada pantalla de `features/`, **una a una**, con `ng build` después de cada una.
9. Revisión senior (sección 6).
10. Documentación (sección 7), empezando por **`docs/LEEME_PRIMERO.md`**.
11. Commits pequeños y descriptivos en español. **No hacer push sin preguntar a Oscar.**
    Comprobar antes si hay un repo de Git dentro de otro y avisar.
12. Resumen corto para Oscar: qué se ha construido y cómo arrancarlo.

---

## 6. Revisión senior (obligatoria antes de terminar)

- [ ] `ng build` sin errores ni warnings.
- [ ] `ng test` en verde.
- [ ] Consola del navegador limpia en **todas** las pantallas.
- [ ] Ningún archivo de más de 50 líneas. Comprobación:
      `node -e "const fs=require('fs'),p=require('path');(function r(d){for(const f of fs.readdirSync(d)){const x=p.join(d,f);fs.statSync(x).isDirectory()?r(x):(/\.(ts|tsx|jsx|html|css)$/.test(f)&&fs.readFileSync(x,'utf8').split('\n').length>50&&console.log(x))}})('src')"`
- [ ] Sin código muerto: imports, clases CSS, tokens, archivos o variables sin usar.
- [ ] Ningún `any` y ningún valor de color, espacio o tamaño suelto en el CSS.
- [ ] Todos los componentes con `OnPush`, signals y el control flow nuevo.
- [ ] Responsive a 375, 768 y 1280 px; menú móvil probado.
- [ ] Accesibilidad: teclado, foco visible, `alt`, contraste AA, `prefers-reduced-motion`.
- [ ] Navegación: menú, puntos, botones y flechas llevan a su pantalla.
- [ ] La lógica (fechas, cálculos, filtros) está cubierta por tests.

---

## 7. Documentación que se crea SIEMPRE

| Archivo | Para qué |
|---|---|
| **`docs/LEEME_PRIMERO.md`** | **El md de enganche.** Se rellena con la plantilla `PLANTILLA_LEEME_PRIMERO.md`. Es lo **primero** que lee cualquier IA antes de modificar el proyecto: qué es, de qué trata, sus ideas y argumentos, cómo está construido, rutas, variables, datos, reglas y cómo cambiar cada cosa. Tiene que bastar para trabajar **sin leer todo el código** (ahorra tokens). |
| `docs/ARQUITECTURA.md` | Detalle completo: árbol comentado, qué hace cada archivo, modelos campo a campo, servicios (qué exponen y quién los usa), tokens CSS, conceptos del framework explicados fácil con ejemplos del propio proyecto, SOLID con archivos concretos, cómo añadir contenido y mejoras futuras. |
| `docs/HOJA_DE_RUTA.md` | «Para retomar», fases con `[x]` / `[ ]` por versión, registro de avance (fecha · versión · qué se hizo), tareas pendientes de Oscar y mejoras futuras. |
| `README.md` | Qué es, captura, cómo arrancarla (tabla de comandos), tecnologías, enlaces a `docs/`, cómo se navega y «cambios rápidos». Autor: **Oscar Rodríguez**. |

**Regla de mantenimiento:** cada vez que se modifique el proyecto, al terminar se actualizan
`LEEME_PRIMERO.md` (si cambia algo de lo que describe), `ARQUITECTURA.md` y el registro de
`HOJA_DE_RUTA.md`. Una versión grande nueva se encarga con su propio md (`MEJORAS_V2.md`, `V3`…), que
dice qué se mantiene, qué cambia y por qué.

---

## 8. Resultado esperado

Oscar arranca la app y ve algo **moderno, colorido, completo y sin errores**, y el repositorio queda tan
limpio y tan bien documentado que **cualquier IA puede retomarlo leyendo solo `docs/LEEME_PRIMERO.md`**.
