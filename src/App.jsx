import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/patient/LoginPage";
import RegisterPage from "./pages/patient/RegisterPage";
import Dashboard from "./pages/patient/Dashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
       <Route path="/patient/login" element={<LoginPage />} />
       <Route path="/patient/register" element={<RegisterPage />} />
       <Route path="/patient/dashboard/" element={<Dashboard/>}/>
    </Routes>
  );
}

export default App;
