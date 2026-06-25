import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../pages/LoginPage/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage/RegisterPage.jsx";
import DashboardPage from "../pages/DashboardPage/DashboardPage.jsx";
import HomePage from "../pages/HomePage/HomePage.jsx";
import OnboardingPage from "../pages/OnboardingPage/OnboardingPage.jsx";
import NewTrailPage from "../pages/NewTrailPage/NewTrailPage.jsx";
import NotFoundPage from "../pages/NotFoundPage/NotFoundPage.jsx";
import InteressesPage from "../pages/InteressesPage/InteressesPage.jsx";
import BadgesPage from "../pages/BadgesPage/BadgesPage.jsx";
import PerfilPage from "../pages/PerfilPage/PerfilPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/new-trail"
          element={
            <ProtectedRoute>
              <NewTrailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/interesses"
          element={
            <ProtectedRoute>
              <InteressesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/badges"
          element={
            <ProtectedRoute>
              <BadgesPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/perfil"
          element={
            <ProtectedRoute>
              <PerfilPage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Router>
  );
}
