# 🗺️ Hoja de ruta · Memoria Maestra

## Para retomar
1. Lee `docs/LEEME_PRIMERO.md`.
2. `npm install` y `npm run dev`.
3. Mira aquí qué está hecho y qué falta. Al terminar, apunta el cambio en el **registro de avance**.

## Versión 1 (26/11/2026) ✅
- [x] Proyecto Vite + React 19 + React Router 7 en la raíz del repo `Memoria-Maestra`
- [x] Estilos de *Mi Camino*: tokens, colores por modo (`data-color`), base, utilidades, botones, animaciones
- [x] 35 ilustraciones de *Mi Camino* reutilizadas + 10 nuevas en el mismo estilo + favicon de tomate
- [x] Catálogo de imágenes y componentes `Pieza` y `Escena`
- [x] Lógica pura con tests: tiempo, fechas, tramos, estadísticas, mapa de horas, racha, objetivos, Pomodoro, Leitner y gráficos
- [x] Estado guardado en localStorage: tomates, conexión, objetivos, fichas y Pomodoro en marcha
- [x] Pomodoro 25 + 5 (15 cada 4) con cambio de modo a mitad, pausa, parar, aviso sonoro y título de la pestaña
- [x] Cronómetro de conexión en la cabecera y tomate en marcha visible desde cualquier página
- [x] **Hoy:** tomate gigante, 5 modos, materia, cierre en hoja en blanco, consejo de descanso, plan del día y frase de Brian Tracy
- [x] **Semana:** objetivos por modo (lunes a domingo), ajustables, conseguido o no, y cifras
- [x] **Estadísticas:** semana y mes, con periodos anteriores; barras por día, donut por modo, cifras, mapa de horas y calendario
- [x] **Historial:** tomates día a día con sus tramos y notas; borrar; copia de seguridad (descargar y recuperar)
- [x] **Fichas:** sistema Leitner con repaso diario, 5 cajas y nuevas fichas
- [x] **Libro:** 14 capítulos (técnica Pomodoro + Memoria Maestra + Técnicas de memorización) con navegación por pasos y flechas ← →
- [x] **Ritual** diario en 8 pasos
- [x] Página 404, accesibilidad (saltar al contenido, foco visible, `aria-*`, `prefers-reduced-motion`) y responsive (375, 768 y 1280 px sin scroll horizontal)
- [x] Revisión: lint sin errores, 24 tests en verde, build sin avisos, ningún archivo de más de 50 líneas, sin código muerto
- [x] Documentación: `LEEME_PRIMERO.md`, `ARQUITECTURA.md`, esta hoja y `README.md`

## Pendiente de Oscar
- [ ] Revisar los cambios y hacer `git push` a GitHub (el commit ya está hecho en tu PC)
- [ ] Usarla una semana y ajustar los objetivos en la pantalla Semana
- [ ] Crear tus primeras fichas (por ejemplo, el código fonético del capítulo 9)
- [x] Copia semanal: ahora es automática cada domingo a las 21:00

## Mejoras futuras (v2)
- [ ] Sincronizar datos entre el móvil y el ordenador
- [ ] Notificación del navegador al terminar un tomate
- [ ] Duraciones configurables desde la web
- [ ] Objetivos por materia además de por modo
- [ ] Desplegar en Netlify y añadirla al portfolio

## v2 por fases (12/12/2026) · rama `v2-asignaturas-supabase`
> Para retomar sin releer todo: cada fase es un commit y aquí pone qué archivos tocó. Los tests se pasan
> **una sola vez al final** (fase 5). Oscar prueba la rama y, si va bien, hace `git push` y la une a `main`.

