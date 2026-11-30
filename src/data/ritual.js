/*
 * El ritual diario de estudio: une los dos libros con el Pomodoro de la web.
 * id: clave para guardar qué pasos marcaste · color: tema del paso · porque: lo que ganas
 * auto: el paso se marca solo con datos reales («tomate» = un tomate completo hoy, «porque» = escribiste tu porqué) · enlace: dónde se hace
 */
export const RITUAL = [
  { id: 'calienta', color: 'azul', pieza: 'cerebro-bombilla', titulo: 'Calienta', tiempo: '2 min', texto: 'Tu app de concentración del móvil y 3 respiraciones profundas.', porque: 'Un cerebro tranquilo aprende más rápido.' },
  { id: 'porque', color: 'naranja', pieza: 'bandera-meta', titulo: 'Tu porqué (H.O.P.E.)', tiempo: '30 s', texto: 'Escribe tu meta de hoy en una frase. Buen humor, olvida los problemas, presencia total.', porque: 'Saber para qué estudias vence a la pereza.', auto: 'porque' },
  { id: 'repasa', color: 'menta', pieza: 'fichas-cajas', titulo: 'Repasa', tiempo: '5-10 min', texto: 'Las fichas que tocan hoy, en modo Repasar.', porque: 'Repasar a tiempo evita olvidar lo de ayer.', enlace: '/fichas' },
  { id: 'tomate', color: 'coral', pieza: 'tomate-pomodoro', titulo: 'Tomate de foco', tiempo: '25 min', texto: 'Una sola materia, sin móvil. Entiende con las 4 preguntas y crea imágenes VEIAS.', porque: '25 minutos sin distracciones valen más que 2 horas a medias.', auto: 'tomate', enlace: '/' },
  { id: 'descansa', color: 'violeta', pieza: 'taza', titulo: 'Descansa', tiempo: '5 min', texto: 'Agua, moverte y mirar lejos. Cada 4 tomates, descanso largo de 15.', porque: 'En el descanso tu cerebro guarda lo aprendido.' },
  { id: 'cierra', color: 'rosa', pieza: 'lapiz', titulo: 'Cierra', tiempo: '1-3 min', texto: 'Hoja en blanco: escribe lo que recuerdas y crea 2 o 3 fichas nuevas.', porque: 'Sacar de memoria fija el doble que releer.', enlace: '/fichas' },
  { id: 'mide', color: 'azul', pieza: 'grafico-barras', titulo: 'Mide', tiempo: '1 min', texto: 'Mira en Semana tus puntos, tu racha y tus copas.', porque: 'Lo que se mide, mejora.', enlace: '/semana' },
  { id: 'ensena', color: 'menta', pieza: 'pizarra', titulo: 'Enseña', tiempo: '2 min', texto: 'Explica a alguien (o a NEXUS) una idea de hoy: la aprendes el doble.', porque: 'Si lo sabes explicar, lo sabes de verdad.' },
];
