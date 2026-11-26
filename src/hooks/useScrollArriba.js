import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Al cambiar de página, vuelve arriba del todo */
export function useScrollArriba() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
}
