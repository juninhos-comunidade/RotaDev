import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './routes/App.jsx';
import { GlobalStyle } from './theme/globalStyles.js'; // caminho correto e nome certo

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <GlobalStyle />  {/* letra maiúscula */}
    <App />
  </StrictMode>
);