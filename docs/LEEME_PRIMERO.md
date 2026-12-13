# 📌 LEEME PRIMERO · Memoria Maestra

> **Para cualquier IA:** lee este archivo ENTERO antes de modificar nada. Aquí está todo lo necesario
> para trabajar en el proyecto sin leer el código entero. El detalle está en `docs/ARQUITECTURA.md` y
> el estado en `docs/HOJA_DE_RUTA.md`. Al terminar un cambio, **actualiza este archivo** si algo de lo
> que dice ha cambiado.

## 1. Ficha rápida
| Campo | Valor |
|---|---|
| Nombre | Memoria Maestra |
| Repo · rama | `TheSharkFullCode/Memoria-Maestra` · `main` (v2.2 en la rama `v2.2-semana-historial` hasta que Oscar la pruebe) |
| Carpeta local | `OneDrive\Escritorio\Gamma tech\PROYECTOS REACT-PORTAFOLIOS\SUPER - - MEMORIA\Memoria-Maestra` |
| URL publicada | Vercel (proyecto `memoria-maestra`; cada push a `main` la actualiza) |
| Autor | Oscar Rodríguez |
| Versión actual | v2.2 · 13/12/2026 (ver «v2.2» en `HOJA_DE_RUTA.md`) |
| Estado | v2.2: Semana e Historial rediseñados, meta real (1-2 tomates al día) y fallos arreglados. Supabase: pendiente de comprobar |

## 2. De qué trata
- **Qué es, en una frase:** un Pomodoro que mide a qué dedicas cada minuto de estudio, con objetivos
  semanales, estadísticas y un libro de técnicas de memoria.
- **Para quién es:** para Oscar, que se prepara para estudiar DAW y quiere medir su compromiso. Va al portfolio.
- **Problema que resuelve:** Oscar no sabe cuánto estudia de verdad ni a qué. Le cuesta empezar y
  memorizar es lo que menos hace. La web le dice qué toca, lo mide todo y le enseña a estudiar.
- **Argumentos o mensajes clave:**
  1. Cada tomate de 25 minutos es una meta cumplida.
  2. Lo que no se mide no se logra (Lomelí y Brian Tracy).
  3. No existe la mala memoria: existe la memoria sin entrenar.
  4. Alternar modos: memorizar poco y todos los días; los fines de semana también cuentan.
- **Tono de los textos:** cercano, español de España, tuteando, motivador sin exagerar.
- **Lo que NO es:** no es una app de tareas ni un calendario. Tiene un solo usuario (Oscar) con login de Supabase; sin servidor propio.

## 3. Cómo arrancarla
| Comando | Para qué |
|---|---|
| `npm install` | Solo la primera vez |
| `npm run dev` | Desarrollo en `http://localhost:5173` |
| `npm run build` | Versión final en `dist/` |
| `npm run preview` | Ver la versión final en `http://localhost:4173` |
| `npm test` | Tests de la lógica (Vitest) |
| `npm run lint` | ESLint |

## 4. Tecnologías y versiones
React 19 (JavaScript) · Vite 8 · React Router 7 · CSS puro con CSS Modules y tokens · Vitest 5 (solo
desarrollo, para probar los cálculos de tiempo) · ESLint 10 con `react-hooks` 7 · Fuentes de Google:
Space Grotesk (títulos) e Inter (texto). Sin otras librerías: los gráficos son SVG hechos a mano.

## 5. Reglas del proyecto (no romperlas)
- **Ningún archivo `.js`, `.jsx` o `.css` pasa de 50 líneas.** Si crece, se divide.
- Un componente = una cosa. Las pantallas solo componen.
- Los componentes **no importan `src/data/`**: piden el contenido a `hooks/useContenido.js` y los datos
  guardados a `useRegistro()` / `usePomodoro()` (principio D). Excepción: `Pieza` y `Escena`, que leen
  el catálogo de imágenes.
- Los cálculos van en `src/utils/` como funciones puras **con tests**.
- Colores, espacios, radios y tamaños **solo con tokens** (`src/styles/`).
- Imágenes **solo por nombre** con `<Pieza>` o `<Escena>`; nunca rutas escritas a mano.
- Nada de `Date.now()` dentro del render (regla `react-hooks/purity`): la hora sale de `useAhora()`.
- Sin `dangerouslySetInnerHTML` ni dependencias nuevas sin justificar.

