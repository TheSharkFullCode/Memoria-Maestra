# 🏛️ Arquitectura · Memoria Maestra

> Detalle archivo por archivo. El resumen está en `docs/LEEME_PRIMERO.md` (léelo primero).

## 1. La idea en una imagen
```
           ┌───────────── RegistroProvider (lo guardado en localStorage) ─────────────┐
           │ useTomates · useConexion · useObjetivos · useFichas                         │
           │        └──► PomodoroProvider (usePomodoroMotor: el temporizador)            │
           │                     └──► App (rutas) ──► Layout ──► features/<pantalla>     │
           └──────────────────────────────────────────────────────────────────────────────┘
features ──► hooks (useRegistro, usePomodoro, useResumenSemana, useContenido) ──► utils (puras)
features ──► components/ui (Pantalla, Ventana, Pieza…) ──► data/imagenes (catálogo)
```

## 2. Conceptos clave (explicados fácil)
| Concepto | Qué es | Dónde lo ves |
|---|---|---|
| **Tomate** | 25 min de foco. Se guarda con sus **tramos** | `utils/pomodoro*.js` |
| **Tramo** | Un trozo del tomate dedicado a un modo: `{ modo, inicio, fin }`. Cambiar de modo cierra un tramo y abre otro; pausar lo cierra y seguir abre otro | `utils/tramos.js` |
| **Marca de tiempo** | El temporizador guarda **cuándo termina** (`finEn`), no los segundos que faltan. Así no se desajusta si cambias de pestaña | `usePomodoroMotor.js`, `useRestante.js` |
| **useEffectEvent** | Una función que siempre ve el estado más reciente, pensada para llamarla desde un efecto (el intervalo que vigila el final del tomate) | `usePomodoroMotor.js` |
| **Context** | Datos compartidos sin pasar props por todas las capas | `context/` |
| **useMemo** | Guarda un cálculo y solo lo repite si cambian sus datos (estadísticas, valor de los contextos) | hooks y features |
| **lazy + Suspense** | Cada pantalla se descarga solo cuando la visitas; mientras, se ve `Cargando` | `App.jsx`, `Layout.jsx` |
| **CSS Modules** | Las clases de un `.module.css` solo afectan a su componente | todos los componentes |
| **data-color** | Un atributo que cambia `--c-suave/--c-texto/--c-fuerte` para teñir un bloque | `styles/colores.css` |
| **Leitner** | Fichas en 5 cajas: si aciertas, sube y vuelve más tarde; si fallas, vuelve a la caja 1 | `utils/leitner.js` |

## 3. Archivos

### Raíz de `src/`
| Archivo | Qué hace |
|---|---|
| `main.jsx` | Monta `BrowserRouter` → `RegistroProvider` → `PomodoroProvider` → `App` |
| `App.jsx` | Rutas: Hoy se carga al momento; el resto con `lazy` |
| `index.css` | Solo `@import` de `styles/` en orden |

### `data/` (contenido; se edita sin tocar componentes)
`config.js` (duraciones, ciclo, claves, marca) · `modos.js` · `frases.js` · `ritual.js` · `descanso.js` ·
`menu.js` · `imagenes.js` (+ `imagenes-piezas-1/2.js`, `imagenes-escenas.js`) · `libro/00…13` + `index.js`.

### `utils/` (funciones puras, con tests `*.test.js`)
| Archivo | Funciones |
|---|---|
| `tiempo.js` | `formatearReloj`, `formatearMinutos`, `formatearDecimal`, `aMinutos` |
| `fechas.js` | `inicioDia`, `inicioSemana` (lunes), `sumarDias`, `diasSemana`, `indiceDia`, `inicioMes`, `diasMes`, `claveDia` |
| `tramos.js` | `solape`, `todosLosTramos`, `duracionTomate`, `cerrarTramo`, `abrirTramo`, `modoPrincipal` |
| `estadisticas.js` | `minutosPorModo`, `sumaMinutos`, `minutosPorDia`, `contarCompletos`, `minutosConexion` |
| `mapa-horas.js` · `racha.js` | matriz 7 × 24 de minutos · días seguidos con tomate |
| `objetivos.js` | `progresoObjetivos`, `modoQueToca` (el texto del ritmo está en `ritmo-texto.js`) |
| `pomodoro.js` · `pomodoro-fin.js` | `ESTADO_INICIAL`, `empezarFoco`, `pausar`, `reanudar`, `cambiarModo` · `terminarFoco`, `parar`, `terminarDescanso` |
| `leitner.js` | `crearFicha`, `responder`, `fichasDeHoy`, `contarPorCaja` |
| `graficos.js` | `trozosDonut`, `segmentosBarra` |
| `almacen.js` · `copia.js` · `sonido.js` | localStorage seguro + `crearId` · copia de seguridad JSON · aviso sonoro con Web Audio |

