# 🍅 Memoria Maestra

> **Entrena tu memoria. Mide tu compromiso.**
> Una web para estudiar con el método Pomodoro que mide cada minuto que dedicas, te enseña a memorizar
> y convierte tu esfuerzo en un juego: puntos, rachas, copas y una carrera hacia las **500 horas**.

<p align="center">
  <img src="public/ilustraciones/piezas/cerebro-bombilla.svg" width="80" alt="Cerebro con bombilla" />
  <img src="public/ilustraciones/piezas/tomate-pomodoro.svg" width="80" alt="Tomate Pomodoro" />
  <img src="public/ilustraciones/piezas/fuego.svg" width="80" alt="Fuego de la racha" />
  <img src="public/ilustraciones/piezas/trofeo.svg" width="80" alt="Trofeo" />
  <img src="public/ilustraciones/piezas/sol-amanecer.svg" width="80" alt="Sol del ritual" />
  <img src="public/ilustraciones/piezas/birrete.svg" width="80" alt="Birrete de Maestro" />
</p>

<p align="center">
  <img src="docs/capturas/hoy.png" width="860" alt="Pantalla Hoy: el tomate gigante y tu plan del día" />
</p>


## 🚀 Novedades de la v2

- ☁️ **Tus datos en la nube** (Supabase, con login): nada se pierde y se ven en cualquier dispositivo.
- 📅 **Asignaturas con horario**: Fundamentos, Cascada, Deberes JS y Esqueleto, cada una con su tomate de color y su hora.
- 💻 **El tiempo conectado cuenta**: se ve en Hoy, en la Semana día a día y en las Estadísticas.
- 📖 **Historial por asignaturas**: qué pedía el horario, qué hiciste y lo que apuntaste.
- 🗂️ **Fichas por temas**: cada asignatura tiene sus fichas y su repaso.

## ✨ Qué es

Un **cuaderno de estudio inteligente**. Pulsas el tomate, estudias 25 minutos sin distracciones y la web
apunta a qué dedicaste cada minuto: **memorizar, repasar, estudiar, código o inglés**. Con eso te dice
qué te toca hoy, cuánto llevas en la semana y cuánto has acumulado en toda tu carrera.

Une tres ideas en una sola app:

- 🍅 **El Pomodoro:** 25 minutos de foco y 5 de descanso; cada 4 tomates, descanso largo.
- 🧠 **Las técnicas de memoria** de *Memoria Maestra* (Pablo Lomelí) y *Técnicas de memorización*
  (Luis Sebastián Pascual): imágenes VEIAS, almacén mental, fichas y repaso espaciado.
- 🏆 **La disciplina de Brian Tracy:** metas claras, medirlo todo y no romper la cadena.

## 🎯 Qué problema resuelve

| Antes | Con Memoria Maestra |
|---|---|
| "Creo que hoy he estudiado mucho"… sin saber cuánto | Cada minuto queda medido, aunque el tomate quede a medias |
| Memorizar es lo que menos se hace | La web te dice **qué modo toca** y Memorizar va siempre primero |
| Empezar cuesta | Un **ritual de 8 pasos** y un botón: "Empezar tomate" |
| Lo estudiado se olvida | Al cerrar cada tomate escribes **qué recuerdas** sin mirar, y lo repasas con fichas |
| La motivación se apaga | Puntos, niveles, racha de fuego, copas, celebraciones y **tus propias frases** |

## 🧭 Las pantallas

| | Pantalla | Qué hace |
|---|---|---|
| 🍅 | **Hoy** | El tomate gigante, que se pinta del color del modo en el que estás y te dice dónde se guarda el tiempo. Tu plan del día, qué modo toca y el **reto de la frase** |
| 🎮 | **Semana** | Tu carrera: **puntos hacia 1000**, **horas hacia 500**, días estudiados, nivel, racha de fuego día a día, copas por objetivo y celebraciones |
| 📊 | **Estadísticas** | Qué día, a qué modo y a qué hora dedicas más tiempo, por semana o por mes |
| 📝 | **Historial** | Hoy sesión a sesión. Los días anteriores, resumidos por importancia, con lo que recordaste. Copia de seguridad |
| 🗂️ | **Fichas** | Repaso espaciado con el sistema Leitner: cada ficha vuelve justo antes de olvidarla |
| 📖 | **Libro** | 14 capítulos de técnicas para estudiar y memorizar |
| ☀️ | **Ritual** | Tu misión diaria en 8 pasos que se marcan al hacerlos, tu porqué del día y **Mis frases** |

<p align="center">
  <img src="docs/capturas/semana.png" width="420" alt="Semana: tu carrera con puntos, horas y días" />
  <img src="docs/capturas/ritual.png" width="420" alt="Ritual: la misión de hoy paso a paso" />
