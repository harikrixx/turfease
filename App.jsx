import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import PlayerDashboard from "./pages/PlayerDashboard";
import OwnerDashboard from "./pages/OwnerDashboard";
import TurfDetails from "./pages/TurfDetails";
import OwnerReviews from "./pages/OwnerReviews";
import OwnerPeakHours from "./pages/OwnerPeakHours";

export default function App() {
  return (
    <Router>
      <Routes>
        
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/player" element={<PlayerDashboard />} />
        <Route path="/turfs/:id" element={<TurfDetails />} />
        <Route path="/owner" element={<OwnerDashboard />} />
        <Route path="/owner/reviews" element={<OwnerReviews />} />
  <Route path="/owner/peak-hours" element={<OwnerPeakHours />} />
      </Routes>
    </Router>
  );
}