### `hooks/`
| Hook | Qué hace |
|---|---|
| `useLocalStorage` | `useState` que se guarda solo |
| `useAhora` | La hora actual, actualizada cada X ms |
| `useTomates` · `useConexion` · `useObjetivos` · `useFichas` | Cada almacén con sus acciones |
| `usePomodoroMotor` | Estado del temporizador + intervalo que detecta el final de cada fase |
| `useRestante` | Tiempo que queda y progreso de la fase |
| `useResumenSemana` | Progreso de objetivos, modo que toca, cifras de hoy y de la semana |
| `useRegistro` · `usePomodoro` | Acceso a los contextos |
| `useContenido` | Puerta única al contenido de `data/` |
| `useFrase` · `useFlechasTeclado` · `useScrollArriba` | Frase del día · flechas ← → · volver arriba |

### `components/`
- `ui/`: `Pieza`, `Escena`, `Pantalla`, `Ventana`, `Tarjeta`, `Cifra`, `Cita`, `BarraProgreso`, `Pestanas`, `Rejilla`, `NavegacionPasos`.
- `layout/`: `Layout` (saltar al contenido + cabecera + `<main>` + pie), `Cabecera` (cristal fijo),
  `Navegacion`, `MenuMovil`, `MiniTomate` (tomate en marcha en la cabecera y título de la pestaña),
  `CronoConexion`, `Pie`, `Cargando`.

### `features/`
| Carpeta | Componentes |
|---|---|
| `hoy/` | `HoyPage`, `RelojTomate`, `Tomate` (SVG), `Controles`, `SelectorModo`, `CampoMateria`, `CierreTomate`, `Descanso`, `PlanDelDia`, `FraseDelDia` |
| `semana/` | `SemanaPage`, `PanelSemana`, `NavSemana`, `MedidorDias`, `CifrasSemana`, `RepartoAsignaturas`, `Carrera`, `Celebracion`, `Confeti` (v2.2) |
| `estadisticas/` | `EstadisticasPage`, `useRango`, `useDatosRango`, `Navegador`, `VistaSemana`, `VistaMes`, `GraficoDias`, `GraficoModos`, `MapaHoras`, `CalendarioMes`, `CifrasRango` |
| `historial/` | `HistorialPage`, `useHistorial`, `Constancia`, `EntradaDia`, `LineaDia`, `ApuntesDia`, `RepartoModos` (lo usa Hoy) · `components/datos/CopiaSeguridad` (v2.2) |
| `fichas/` | `FichasPage`, `RepasoFichas`, `TarjetaRepaso`, `NuevaFicha`, `CajasResumen`, `ListaFichas` |
| `libro/` | `LibroPage`, `CapituloPage`, `IdeaCapitulo` |
| `ritual/` | `RitualPage`, `PasoRitual` |

### v2 (12/12/2026) · archivos nuevos
| Dónde | Archivos |
|---|---|
| `data/` | `nube.js` (Supabase), `asignaturas.js`, `horario.js` |
| `utils/` | `nube-api.js`, `nube-sesion.js`, `nube-datos.js`, `nube-fusion.js`, `nube-cola.js`, `nube-sincronizar.js`, `conexion.js`, `asignaturas.js`, `historial-asignaturas.js`, `fichas-temas.js` (+ tests) |
| `hooks/` | `useNube`, `useEstadoNube`, `useHorarioHoy` |
| `components/` | `nube/PuertaNube`, `nube/Entrar`, `nube/EstadoNube`, `ui/TomateMini` |
| `features/` | hoy: `SelectorAsignatura`, `HorarioHoy` · semana: `ConexionSemana`, `VentanaAsignaturas`, `VentanaObjetivos` · historial: `DiaHistorial`, `AsignaturasDia`, `SesionesDia` · fichas: `useFichasTema` |

## 4. Cómo funciona el Pomodoro, paso a paso
1. **Empezar:** `empezarFoco` crea el tomate con un tramo abierto del modo elegido y fija
   `finEn = ahora + 25 min`. Si la conexión estaba parada, se enciende.