- [x] **Fase 1 · Nube (Supabase) sin perder datos** — tabla `mm_almacen` con RLS; `data/nube.js`,
  `utils/nube-api.js`, `nube-sesion.js`, `nube-datos.js`, `nube-fusion.js`, `nube-cola.js`, `nube-sincronizar.js`,
  `hooks/useNube.js`, `hooks/useEstadoNube.js`, `components/nube/` (PuertaNube, Entrar, EstadoNube), `main.jsx`,
  `utils/almacen.js` (avisa de cada guardado y no reescribe si no cambia), `CopiaSeguridad.jsx`.
  El cierre semanal ya no poda: se quitaron `podar` (cierre.js) y `acumular` (esfuerzo.js) y sus tests.
- [x] **Fase 2 · El tiempo conectado cuenta** — `utils/conexion.js` (`conexionPorDia`, `porcentajeFoco`);
  `useResumenSemana` da `conexionHoy` y `conexionSemana`; Hoy (`PlanDelDia`): cifra «conectado hoy»;
  Semana: ventana nueva `ConexionSemana` (cada día: conectado vs foco) y `VentanaObjetivos` sacada de `SemanaPage`;
  Estadísticas: `useDatosRango` añade `conexion` a cada día y `GraficoDias` la pinta en gris detrás de cada barra.
- [x] **Fase 3 · Asignaturas con horario por día y hora** — `data/asignaturas.js` (Fundamentos, Cascada, Deberes JS,
  Esqueleto, en orden de prioridad, con color, icono y modo) y `data/horario.js` (L-V: 17:00 descanso → 18:00 🍅 Fundamentos
  → Zoom 18:30-21:00 → cena → 21:30 🍅 Cascada → 22:00 🍅 Deberes JS → 22:30 🍅 Esqueleto, fin 22:55; S-D: 🍅🍅 Cascada
  10:00-10:55). `utils/asignaturas.js` (plan del día, tomates por asignatura, objetivo y progreso semanal).
  El tomate guarda `asignatura` (`utils/pomodoro.js`: `ESTADO_INICIAL.asignatura`, `elegirAsignatura`). Hoy:
  `SelectorAsignatura` (fichas con su tomate de color) y ventana `HorarioHoy` (hook `useHorarioHoy`). Semana:
  `VentanaAsignaturas` (un tomate por cada uno que pide el horario). Pieza nueva: `components/ui/TomateMini`.
- [x] **Fase 4 · Historial útil (por asignaturas)** — `utils/historial-asignaturas.js` (`diaPorAsignaturas`: plan del
  horario, hechos, minutos y apuntes de cada asignatura + «otras cosas»). `HistorialPage` rehecha: Hoy y días
  anteriores con el mismo componente `DiaHistorial` (foco, 🍅, conexión, % en foco, horario X de Y) →
  `AsignaturasDia` (tomates llenos/faltó, minutos, 📌 tarea y 📝 recuerdo) → `SesionesDia` (sesiones y reparto por modos,
  plegadas; hoy abiertas). `FilaTomate` enseña la asignatura. Se borraron `DiaAnterior` y `HoyDetalle`.
- [x] **Fase 5 · Fichas por temas + revisión final** — la ficha guarda `tema` (`utils/leitner.js`; las antiguas van a
  «General»); `utils/fichas-temas.js` y `features/fichas/useFichasTema.js`; `FichasPage` con pestañas Todas / Fundamentos /
  Cascada / Deberes JS / Esqueleto / General (con cuántas tocan hoy); repaso, cajas y lista filtrados por tema; `NuevaFicha`
  con selector de tema. **Revisión única al final:** 65 tests en verde (nuevos: nube-fusion, asignaturas,
  historial-asignaturas, fichas-conexion), ESLint sin errores, build OK, ningún archivo de más de 50 líneas.
  Upsert con RLS probado en la base de datos (dentro de una transacción que se deshizo).

- [x] **Retoque visual (vía rápida, sin tests)** — `TomateMini` rehecho con el estilo del tomate gigante (degradado, brillo,
  hoja redondeada, ✓ y saltito al completarse; pendiente = mismo tomate apagado, sin líneas discontinuas). `HorarioHoy` usa
  ilustraciones (taza, birrete) en vez de emojis. Login con escena de ilustraciones. Favicon nuevo: tomate con cerebro
  (`public/favicon.svg?v=2` para que el navegador no use el viejo guardado). Lint y build OK.

