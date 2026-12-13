import styles from './PuntosSemana.module.css';

/** Los puntos de esta semana y de dónde salen: foco, días con fuego, rituales y copas */
export default function PuntosSemana({ total, desglose }) {
  const partes = [
    { id: 'foco', icono: '🍅', texto: 'por foco', valor: desglose.foco },
    { id: 'dias', icono: '🔥', texto: 'por días con fuego', valor: desglose.dias },
    { id: 'rituales', icono: '✨', texto: 'por rituales', valor: desglose.rituales },
    { id: 'copas', icono: '🏆', texto: 'por copas', valor: desglose.copas },
  ];

  return (
    <div className={styles.semana}>
      <p className={styles.total}><strong>+{total}</strong> puntos esta semana</p>
      <ul className={styles.partes}>
        {partes.map((p) => (
          <li key={p.id} data-vacio={p.valor === 0 || undefined}><span aria-hidden="true">{p.icono}</span> +{p.valor} {p.texto}</li>
        ))}
      </ul>
    </div>
  );
}
