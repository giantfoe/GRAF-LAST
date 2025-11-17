import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import GraftonHomeBeast from "@/pages/GraftonHomeBeast";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<GraftonHomeBeast />} />
        <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
      </Routes>
    </Router>
  );
}
