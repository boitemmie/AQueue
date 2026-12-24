import { Navigate } from "react-router-dom";

const ROUTE_BY_ROLE = {
  receptionist: "/staff/receptionist",
  doctor: "/staff/doctor",
  administrator: "/staff/admin",
};

function RequireRole({ role, children }) {
  let staff = null;

    try {
    staff = JSON.parse(sessionStorage.getItem("aqueueStaff") || "null");
    } catch {
    sessionStorage.removeItem("aqueueStaff");
    }

  // If nobody is logged in, return to staff login.
  if (!staff) {
    return <Navigate to="/staff/login" replace />;
  }

  // If the logged-in staff member has the wrong role,
  // redirect them to their own dashboard.
  if (staff.role !== role) {
    return (
      <Navigate
        to={ROUTE_BY_ROLE[staff.role] || "/staff/login"}
        replace
      />
    );
  }

  return children;
}

export default RequireRole;