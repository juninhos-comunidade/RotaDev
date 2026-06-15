import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "../pages/LoginPage/LoginPage.jsx";
import RegisterPage from "../pages/RegisterPage/RegisterPage.jsx";
import DashboardPage from "../pages/DashboardPage/DashboardPage.jsx"; 
import HomePage from "../pages/HomePage/HomePage.jsx";
import OnboardingPage from "../pages/OnboardingPage/OnboardingPage.jsx";
import NewTrailPage from "../pages/NewTrailPage/NewTrailPage.jsx";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/new-trail" element={<NewTrailPage />} />
        <Route path="/" element={<HomePage />} />
      </Routes>
    </Router>
  );
}