2. **Cada medio segundo** un intervalo comprueba si `Date.now() >= finEn`. El reloj de pantalla se
   calcula con `useRestante` (finEn − ahora).
3. **Cambiar de modo:** `cambiarModo` cierra el tramo y abre otro con el modo nuevo.
4. **Pausa / Seguir:** la pausa cierra el tramo y guarda lo que queda; seguir recalcula `finEn` y abre otro tramo.
5. **Fin natural:** `terminarFoco` cierra el tramo **en `finEn`** (aunque la página estuviera cerrada),
   guarda el tomate `completo: true`, suma el ciclo y empieza el descanso (15 min cada 4 tomates).
   Suena el aviso y aparece el **cierre** («¿Qué recuerdas?»), que guarda la nota en el tomate.
6. **Parar antes de tiempo:** se guarda lo trabajado (`completo: false`) si dura 1 minuto o más.
7. **Fin del descanso:** vuelve a «Listo». El siguiente tomate se empieza a mano.

## 5. SOLID con archivos concretos
| Principio | En este proyecto |
|---|---|
| **S** Responsabilidad única | `Tomate.jsx` solo dibuja; `RelojTomate.jsx` lo conecta; `Controles.jsx` solo botones. Cálculos en `utils/` |
| **O** Abierto/cerrado | Añadir un modo, frase o capítulo = editar `data/`, sin tocar componentes |
| **L** Sustitución | Todos los capítulos tienen la misma forma y `CapituloPage` pinta cualquiera; `Tarjeta` y `Cifra` reciben siempre los mismos props |
| **I** Segregación | Cuatro hooks pequeños (`useTomates`, `useConexion`, `useObjetivos`, `useFichas`) en vez de uno gigante |
| **D** Inversión de dependencias | Las pantallas piden datos a `useRegistro`, `usePomodoro` y `useContenido`, nunca a `data/` o a `localStorage` directamente |

### v2.2 (13/12/2026) · Semana e Historial nuevos + arreglos
| Dónde | Archivos |
|---|---|
| raíz | `vercel.json` (toda ruta sirve `index.html`: recargar `/semana` ya no da 404) |
| `data/` | `juego.js` → `META_DIA` (1 tomate mínimo, 2 reto) · `estados-dia.js` (nombres de cada estado de un día) |
| `styles/` | `tokens-paneles.css` (tinta azul noche y colores de los días) · `paneles.css` (`.panel-tinta` y `data-estado`) |
| `utils/` | `estado-dia.js`, `semana-panel.js`, `asignaturas-semana.js`, `textos-semana.js`, `constancia.js`, `diario.js`, `linea-dia.js`, `siguiente-tomate.js`, `ritmo-texto.js`, `nube-local.js` (+ tests) |
| `hooks/` | `usePanelSemana` (la semana elegida con ← →) |
| Borrados | semana: `Marcador`, `MetasCarrera`, `RachaSemana`, `ResumenSemana`, `VeredictoHoy`, `Vitrina`, `CopaModo`, `ConexionSemana`, `ColumnaConexion`, `VentanaAsignaturas`, `TarjetaAsignatura` · historial: `DiaHistorial`, `ChipsAsignaturas`, `DetalleDia`, `FilaTomate`, `ResumenDia` · `ui/AnilloProgreso` · utils: `historial-asignaturas`, `veredicto-dia`, `proximo-tomate`, `diasRacha`, `ritmoDiario`, `faltaObjetivo` |

**Una cifra, una función (v2.2):** el estado de un día (`reto` · `minimo` · `algo` · `vacio` · `hoy` · `futuro`) sale solo de
`utils/estado-dia.js` → `diasConEstado()`, y lo usan igual el medidor de Semana, el calendario de constancia y el diario.

## 6. Tests
`npm test` ejecuta 94 tests (v2.2) — 65 en la v2, 24 en la v1 — en `src/utils/*.test.js`: formatos de tiempo, semana de lunes a domingo,
reparto de minutos entre modos y días, mapa de horas (tramos que cruzan la hora en punto), racha,
transiciones del Pomodoro (cambio de modo, pausa, descanso largo, parar antes de 1 min), Leitner,
objetivos y gráficos.

## 7. Mejoras futuras
- Notificaciones del navegador al terminar un tomate con la pestaña en segundo plano.
- Duración de los tomates configurable desde la web.
- Conectar de verdad con Supabase (pendiente: ver `HOJA_DE_RUTA.md`).
