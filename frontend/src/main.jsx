import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/instrument-sans';
import './styles/theme.css';
import './styles/global.css';
import App from './App.jsx';
// Last, so the shared container applies over each page's own styles
import './styles/layout.css';
import { SiteProvider } from './config/SiteContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <SiteProvider>
        <App />
      </SiteProvider>
    </BrowserRouter>
  </StrictMode>,
);