### Pendiente de Oscar (v2)
- [ ] `git push -u origin v2-asignaturas-supabase` → Vercel crea una vista previa de la rama → probarla.
- [ ] Al entrar por primera vez se descarga `memoria-maestra-antes-de-la-nube-AAAA-MM-DD.json`: guárdalo.
- [ ] Hacerlo en el navegador donde están tus datos (Edge con la web de Vercel); después, en cualquier otro dispositivo.
- [ ] Si va bien: `git checkout main`, `git merge v2-asignaturas-supabase`, `git push`.
- [ ] Opcional: subir con «Recuperar copia» las copias semanales antiguas (`memoria-maestra-semana-*.json`) para tener el
  detalle de las semanas que se borraron antes de la v2 (sus puntos ya estaban en `mm:historico`; no se cuentan dos veces).

## v2.1 mejoras visuales (12/12/2026) · rama `v2.1-mejoras-visuales`
- [x] **Asignaturas en columnas** — `VentanaAsignaturas` + `TarjetaAsignatura` (prioridad, icono, anillo % de la semana
  con `components/ui/AnilloProgreso`, tomates, «te faltan X», próximo tomate con `utils/proximo-tomate.js` y consejo de
  `data/asignaturas.js` → campo `consejo`).
- [x] **Conexión en 7 columnas verticales** — `ConexionSemana` + `ColumnaConexion`: resumen de la semana arriba, columna =
  conectado, degradado = foco, % abajo, hoy resaltado, sin scroll. Arreglado el fallo del texto palabra a palabra.
- [x] **Vitrina con lo que falta** — comprobado con los datos reales que el cálculo es correcto (ninguna copa porque ningún
  modo llegó a su meta semanal). Ahora cada copa tiene barra, % y «faltan X», y arriba «la más cerca» con los minutos que
  faltan (`faltaObjetivo` en `utils/objetivos.js`).
- [x] **Historial divertido** — `DiaHistorial` como tarjeta (varias por fila en Días anteriores): sello con la nota del
  día (`utils/veredicto-dia.js`: Día redondo / Buen día / Algo es algo / Día de descanso, con su ilustración), anillo del
  horario cumplido, foco en grande, `ChipsAsignaturas` (tomates por asignatura) y `DetalleDia` plegado (apuntes y
  sesiones). Se borraron `AsignaturasDia` y `SesionesDia`.
- [x] **Favicon elegante** — tomate limpio con volumen, brillo, cáliz de hojas y rabito fino; legible a 16 px
  (`public/favicon.svg?v=3`). **Revisión final:** 68 tests en verde (nuevo `proximo-veredicto.test.js`), ESLint sin
  errores, build OK, ningún archivo de más de 50 líneas.
- [x] **Gráfico de días (Estadísticas)** — `GraficoDias`: la escala la marca el mejor día de foco (mínimo 25 min), carril
  de fondo, «—» en días vacíos y 💻 tiempo conectado como cifra debajo de cada día (ya no es una barra gris que aplasta el foco).
- [x] **«¿Aprovechas el tiempo que te sientas?» (Semana)** — `ConexionSemana` rehecha: frase «de cada hora conectado, X min
  fueron foco», un anillo por día (verde ≥ 50 %, naranja ≥ 25 %, rojo menos) con «foco de conectado», hoy resaltado y aviso
  si un día pasa de 10 h conectado (conexión olvidada).