</p>
<p align="center">
  <img src="docs/capturas/historial.png" width="420" alt="Historial: hoy sesión a sesión" />
  <img src="docs/capturas/estadisticas.png" width="420" alt="Estadísticas por día, modo y hora" />
</p>

## 🎮 El juego: tu carrera hacia programador

Los puntos **se acumulan para siempre**: no vuelven a 0 cada lunes. Cuestan, para que de verdad signifiquen esfuerzo.

| Acción | Puntos |
|---|---|
| Cada 25 minutos de foco (los minutos sueltos se suman) | **+1** |
| Cada día con al menos 5 minutos de foco 🔥 | **+1** |
| Cada día con el ritual completo ☀️ | **+1** |
| Cada objetivo semanal cumplido 🏆 | **+5** |

**Niveles:** ✏️ Aprendiz (0) → 🔥 Constante (50) → 🚀 Enfocado (150) → 🏆 Imparable (400) → 🎓 **Maestro (1000)**.
Cada 10 horas acumuladas hay celebración.

## 🧠 Retos de memoria

- **Reto de la frase:** una frase de Brian Tracy que cambia cada 3 horas. La lees, se oculta, la escribes
  de memoria y la web te dice el % de acierto y qué palabras te faltaron.
- **Último reto del tomate:** al cumplir un tomate, escribes sin mirar lo que has aprendido.
- **Mis frases:** guardas tus propias frases y en cada tomate cumplido te sale una como recordatorio.

## 💾 Tus datos

- Todo se guarda **en tu navegador** (localStorage). No hay servidor ni cuentas.
- **Cada domingo a las 21:00** se descarga sola una copia de la semana (un `.json` en tu carpeta de Descargas)
  y se limpia lo antiguo. Tus horas, días y puntos pasan antes a un **histórico** que nunca se borra.
- Con **"Recuperar copia"** vuelves a cargar cualquier copia: se suma a lo que ya tienes, sin borrar ni repetir nada.

## 🛠️ Cómo está hecha

**React 19 · Vite 8 · React Router 7 · CSS Modules con tokens · gráficos SVG propios · Vitest · ESLint**

```
src/
├── data/        ← el contenido en JavaScript puro: modos, frases, ritual, reglas del juego, libro
├── utils/       ← la lógica en funciones puras, cada una con sus tests
├── hooks/       ← useJuego, useMiRitual, useFrase, useCierreSemanal, usePomodoro…
├── context/     ← RegistroProvider (todos los datos) y PomodoroProvider (el tomate sigue al cambiar de página)
├── components/  ← piezas de interfaz reutilizables: Ventana, Pantalla, BarraProgreso, Pieza…
├── features/    ← una carpeta por pantalla: hoy, semana, estadisticas, historial, fichas, libro, ritual
└── styles/      ← tokens de color, tipografía, medidas y animaciones
```

Reglas del proyecto:
- ✂️ Ningún archivo pasa de **50 líneas**.
- 🧪 Toda la lógica es **pura y tiene tests**: más de 55 tests.
- 🎨 Solo colores y medidas de los **tokens**.
- ♿ Accesible: navegable con teclado, con etiquetas para lectores de pantalla y con `prefers-reduced-motion`.
- 📱 Se adapta a móvil, tablet y escritorio.

## 🚀 Cómo arrancarla

| Comando | Para qué |
|---|---|
| `npm install` | Solo la primera vez |
| `npm run dev` | Desarrollo en `http://localhost:5173` (siempre ese puerto: ahí viven tus datos) |
| `npm run build` | Versión final en `dist/` |
| `npm run preview` | Ver la versión final |
| `npm test` | Tests de la lógica |
| `npm run lint` | Revisar el código |

## 📚 Documentación

- 📌 [`docs/LEEME_PRIMERO.md`](docs/LEEME_PRIMERO.md): empieza aquí (también para cualquier IA).
- 🏗️ [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md): cómo está construida, archivo por archivo.
- 🗺️ [`docs/HOJA_DE_RUTA.md`](docs/HOJA_DE_RUTA.md): qué está hecho y qué viene (v2: cuentas y base de datos con Supabase).

## ⚙️ Cambios rápidos

| Quiero cambiar… | Archivo |
|---|---|
| Duración de los tomates, hora del cierre semanal | `src/data/config.js` |
| Modos y objetivos por defecto | `src/data/modos.js` |
| Puntos, niveles y metas (1000 puntos, 500 h) | `src/data/juego.js` |
| Los 8 pasos del ritual | `src/data/ritual.js` |
| Frases de Brian Tracy | `src/data/frases.js` |
| Capítulos del libro | `src/data/libro/` |

---

<p align="center"><b>Oscar Rodríguez</b> · <i>"Los sueños se cumplen si estoy dispuesto a pagar el precio."</i></p>
