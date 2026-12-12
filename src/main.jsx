import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import PuertaNube from './components/nube/PuertaNube.jsx';
import PomodoroProvider from './context/PomodoroProvider.jsx';
import RegistroProvider from './context/RegistroProvider.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PuertaNube>
      <BrowserRouter>
        <RegistroProvider>
          <PomodoroProvider>
            <App />
          </PomodoroProvider>
        </RegistroProvider>
      </BrowserRouter>
    </PuertaNube>
  </StrictMode>,
);