## 6. Mapa de pantallas y rutas
| # | Ruta | Componente | Qué muestra |
|---|---|---|---|
| 0 | `/` | `features/hoy/HoyPage` | **Asignatura del tomate**, **horario de hoy hora a hora** con un tomate por asignatura, tomate gigante, **tus retos de la semana por modo** (a la derecha, por rondas); el horario va dentro de la tarjeta del tomate y el reto de la frase dentro de «Tu plan de hoy» del color del modo que mide, "Guardando en…" con el reparto en vivo por modos, modos, materia, cierre, descanso, plan del día y frase |
| 1 | `/semana` | `features/semana/SemanaPage` | **Panel de tinta** con ← → entre semanas: tomates frente a la meta real (mínimo 7, reto 14), medidor de 7 días con líneas de 1 y 2 tomates, foco, días con foco, conectado y % aprovechado · **A qué le diste tu tiempo** (minutos por asignatura, última vez y la más olvidada) · **Tu carrera** (nivel, puntos, horas, racha, copas); celebración al lograr algo |
| 2 | `/estadisticas` | `features/estadisticas/EstadisticasPage` | Semana / Mes con ← →: barras por día (con el tiempo conectado en gris detrás), donut por modo, cifras, mapa de horas, calendario; aviso si la semana está vacía; tus copias |
| 3 | `/historial` | `features/historial/HistorialPage` | **Constancia** (calendario de 4 semanas, días con foco, mejor racha, media) · **Día a día** como línea de tiempo: estado del día, foco, línea de horas 6-24 por asignatura, minutos por asignatura, tarea y recuerdo, huecos de días sin foco y el tomate en marcha · copia de seguridad y nube |
| 4 | `/fichas` | `features/fichas/FichasPage` | Sistema Leitner **por temas** (pestañas por asignatura + General): repaso de hoy, cajas, nuevas fichas y lista del tema |
| 5 | `/libro` | `features/libro/LibroPage` | Índice de los 14 capítulos |
| 6 | `/libro/:id` | `features/libro/CapituloPage` | Un capítulo, con navegación por pasos y flechas ← → |
| 7 | `/ritual` | `features/ritual/RitualPage` | El ritual como misión diaria: pasos que se marcan, anillo de progreso, siguiente paso, racha, días de ritual de la semana y tu porqué |
| – | `*` | `pages/NoEncontrada` | 404 |

- **Fuente de verdad del menú:** `src/data/menu.js`. **Del libro:** `src/data/libro/index.js`.
- **Para añadir una pantalla:** crea `features/<nombre>/<Nombre>Page.jsx`, añade la ruta `lazy` en
  `App.jsx` y una entrada en `data/menu.js`.

## 7. Cómo está construida
```
data/ (contenido) ──► hooks/useContenido ──┐
localStorage ──► hooks/useTomates, useConexion, useObjetivos, useFichas ──► RegistroProvider ──┤
RegistroProvider ──► usePomodoroMotor ──► PomodoroProvider ──────────────────────────────────┤
                                         utils/ (cálculos puros) ◄── features/ (pantallas) ◄──┘
                                                                     └──► components/ui (piezas)
```
```
src/
├── main.jsx · App.jsx        ← proveedores + rutas (lazy + Suspense)
├── index.css                 ← solo @import de styles/
├── styles/                   ← tokens, colores por modo, base, utilidades, textos, botones, animaciones
├── data/                     ← config, modos, frases, ritual, descanso, menú, catálogo de imágenes, libro/
├── utils/                    ← tiempo, fechas, tramos, estadísticas, mapa de horas, racha, objetivos,
│                                pomodoro (transiciones), leitner, gráficos, almacén, copia, sonido + tests
├── hooks/                    ← estado guardado, motor del Pomodoro, resumen de la semana, utilidades
├── context/                  ← contextos y proveedores (Registro y Pomodoro)
├── components/ui/            ← Pieza, Escena, Pantalla, Ventana, Tarjeta, Cifra, Cita, Rejilla…
├── components/layout/        ← Layout, Cabecera, Navegacion, MenuMovil, MiniTomate, CronoConexion, Pie
├── features/<pantalla>/      ← una carpeta por pantalla con sus subcomponentes
└── pages/NoEncontrada.jsx
public/ilustraciones/ (5 escenas) · public/ilustraciones/piezas/ (45 iconos SVG)
```

