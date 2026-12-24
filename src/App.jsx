import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/patient/LoginPage";
import RegisterPage from "./pages/patient/RegisterPage";
import Dashboard from "./pages/patient/Dashboard";
import StaffLoginPage from "./pages/staff/StaffLoginPage";
import RequireRole from "./pages/staff/RequireRole";
import ReceptionistDashboard from "./pages/staff/ReceptionistDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
       <Route path="/patient/login" element={<LoginPage />} />
       <Route path="/patient/register" element={<RegisterPage />} />
       <Route path="/patient/dashboard" element={<Dashboard/>}/>
       <Route path="/staff/login" element={<StaffLoginPage/>}/>
       <Route path="/staff/receptionist" element=
       {<RequireRole role="receptionist">
      <ReceptionistDashboard />
    </RequireRole>}/>
    </Routes>
  );
}

export default App;
