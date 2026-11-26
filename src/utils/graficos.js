/* Cálculos de los gráficos SVG, separados de los componentes para que estos solo pinten. */

/** Trozos del donut: qué parte (0-1) ocupa cada modo y dónde empieza */
export function trozosDonut(modos, porModo, total) {
  const trozos = [];
  let inicio = 0;
  for (const modo of modos) {
    const parte = total > 0 ? (porModo[modo.id] ?? 0) / total : 0;
    if (parte > 0) trozos.push({ modo, parte, inicio });
    inicio += parte;
  }
  return trozos;
}

/** Segmentos de una barra apilada: de abajo arriba, con su «y» y su alto en el SVG */
export function segmentosBarra(modos, porModo, maximo, altoUtil, base) {
  const segmentos = [];
  let y = base;
  for (const modo of modos) {
    const alto = ((porModo[modo.id] ?? 0) / maximo) * altoUtil;
    if (alto <= 0) continue;
    y -= alto;
    segmentos.push({ modo, y, alto });
  }
  return { segmentos, cima: y };
}