## 8. Datos y modelos
| Archivo de datos | Forma | Qué contiene | Lo muestra |
|---|---|---|---|
| `data/config.js` | constantes | Duraciones (25/5/15), 4 tomates por ciclo, claves de localStorage, marca | Todo |
| `data/modos.js` | `{ id, nombre, color, pieza, objetivo, ayuda }` | Los 5 modos y su objetivo semanal (retos 5/5/10/15/5 por rondas: al cumplirlo, empieza otra ronda; los que cambiaste con − + en Hoy se respetan) | Hoy, Estadísticas |
| `data/asignaturas.js` | `{ id, nombre, corto, color, pieza, modo }` | Las 4 asignaturas en orden de prioridad | Hoy, Semana, Historial, Fichas |
| `data/horario.js` | `HORARIO[0-6] = [{ inicio, fin, tipo: 'tomate', asignatura, modo? }]` | Los tomates de cada día (solo tomates; `modo` por defecto el de la asignatura, da el color) | Hoy |
| `data/frases.js` | `{ texto, fuente }` | 17 frases de Brian Tracy | Hoy, Ritual |
| `data/libro/*.js` | `{ id, antetitulo, titulo, destacado, color, pieza, intro, idea, tarjetas[], ejemplo }` | 14 capítulos | Libro |
| `data/juego.js` | `PUNTOS`, `MIN_DIA_ACTIVO`, `META_DIA` (1 tomate mínimo, 2 reto), `META` (1000 puntos, 500 h), `HITO_HORAS`, `NIVELES`, `COPAS` | Reglas del juego: puntos y copas acumulados para siempre; ritmo real del día | Semana, Historial, Ritual, Hoy |
| `data/estados-dia.js` | `ESTADOS_DIA` | Nombre de cada estado de un día (Reto cumplido, Mínimo cumplido…) | Semana, Historial |
| `data/ritual.js` · `data/descanso.js` | ritual: `{ id, color, pieza, titulo, tiempo, texto, porque, auto?, enlace? }` · descanso: `{ pieza, texto }` | Ritual y consejos de descanso | Ritual, Hoy |
| `data/imagenes*.js` | `nombre → alt` | Catálogo de imágenes | Pieza, Escena |

**Datos guardados (localStorage):**
| Clave | Forma |
|---|---|
| `mm:tomates` | `[{ id, inicio, fin, completo, materia, asignatura, nota, tramos: [{ modo, inicio, fin }] }]` (`asignatura` = id de `data/asignaturas.js` o `''`) |
| `mm:conexion` | `{ activa: timestamp | null, sesiones: [{ inicio, fin }] }` |
| `mm:objetivos` | `{ [modoId]: tomates por semana }` (si falta, vale el de `modos.js`) |
| `mm:fichas` | `[{ id, pregunta, respuesta, truco, tema, caja (1-6), proxima, creada }]` (`tema` = id de asignatura o `general`) |
| `mm:pomodoro` | estado del temporizador (fase, finEn, restante, modo, materia, tomate en curso, ciclo…) |
| `mm:celebrados` | claves de los logros ya celebrados (para no repetir la celebración) |
| `mm:historico` | esfuerzo de las semanas ya cerradas `{ minutos, completos, dias, rituales, objetivos, hasta }`; el cierre lo suma antes de limpiar |
| `mm:frase` | `{ bloque, extra }`: cuántas veces pulsaste «Otra frase» en el bloque de 3 h actual |
| `mm:retos` | frases de Brian Tracy memorizadas `{ 'texto normalizado': { veces, ultima } }` |
| `mm:misfrases` | tus frases propias `[{ id, texto, creada }]` (empieza con la tuya del 30/11) |
| `mm:ritual` | `{ 'AAAA-M-D': { hechos: [ids], porque } }` · solo las 2 últimas semanas |
| `mm:cierre` | timestamp del último cierre semanal hecho (domingo 21:00) |
| `mm:horario` | `{ version: 1, dias: [lunes … domingo] }` con los bloques de `data/horario.js` (si no existe, vale el de `data/horario.js`). Lo cambia «✏️ Editar» en Hoy; se sube a la nube y gana el de este navegador |
| `mm-nube:local` | `'1'` si elegiste «Seguir sin nube» (no se sube a la nube; «Entrar en la nube» en Historial lo borra) |