- [x] **Copas acumuladas para siempre** — ya no dependen de la meta semanal ni vuelven a 0 cada lunes. `data/juego.js` →
  `COPAS` (🥉 5 · 🥈 15 · 🥇 30 · 💎 60 · 👑 100 tomates acumulados por modo, contando también los minutos a medias).
  `utils/copas.js` (`copasDeModo`, `copasAcumuladas`, `copasEntre`, `copaMasCerca`). `Vitrina` + `CopaModo`: medallas
  ganadas, barra hacia la siguiente, «faltan X» y la copa más cerca. Cada copa se celebra una vez (`logros.js`, clave
  `copa:<modo>:<nivel>`) y vale +5 puntos (`esfuerzo.objetivos` ahora cuenta copas). Las metas semanales quedan como
  «Tu ritmo de la semana (guía)». 71 tests en verde, ESLint y build OK.
- [x] **Semana sin hueco** — mismo orden de siempre, pero en dos columnas que se apilan solas (`SemanaPage.module.css` →
  `.columna`): izquierda Hoy + Ritmo de la semana; derecha Vitrina + Semana en números. Ya no queda hueco bajo «Hoy».
- [x] **Semana que cuadra** — la vitrina muestra solo las copas que ya tienes; las que aún no tienes (hoy: Inglés) salen
  como reto junto a las cifras de «Tu semana en números» (`ResumenSemana` recibe `pendientes`; `CopaModo` admite
  `como="div"`). Copas y cifras usan flex que rellena cada fila entera (sin huecos al final) y las dos columnas miden lo
  mismo: la última ventana de cada una se estira hasta abajo. Cuando ganes la copa de Inglés, pasa sola a la vitrina.
- [x] **Ritmo de la semana en Hoy** — sale de Semana y va a la tarjeta del tomate, debajo de «Tarea concreta»
  (`features/hoy/RitmoSemana` + `FilaObjetivo` movida a `hoy/`; se borró `semana/VentanaObjetivos`). Semana queda:
  Tu carrera → Asignaturas → fila Hoy | Vitrina (misma altura, `SemanaPage.module.css` → `.fila`) → Tu semana en números
  (a todo el ancho, las 4 cifras y las copas pendientes en una fila) → ¿Aprovechas el tiempo…?
- [x] **Hoy sin hueco** — la columna derecha (Horario, Plan, Reto de la frase) mide lo mismo que la tarjeta del tomate y
  reparte el espacio entre sus tres ventanas (`HoyPage.module.css` → `.columna`).

## v2.2 Semana e Historial nuevos (13/12/2026) · rama `v2.2-semana-historial`
Tras probar la web publicada: Semana e Historial no gustaban (demasiados tomates, metas imposibles) y había fallos.
- [x] **Fase 1 · Arreglos** — `vercel.json` (recargar `/semana`, `/historial`… daba 404 en Vercel) · Hoy: «Recuperar: Cascada
  (tocaba a las 10:30)» cuando el tomate ya pasó, en vez de proponer uno pasado como siguiente (`utils/siguiente-tomate.js`) ·
  el cierre semanal no descarga una copia vacía (`accionCierre` en `utils/cierre.js`) · «Ahora te toca» nunca pide más de 2
  tomates al día ni dice «los 1 días» (`utils/ritmo-texto.js`) · «Seguir sin nube» se recuerda al recargar (`utils/nube-local.js`)
  y en Historial hay un botón «Entrar en la nube».
- [x] **Fase 2 · Semana nueva** — meta real: 1 tomate al día es el mínimo y 2 el reto (`META_DIA`), 7 y 14 a la semana. Panel
  de tinta con ← → entre semanas, cifra de tomates (siempre redondeada hacia abajo), medidor de 7 días con líneas de mínimo y
  reto, foco, días con foco, conectado y % aprovechado. «A qué le diste tu tiempo»: minutos por asignatura, última vez y aviso
  de la más olvidada. «Tu carrera»: nivel, puntos, horas, racha, puntos de la semana, copas y la próxima. La meta del día del
  logro «¡Día ganado!» pasa a 2 tomates (antes 2 h 23 min).
