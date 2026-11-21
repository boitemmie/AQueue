import { Link } from "react-router-dom";

// Same focus style as the other components
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

function LoginPage() {
  function handleSubmit(event) {
    event.preventDefault();
  }

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">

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

        {/* Login Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 sm:p-10">

          <div className="text-center">
            <h1 className="text-2xl font-bold text-slate-900">
              Welcome back
            </h1>

            <p className="mt-2 text-slate-600 text-sm">
              Sign in to manage your appointments and check your queue.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-slate-700 mb-2"
              >
                Email address
              </label>

              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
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

              <input
                type="password"
                id="password"
                name="password"
                autoComplete="current-password"
                required
                placeholder="Enter your password"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600"
              />
            </div>

            {/* Remember me and forgot password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  name="remember"
                  className={`accent-teal-700 ${focusRing}`}
                />
                Remember me
              </label>

              <a
                href="#forgot-password"
                className={`rounded font-medium text-teal-700 hover:text-teal-800 ${focusRing}`}
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className={`w-full rounded-lg bg-teal-700 py-3 font-semibold text-white hover:bg-teal-800 transition-colors ${focusRing}`}
            >
              Sign In
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-600">
            Don't have an account?{" "}
            <Link
              to="/patient/register"
              className={`rounded font-semibold text-teal-700 hover:text-teal-800 ${focusRing}`}
            >
              Create an account
            </Link>
          </p>

        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          <Link
            to="/"
            className={`rounded hover:text-teal-700 ${focusRing}`}
          >
            ← Back to homepage
          </Link>
        </p>

      </div>
    </main>
  );
}

export default LoginPage;