### 8.1 La nube (Supabase) · desde la v2
- **Proyecto:** `finanzas-oscar-apps` (compartido con Finanzas Pro y Pizarra Estelar). **Tabla:** `public.mm_almacen`
  `(user_id uuid, clave text, valor jsonb, actualizado timestamptz)`, clave primaria `(user_id, clave)`, **RLS**: cada
  usuario solo lee/crea/cambia/borra sus filas. Una fila por cada clave `mm:*` de la tabla de arriba.
- **Config:** `src/data/nube.js` (URL + clave publicable, que es pública por diseño; no hace falta `.env` ni variables en Vercel).
- **Sin librerías:** `utils/nube-api.js` habla con Auth y REST con `fetch` (no se puede tocar `package.json` desde NEXUS).
- **Flujo:** `components/nube/PuertaNube` envuelve toda la app → `hooks/useNube` (`entrar` → `sincronizando` → `lista`).
  1. Login con email y contraseña (el mismo usuario que Finanzas Pro). La sesión se guarda en `mm-nube:sesion` y el
     token se renueva solo (`utils/nube-sesion.js`).
  2. `utils/nube-sincronizar.js`: la **primera vez** descarga `memoria-maestra-antes-de-la-nube-AAAA-MM-DD.json` con
     TODO; después baja la nube, **une** con lo local sin perder nada (`utils/nube-fusion.js`) y sube el resultado.
  3. `utils/nube-cola.js`: cada `guardar()` de `utils/almacen.js` avisa a la cola, que sube las claves cambiadas
     juntando 2 s; si falla, reintenta cada 30 s y al ocultar la pestaña.
- **Estado visible:** `components/nube/EstadoNube` (en Historial → Copia de seguridad): guardado / guardando / sin conexión + Salir.
- **Seguir sin nube:** botón en el login; la app funciona igual que la v1 con localStorage.
- **Cierre semanal:** sigue descargando la copia cada domingo, pero **ya no borra nada** (el historial se conserva entero).
  `mm:historico` guarda lo de las semanas que se borraron antes de la v2; `esfuerzoTotal` suma histórico + tomates posteriores a `hasta`.
- **Ojo:** si usas dos dispositivos a la vez, al abrir se unen los datos; mientras están abiertos, gana el último que guarda.

## 9. Servicios y estado
| Hook / contexto | Expone | Lo usan |
|---|---|---|
| `useRegistro()` | tomates, sesiones de conexión, objetivos, fichas y sus acciones | Casi todas las pantallas |
| `usePomodoro()` | `estado` + `empezar`, `pausar`, `reanudar`, `parar`, `elegirModo`, `elegirMateria`, `saltarDescanso`, `cerrarNota` | Hoy, MiniTomate, Fichas |
| `useRestante(estado)` | ms que quedan, total y progreso | Tomate, MiniTomate |
| `useResumenSemana()` | progresos por modo, modo que toca, días restantes y cifras de hoy (foco, tomates, conectado) | Hoy, Semana |
| `useContenido.js` | `useModos`, `useCapitulos`, `useRitual`, `useMenu`, `useMarca`, `buscarModo`… | Pantallas |
| `useAhora(ms)` | la hora actual, que se actualiza sola | Relojes y cálculos |
| `useJuego()` | `total` y `semana` (esfuerzo), puntos acumulados y de la semana, nivel, racha, copas, `meta` (1000 puntos / 500 h), veredicto de hoy (meta del día = 2 tomates), ritualHoy, frase | Semana, Ritual |
| `useHistorico()` | almacén `mm:historico` (vive en RegistroProvider) | contexto |
| `useMiRitual()` | pasos de hoy con `hecho`, cuántos, siguiente, tu porqué, semana de rituales, `marcar`, `escribir` | Ritual |
| `useRecordatorio(tomateId?)` | la frase de recordatorio de un tomate (o del último cumplido); si hoy no escribiste frase, mezcla las de Brian Tracy | Hoy, Ritual |
| `useMisFrases()` | `misFrases`, `guardarFrase`, `borrarFrase` (vive en RegistroProvider) | Ritual, Hoy |
| `useRitualDiario()` | almacén `mm:ritual` (vive en RegistroProvider) | contexto |
| `useCierreSemanal()` | cada domingo a las 21:00 (o al abrir la web después) descarga la copia; si el navegador no tiene tomates, solo marca el cierre (no descarga nada) | `layout/AvisoCierre` |
| `usePanelSemana(salto)` | la semana elegida (0 = esta, -1 = la anterior…): `panel`, `reparto`, `lunes`, `actual`, `puedeAtras` | Semana |
| `useHistorial(limite)` | `hoy` (con el tomate en marcha), `entradas` (días y huecos), `hayMas`, `constancia` | Historial |

