import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../pages/LoginPage/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage/RegisterPage.jsx";
import DashboardPage from "../pages/DashboardPage/DashboardPage.jsx";
import HomePage from "../pages/HomePage/HomePage.jsx";
import OnboardingPage from "../pages/OnboardingPage/OnboardingPage.jsx";
import NewTrailPage from "../pages/NewTrailPage/NewTrailPage.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import LogoutButton from "../components/LogoutButton/LogoutButton.jsx";

export default function App() {
  return (
    <Router>
      <LogoutButton />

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
      </Routes>
    </Router>
  );
}
