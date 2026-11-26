/* Aviso sonoro corto (tres notas) hecho con Web Audio: sin archivos de audio. */
export function sonarAviso() {
  // Los navegadores solo dejan sonar audio si ya has tocado la página
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
  try {
    const Contexto = window.AudioContext ?? window.webkitAudioContext;
    const ctx = new Contexto();
    [660, 880, 990].forEach((frecuencia, i) => {
      const osc = ctx.createOscillator();
      const volumen = ctx.createGain();
      const inicio = ctx.currentTime + i * 0.22;
      osc.frequency.value = frecuencia;
      volumen.gain.setValueAtTime(0.25, inicio);
      volumen.gain.exponentialRampToValueAtTime(0.001, inicio + 0.2);
      osc.connect(volumen).connect(ctx.destination);
      osc.start(inicio);
      osc.stop(inicio + 0.21);
    });
  } catch {
    // Si el navegador no deja reproducir sonido, el aviso visual basta.
  }
}