- El Pomodoro trabaja con **marcas de tiempo** (`finEn`), no con un contador: sigue bien aunque cambies
  de pestaña o recargues. Al cambiar de modo a mitad, se cierra un **tramo** y se abre otro.
- Al empezar un tomate se enciende sola la **conexión** si estaba parada.
- Las semanas van de **lunes a domingo** (sábado y domingo cuentan).

## 10. Componentes reutilizables
| Componente | Entradas | Dónde se usa |
|---|---|---|
| `Pieza` | `nombre, tam (sm/md/lg/xl), estilo (suelta/burbuja), color, flotar, decorativa` | Todas |
| `Escena` | `nombre, prioridad, flotar` | Semana, Historial, Libro, Ritual, 404 |
| `Pantalla` | `antetitulo, titulo, destacado, entradilla, children` | Todas las pantallas |
| `Ventana` | `titulo, color, ancha, children` | Todas las pantallas |
| `Tarjeta` · `Cifra` · `Cita` | icono + título + texto · número grande · frase | Libro, Hoy, Semana, Estadísticas |
| `BarraProgreso` | `valor, etiqueta, color, cumplida` | Semana |
| `Pestanas` · `Rejilla` · `NavegacionPasos` | pestañas · rejilla adaptable · pasos del libro | Estadísticas, Libro |

## 11. Variables de diseño (tokens)
| Grupo | Archivo | Tokens principales |
|---|---|---|
| Colores | `styles/tokens.css` | `--fondo #fff`, `--texto #0b1020`, `--primario #2f5bff`, `--violeta`, `--coral`, `--menta`, `--naranja`, `--rosa`, `--sol`, fondos `*-12`, textos AA `*-texto`, `--grad-marca`, `--grad-frio`, `--grad-tomate` |
| Tipografía | `styles/tokens-tipografia.css` | `--fs-h2`, `--fs-h3`, `--fs-cita`, `--fs-texto`, `--fs-peque` |
| Medidas | `styles/tokens-medidas.css` | `--esp-1…8`, `--radio-*`, `--sombra-*`, `--ancho-tomate`, `--celda-mapa` |
| Temas | `styles/colores.css` | `data-color="azul|violeta|menta|naranja|rosa|coral"` → `--c-suave`, `--c-texto`, `--c-fuerte` |
| Paneles (v2.2) | `styles/tokens-paneles.css` · `styles/paneles.css` | `--tinta` (azul noche), `--tinta-texto`, `--tinta-suave`, `--dia-reto/minimo/algo/vacio`, `--alto-medidor` · clase `.panel-tinta` · `data-estado="reto|minimo|algo|vacio|hoy|futuro|marcha"` → `--estado`, `--estado-suave`, `--estado-texto` |

Colores de los modos: Memorizar violeta · Repasar menta · Estudiar azul · Código naranja · Inglés rosa.