- [x] **Fase 3 · Historial nuevo** — constancia de 4 semanas (calendario con el mismo estado de día que Semana, días con foco,
  mejor racha, media de foco) y diario como línea de tiempo: estado del día, foco, línea de horas 6-24 por asignatura, minutos
  por asignatura, tarea y recuerdo a la vista, huecos «N días sin foco» y «Tomate en marcha» (antes decía «Día de descanso»).
- [x] **Revisión independiente y arreglos** — los objetivos por modo de Hoy pasan de 40 a 14 tomates por semana
  (2 Memorizar, 2 Repasar, 3 Estudiar, 5 Código, 2 Inglés) para que cuadren con el reto; el tomate en marcha ya no suma
  minutos en Historial hasta que termina (igual que Hoy y Semana) y sale «Tomate en pausa» si está pausado; la línea de horas
  pinta cada tramo (las pausas quedan en blanco); los minutos del día se cuentan por tramos y hacia abajo (como el calendario);
  código muerto fuera (`objetivoSemanal`, `progresoAsignaturas`, `formatearHora`, cifras de la semana sin uso).
- [x] **Revisión** — 94 tests en verde, ESLint sin errores, build OK, ningún archivo de más de 50 líneas, capturas en PC (1280)
  y móvil (390) sin scroll horizontal y con datos vacíos.

- [x] **Retoques (vía rápida, sin tests)** — Semana: panel más bajo (resumen y 7 días lado a lado, barras a la mitad de alto).
  Hoy: «Tus retos de la semana» vuelven a 5/5/10/15/5 y van por rondas (al cumplir, la barra empieza otra ronda y cuenta
  «Reto cumplido ×N»), filas compactas en dos columnas, cifras más bajas y ventanas sin rellenos en blanco. Historial:
  constancia en tarjeta clara lavanda (calendario pequeño + cifras en fila) y «Día a día» como tabla de una fila por día
  (lo apuntado se despliega con 📝). Fichas: pestañas sin ventana, cajas en una fila y «Nueva ficha» en fila. Toda la web:
  menos espacio entre ventanas y menos relleno.
- [x] **Retos de Hoy en grande** — «Tus retos de la semana» sale de la tarjeta del tomate a su propia ventana a todo el
  ancho (3 columnas en PC, 1 en móvil) con las filas grandes de antes; la tarjeta del tomate iguala la altura de la columna
  derecha repartiendo la diferencia entre sus bloques (`HoyPage.module.css` → `.izquierda`).
- [x] **Hoy en dos columnas sin tarjetas sueltas** — izquierda: el tomate con «Tu horario de hoy» dentro; derecha: «Tus retos
  de la semana» y «Tu plan de hoy» con el «Reto de la frase» dentro. Al cumplir un tomate, el cierre ocupa el sitio de
  asignatura, modo y tarea (`OpcionesTomate`), así la tarjeta no crece de golpe; la derecha ya no reparte huecos entre bloques.
- [x] **Horario de hoy rediseñado** — agenda con hora de inicio y fin, línea del día con puntos (lleno = hecho, violeta =
  ahora), cada tomate como tarjeta blanca con el borde del color de su asignatura y un estado (✓ Hecho · Ahora · Se pasó),
  descansos y clase como texto suave con ☕ / 🎓, progreso en segmentos arriba y botón claro «↺ Recuperar…» / «▶ Preparar…»
  (`BloqueHorario`, estado de cada bloque en `useHorarioHoy`).
- [x] **Horario funcional** — ▶ en cada tomate pendiente lo empieza (pone su asignatura y su modo y arranca); «✏️ Editar»
  cambia horas, tipo (tomate, descanso, clase), asignatura o texto, añade y quita bloques y lo guarda para ese día, L-V, fin
  de semana o toda la semana; «↺ Horario de siempre» lo devuelve al de `data/horario.js`. Se guarda en `mm:horario`
  (`useHorarioGuardado`, `utils/horario-editar.js` con tests, `AgendaHoy`, `EditorHorario`, `FilaEditor`).
