import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './routes/App.jsx';
import { GlobalStyle } from './theme/globalStyles.js'; // caminho correto e nome certo
import { AuthProvider } from './contexts/AuthContext.jsx';

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <GlobalStyle />  {/* letra maiúscula */}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);