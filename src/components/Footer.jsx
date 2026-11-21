import { Link } from "react-router-dom";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400";

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <a
              href="/"
              className={`inline-flex items-center gap-2 rounded-lg ${focusRing}`}
              aria-label="AQueue home"
            >
              <span
                aria-hidden="true"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-xl font-bold text-white"
              >
                A
              </span>
              <span className="text-2xl font-bold text-white">AQueue</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
              Appointments made simpler. Waiting made clearer.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h2 className="font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="/" className={`rounded hover:text-teal-400 transition-colors ${focusRing}`}>
                  Home
                </a>
              </li>
              <li>
                <a href="#how-it-works" className={`rounded hover:text-teal-400 transition-colors ${focusRing}`}>
                  How it works
                </a>
              </li>
              <li>
                <a href="#features" className={`rounded hover:text-teal-400 transition-colors ${focusRing}`}>
                  Features
                </a>
              </li>
            </ul>
          </div>

          {/* Patients */}
          <div>
            <h2 className="font-semibold text-white">Patients</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href="#booking" className={`rounded hover:text-teal-400 transition-colors ${focusRing}`}>
                  Book an appointment
                </a>
              </li>
              <li>
                <Link to="patient/login" className={`rounded hover:text-teal-400 transition-colors ${focusRing}`}>
                  Patient login
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h2 className="font-semibold text-white">About AQueue</h2>
            <p className="mt-4 text-sm leading-7 text-slate-400">
              A hospital appointment and queue management system designed to
              make patient waiting more organised and predictable.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} AQueue. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;