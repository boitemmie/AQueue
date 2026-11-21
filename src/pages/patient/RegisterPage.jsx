import { useState } from "react";
import { Link } from "react-router-dom";


const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";


const inputClass =
  "w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600";

function RegisterPage() {
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.target);

    if (formData.get("password") !== formData.get("confirmPassword")) {
      setError("Passwords do not match.");
      return;
    }

    setError("");
    // Account creation will be implemented when we build the backend.
  }

  function handlePasswordChange() {
  setError("");
}

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-lg">

        {/* Brand */}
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
          <span className="text-2xl font-bold text-slate-900">AQueue</span>
        </Link>

        {/* Registration card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-10">

          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900">
              Create your account
            </h1>

            <p className="mt-2 text-sm text-slate-600">
              Sign up to book appointments and manage your hospital visits.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* First and Last name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-sm font-medium text-slate-700 mb-2">
                  First name
                </label>

                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  autoComplete="given-name"
                  required
                  placeholder="First name"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="lastName" className="block text-sm font-medium text-slate-700 mb-2">
                  Last name
                </label>

                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  autoComplete="family-name"
                  required
                  placeholder="Last name"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                Email address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                Phone number
              </label>

              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                required
                placeholder="e.g. 08012345678"
                className={inputClass}
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-2">
                Password
              </label>

              <input
                type="password"
                id="password"
                name="password"
                autoComplete="new-password"
                minLength={8}
                required
                placeholder="At least 8 characters"
                className={inputClass}
                onChange={handlePasswordChange}
              />
            </div>

            {/* Confirm password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 mb-2">
                Confirm password
              </label>

              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                autoComplete="new-password"
                minLength={8}
                required
                placeholder="Re-enter your password"
                aria-invalid={error ? "true" : "false"}
                aria-describedby={error ? "form-error" : undefined}
                className={inputClass}
                onChange={handlePasswordChange}
              />

              {error && (
                <p id="form-error" role="alert" className="mt-2 text-sm font-medium text-red-700">
                  {error}
                </p>
              )}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`w-full rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 transition-colors cursor-pointer ${focusRing}`}
            >
              Create Account
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <Link
              to="/patient/login"
              className={`rounded font-semibold text-teal-700 hover:text-teal-800 ${focusRing}`}
            >
              Sign in
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link to="/" className={`rounded hover:text-teal-700 ${focusRing}`}>
            ← Back to homepage
          </Link>
        </p>

      </div>
    </main>
  );
}

export default RegisterPage;