- [x] **Horario con tomate en marcha** — aviso de a qué bloque contará, chip «🍅 En marcha» en ese bloque y «Contar aquí» en
  los pendientes para apuntar el tomate a otro (`utils/pomodoro-asignar.js` → `contarEn`, con tests); «Editar» siempre activo;
  los ▶ se ven siempre que no haya un tomate en marcha. El aviso dice qué haces (el modo) y a qué asignatura cuenta, con
  «No es de …» para quitarla si no coincide.
- [x] **Horario = solo tomates, con color, reloj y minutos** — fuera descansos, clase y «entrenar, ducha…» (datos, editor y
  agenda). Cada tomate del horario lleva un modo (por defecto el de su asignatura) y se pinta del color de ese modo, el mismo
  que el tomate grande; ▶ lo empieza en ese modo. El bloque en marcha toma el color del modo que corre y enseña el mismo
  reloj y barra que el tomate grande (`RelojBloque`). Cada bloque apunta sus minutos: «✓ 25 min» al terminar o «12 min a
  medias» si se paró (`planDelDia` en `utils/asignaturas.js`, con tests). El editor elige asignatura y modo por tomate.
- [x] **Estadísticas en vivo** — se recalculan cada 15 s y cuentan los minutos del tomate en marcha («En vivo · actualizado
  a las …», con lo que suma el tomate en marcha). Nueva ventana «Día a día» (semana): foco, tomates completos y conectado de
  cada día, hoy resaltado y el total (`DiaADia`, `useDatosRango`).
- [x] **Tu carrera como juego principal (Semana)** — a todo el ancho, la primera de la página (el panel de la semana, debajo): nivel y puntos con barra, camino de
  los 5 niveles (ganados encendidos, el tuyo resaltado y los que faltan con 🔒), tres tesoros —💎 diamantes (1 cada 10 h de
  foco), 🔥 fuego de la racha (Chispa 3 días, Hoguera 7, Incendio 14, Fuego azul 30, Volcán 60, con tu mejor racha) y 🏆
  vitrina de copas— y los puntos de la semana por partes. Reglas en `data/tesoros.js`, cálculos en `utils/tesoros.js` (tests).
  «A qué le diste tu tiempo» pasa debajo, a todo el ancho y en columnas.
- [x] **Horario: el modo manda** — en cada tomate del horario el título grande es el modo (Código / trabajo, Estudiar…) y
  debajo, en pequeño, la asignatura (o «Otra cosa») y los minutos; en el editor el modo va primero y la asignatura después.
  Los datos guardados no cambian (cada tomate sigue teniendo asignatura y modo).
- [x] **Nueva ficha como tarjetas** — temas en chips de su color, la cara A (❓ Pregunta) y la cara B (✅ Respuesta) como
  dos tarjetas grandes con renglones y contador, el 💡 truco a todo el ancho, Ctrl + Enter para añadir rápido y aviso «✨
  ¡Ficha añadida! Ya tienes N en este tema» (`NuevaFicha`, `CaraFicha`). Los datos de la ficha no cambian.

### Pendiente de Oscar (v2.2)
- [ ] Probar la rama: `git checkout v2.2-semana-historial` → `npm run dev` (o subirla y ver la vista previa de Vercel).
- [ ] Si va bien: `git push -u origin v2.2-semana-historial`, luego `git checkout main`, `git merge v2.2-semana-historial`, `git push`.
- [ ] Aparcado: comprobar el login y los datos en Supabase.

