import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import HomePage from "./pages/HomePage";
import BranchesPage from "./pages/BranchesPage";
import ExercisesPage from "./pages/ExercisesPage";
import ProfilePage from "./pages/ProfilePage";
import PlansPage from "./pages/PlansPage";
import DietPlanPage from "./pages/DietPlanPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/signup/plans" element={<PlansPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="/branches" element={<BranchesPage />} />
      <Route path="/exercises" element={<ExercisesPage />} />
      <Route path="/me" element={<ProfilePage />} />
      <Route path="/me/diet-plan" element={<DietPlanPage />} />
    </Routes>
  );
}
