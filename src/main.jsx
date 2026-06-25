import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './routes/App.jsx';
import { GlobalStyle } from './theme/globalStyles.js'; 
import { AuthProvider } from './contexts/AuthContext.jsx';

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <GlobalStyle />  {}
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>
);