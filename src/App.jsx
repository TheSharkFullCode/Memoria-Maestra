import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import HoyPage from './features/hoy/HoyPage.jsx';

const SemanaPage = lazy(() => import('./features/semana/SemanaPage.jsx'));
const EstadisticasPage = lazy(() => import('./features/estadisticas/EstadisticasPage.jsx'));
const HistorialPage = lazy(() => import('./features/historial/HistorialPage.jsx'));
const FichasPage = lazy(() => import('./features/fichas/FichasPage.jsx'));
const LibroPage = lazy(() => import('./features/libro/LibroPage.jsx'));
const CapituloPage = lazy(() => import('./features/libro/CapituloPage.jsx'));
const RitualPage = lazy(() => import('./features/ritual/RitualPage.jsx'));
const NoEncontrada = lazy(() => import('./pages/NoEncontrada.jsx'));

/** Rutas de la web. Hoy se carga al momento; el resto, solo cuando se visita */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HoyPage />} />
        <Route path="semana" element={<SemanaPage />} />
        <Route path="estadisticas" element={<EstadisticasPage />} />
        <Route path="historial" element={<HistorialPage />} />
        <Route path="fichas" element={<FichasPage />} />
        <Route path="libro" element={<LibroPage />} />
        <Route path="libro/:id" element={<CapituloPage />} />
        <Route path="ritual" element={<RitualPage />} />
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  );
}