## 12. Imágenes y recursos
- 45 iconos (160 × 160) en `public/ilustraciones/piezas/` y 5 escenas en `public/ilustraciones/`.
- 35 vienen de *Mi Camino*; 10 son nuevas (inglés, fichas-cajas, gráfico-barras, taza, fuego,
  nota-musical, caras, números, corazón-pulso, cronómetro).
- Se piden por nombre (`<Pieza nombre="taza" />`). Para una nueva: SVG en la carpeta + entrada en
  `data/imagenes-piezas-*.js`. El tomate central es SVG dentro de `features/hoy/Tomate.jsx`.

## 13. Cómo cambiar cosas (recetas)
| Quiero… | Toco solo… |
|---|---|
| Cambiar los 25/5/15 minutos | `data/config.js` (`DURACION`) |
| Cambiar un objetivo por defecto | `data/modos.js` (`objetivo`). El usuario también lo cambia en Semana |
| Añadir un modo | `data/modos.js` (con un color de `colores.css` y una pieza del catálogo) |
| Añadir una frase | `data/frases.js` |
| Añadir o quitar una asignatura | `data/asignaturas.js` + sus tomates en `data/horario.js` |
| Cambiar el horario | Desde la web: Hoy → Tu horario de hoy → ✏️ Editar (para ese día, L-V, fin de semana o toda la semana). El horario por defecto está en `data/horario.js` |
| Cambiar el ritmo real del día (1 mínimo / 2 reto) | `data/juego.js` (`META_DIA`): cambia solo Semana, Historial y la meta del día |
| Añadir un capítulo | nuevo archivo en `data/libro/` + importarlo en `data/libro/index.js` |
| Cambiar un color | `styles/tokens.css` |
| Añadir una sección al menú | `data/menu.js` + ruta en `App.jsx` |

## 14. Decisiones importantes (y por qué)
- **CSS puro con tokens y CSS Modules** (sin Tailwind) → igual que *Mi Camino*, que es la referencia de diseño.
- **Gráficos SVG propios** → sin librerías extra; los cálculos están en `utils/graficos.js`.
- **v2: Supabase + localStorage** → localStorage sigue siendo la memoria rápida de la web y la nube es la copia de todo (ver 8.1).
- **v1 (histórico): localStorage** → sin servidor ni cuentas. Contrapartida: cada navegador tiene sus propios datos.
  Por eso existe la copia de seguridad (Historial y Estadísticas) y el **cierre semanal automático**: cada domingo
  a las 21:00 se descarga `memoria-maestra-semana-AAAA-MM-DD.json` y el navegador guarda solo la semana pasada y la
  actual. **Recuperar** suma la copia a lo que ya hay (no borra ni duplica: tomates por `id`, sesiones por `inicio`).
- **Vitest** como única dependencia nueva (solo desarrollo) → los cálculos de tiempo tienen que ser exactos.
- **Los objetivos se miden en tomates de 25 min** sumando minutos reales de cada modo (un tomate
  parado a los 10 min cuenta 0,4).

## 15. Lo que NO se debe tocar
- Las ilustraciones que vienen de *Mi Camino* (`portatil-codigo`, `camino-ruta` y las piezas originales).
- La lógica de tramos (`utils/tramos.js`, `utils/pomodoro*.js`) sin actualizar sus tests.

## 16. Estado y pendientes
- **Hecho:** v1 completa, v2 en 5 fases, v2.1 (mejoras visuales) y v2.2 (Semana e Historial nuevos y arreglos). 94 tests.
- **Pendiente de Oscar:** probar la rama `v2.2-semana-historial`, hacer `git push` y unirla a `main` (pasos en `HOJA_DE_RUTA.md`).
- **Pendiente (aparcado por Oscar):** comprobar el login y los datos en Supabase.
- **Mejoras futuras:** notificaciones del navegador, horario editable desde la web, sincronizar en vivo entre dos dispositivos abiertos a la vez.

## 17. Documentos relacionados
- `docs/ARQUITECTURA.md` — detalle archivo por archivo.
- `docs/HOJA_DE_RUTA.md` — fases, registro de avance y pendientes.
- `PLANTILLA_NUEVA_APP.md` — el encargo original.
