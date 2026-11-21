import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/patient/LoginPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
       <Route path="/patient/login" element={<LoginPage />} />
    </Routes>
  );
}

export default App;