## Registro de avance
| Fecha | Versión | Qué se hizo |
|---|---|---|
| 26/11/2026 | v1.0 | Construcción completa de la web por NEXUS siguiendo `PLANTILLA_NUEVA_APP.md` |
| 30/11/2026 | v1.1 | Aviso de semana vacía con atajo a la semana pasada · Recuperar copia sin borrar (fusiona) · Cierre semanal automático (domingo 21:00: descarga + limpieza) · 30 tests |
| 30/11/2026 | v1.2 | El tomate se pinta del color del modo que mide ("Foco · Código") y debajo enseña en vivo dónde se guarda y cuánto lleva cada modo (`TramosTomate`) · 32 tests |
| 30/11/2026 | v1.3 | Semana como un juego: puntos y niveles (`data/juego.js`), racha con fuego por día (5 min de foco bastan) y cara triste si el día pasa en blanco, veredicto de hoy con frase de Brian Tracy, vitrina de copas, celebración con confeti una vez por logro (`mm:celebrados`), % del tiempo conectado que fue foco · 38 tests |
| 30/11/2026 | v1.4 | Ritual como misión diaria: cada paso se marca (el tomate y el porqué se marcan solos con datos reales), anillo de progreso, «Ahora te toca», racha, días con ritual completo, «Tu porqué de hoy» guardado por día (`mm:ritual`), +20 puntos y celebración por ritual completo; la celebración sale con portal por encima de la cabecera · 42 tests |
| 30/11/2026 | v1.5 | Mis frases: botón «Guardar en mis frases» en tu porqué, ventana para añadir tantas como quieras (sin repetir) y borrarlas, y una de tus frases al azar al terminar cada tomate completo (`mm:misfrases`, entra en la copia de seguridad) · 45 tests |
| 30/11/2026 | v1.6 | Puntos acumulados para siempre y más caros: 1 punto por cada 25 min de foco, +1 por día con fuego, +1 por ritual completo, +5 por objetivo (`utils/esfuerzo.js`). Metas de 1000 puntos y 500 horas, niveles hasta Maestro (1000), horas, días y tomates acumulados, hitos cada 10 h. El cierre semanal guarda el esfuerzo en `mm:historico` antes de limpiar · 48 tests |
| 30/11/2026 | v1.7 | Historial ordenado: hoy con cada sesión en tarjetas compactas (tramos del mismo modo unidos y sin los de 0 min); días anteriores resumidos (total, tomates, recuerdos y reparto por modos en orden de importancia, Memorizar primero) con las sesiones plegadas; 7 días cada vez (`utils/historial.js`) · 51 tests |
| 30/11/2026 | v1.8 | Reto de la frase: la frase cambia sola cada 3 h (`FRASE_HORAS`) o con «Otra frase»; 3 pasos (léela, escríbela sin mirar, reto cumplido) con % de acierto y palabras que faltaron; contador de frases memorizadas (`utils/reto-frase.js`). Tarjeta de tomate cumplido como reto: copa, reparto por modos, tu frase y «Último reto: ¿qué has aprendido?» · 54 tests |
| 12/12/2026 | v2.1 | Asignaturas en columnas, conexión con anillos de aprovechamiento, gráfico de días escalado al foco, copas acumuladas para siempre, historial en tarjetas con nota del día, favicon nuevo · 71 tests |
| 13/12/2026 | v2.2.1 | Retoques: Semana más baja, retos de Hoy por rondas, Historial en tabla, Fichas compacta y menos espacios en toda la web |
| 13/12/2026 | v2.2 | Semana e Historial rediseñados con la meta real (1-2 tomates al día), panel de tinta, medidor de 7 días, constancia de 4 semanas y diario en línea de tiempo · arreglos: 404 al recargar, siguiente tomate, copia vacía, ritmo de Hoy y «sin nube» recordado · 94 tests |
| 12/12/2026 | v2.0 | Nube (Supabase), conexión medida, asignaturas con horario, historial por asignaturas y fichas por temas (5 fases, ver arriba) · 65 tests |
| 30/11/2026 | v1.9 | Mis frases en armonía: un solo «Tu recordatorio» que cambia con cada tomate cumplido, lista compacta (3 a la vista y el resto plegadas) y, si hoy no escribiste frase, el recordatorio mezcla las tuyas con las de Brian Tracy (`poolRecordatorio`) · 55 tests |
