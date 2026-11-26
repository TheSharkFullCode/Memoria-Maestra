# 🍅 Memoria Maestra

**Entrena tu memoria. Mide tu compromiso.**

Un Pomodoro que mide a qué dedicas cada minuto de estudio (memorizar, repasar, estudiar, código o inglés),
con objetivos semanales, estadísticas con gráficos, fichas de repaso y un libro de técnicas de memoria
basado en *Memoria Maestra* (Pablo Lomelí) y *Técnicas de memorización* (Luis Sebastián Pascual).

Autor: **Oscar Rodríguez** · con la ayuda de NEXUS

## Cómo arrancarla
| Comando | Para qué |
|---|---|
| `npm install` | Solo la primera vez |
| `npm run dev` | Desarrollo en `http://localhost:5173` |
| `npm run build` | Versión final en `dist/` |
| `npm run preview` | Ver la versión final |
| `npm test` | Tests de la lógica |
| `npm run lint` | Revisar el código |

## Qué tiene
| Sección | Qué hace |
|---|---|
| **Hoy** | El tomate gigante de 25 + 5 minutos. Eliges el modo (y puedes cambiarlo a mitad), y al terminar apuntas lo que recuerdas |
| **Semana** | Objetivos por modo, de lunes a domingo: ¿conseguido o no? |
| **Estadísticas** | Qué día, a qué modo y a qué hora dedicas más tiempo (semana y mes) |
| **Historial** | Todos tus tomates con sus notas y la copia de seguridad |
| **Fichas** | Repaso espaciado con el sistema Leitner |
| **Libro** | 14 capítulos de técnicas para estudiar y memorizar |
| **Ritual** | Qué hacer cada día, paso a paso |

Además, un **cronómetro de conexión** en la cabecera mide el tiempo total que pasas sentado a estudiar.

## Tecnologías
React 19 · Vite 8 · React Router 7 · CSS Modules con tokens · gráficos SVG propios · Vitest · ESLint.
Los datos se guardan en el navegador (localStorage).

## Documentación
- [`docs/LEEME_PRIMERO.md`](docs/LEEME_PRIMERO.md) — empieza aquí (también para cualquier IA)
- [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md) — cómo está construida, archivo por archivo
- [`docs/HOJA_DE_RUTA.md`](docs/HOJA_DE_RUTA.md) — qué está hecho y qué viene

## Cambios rápidos
- Duración de los tomates: `src/data/config.js`
- Modos y objetivos por defecto: `src/data/modos.js`
- Frases de Brian Tracy: `src/data/frases.js`
- Capítulos del libro: `src/data/libro/`
