import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

  const ROUTE_BY_ROLE = {
  receptionist: "/staff/receptionist",
  doctor: "/staff/doctor",
  administrator: "/staff/admin",
};

// Demo accounts only. to be removed when the backend exists.
const MOCK_STAFF = [
  {
    staffId: "REC001",
    password: "demo1234",
    role: "receptionist",
    name: "Receptionist",
  },
  {
    staffId: "DOC001",
    password: "demo1234",
    role: "doctor",
    name: "Doctor",
  },
  {
    staffId: "ADM001",
    password: "demo1234",
    role: "administrator",
    name: "Administrator",
  },
];

function StaffLoginPage() {

    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    
  

  function handleSubmit(event) {
  event.preventDefault();

  const formData = new FormData(event.target);

  const staffId = formData.get("staffId").trim().toUpperCase();
  const password = formData.get("password");

  const user = MOCK_STAFF.find(
    (u) => u.staffId === staffId && u.password === password
  );

  if (!user) {
    setError("Incorrect Staff ID or password.");
    return;
  }

  setError("");

  // Store staff information, never the password.
  sessionStorage.setItem(
    "aqueueStaff",
    JSON.stringify({
      staffId: user.staffId,
      name: user.name,
      role: user.role,
    })
  );

  navigate(ROUTE_BY_ROLE[user.role]);
}

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">

     
        <Link
          to="/"
          aria-label="AQueue home"
          className={`flex justify-center items-center gap-2 mb-8 rounded-lg ${focusRing}`}
        >
          <div
            aria-hidden="true"
            className="w-10 h-10 bg-teal-700 rounded-xl flex items-center justify-center"
          >
            <span className="text-white text-xl font-bold">A</span>
          </div>

          <span className="text-2xl font-bold text-slate-900">
            AQueue
          </span>
        </Link>

        {/* Staff Login Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-10">

          {/* Heading */}
          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900">
              Staff Portal
            </h1>

            <p className="mt-2 text-slate-600 text-sm">
              Sign in to access your hospital workspace.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* Staff ID */}
            <div>
              <label
                htmlFor="staffId"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Staff ID
              </label>

              <input
                onChange={() => setError("")}
                type="text"
                id="staffId"
                name="staffId"
                autoComplete="username"
                required
                placeholder="Enter your Staff ID"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition-colors duration-200 ease-in-out focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  onChange={() => setError("")}
                  id="password"
                  name="password"
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-16 text-sm outline-none transition-colors duration-200 ease-in-out focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className={`absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-teal-700 hover:text-teal-800 transition-colors duration-200 cursor-pointer ${focusRing}`}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {/* Password help */}
            <p className="text-sm text-slate-600">
              Forgot your password? Contact your administrator.
            </p>

           
            {error && (
            <p role="alert" className="text-sm font-medium text-red-700">
              {error}
            </p>
            )}

             {/* Submit Button */}
            <button
              type="submit"
              className={`w-full rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 active:scale-[0.99] transition-all duration-200 ease-in-out cursor-pointer ${focusRing}`}
            >
              Sign In
            </button>

          </form>

          {/* Patient Portal Navigation */}
          <p className="mt-8 text-center text-sm text-slate-600">
            Are you a patient?{" "}
            <Link
              to="/patient/login"
              className={`rounded font-semibold text-teal-700 hover:text-teal-800 transition-colors duration-200 ${focusRing}`}
            >
              Access patient portal
            </Link>
          </p>

        </div>

        {/* Back to Homepage */}
        <p className="mt-6 text-center text-sm text-slate-500">
          <Link
            to="/"
            className={`rounded hover:text-teal-700 transition-colors duration-200 ${focusRing}`}
          >
            ← Back to homepage
          </Link>
        </p>

      </div>
    </main>
  );
}

export default StaffLoginPage;