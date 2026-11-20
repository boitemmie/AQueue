import { useState } from "react";

// One shared focus style so every link and button behaves the same for keyboard users
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      {/* Skip link for keyboard users */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-4 focus:left-4 focus:bg-white focus:text-teal-800 focus:p-3 focus:rounded-lg"
      >
        Skip to main content
      </a>

      <header className="w-full bg-white border-b border-slate-100">
        <nav
          aria-label="Main navigation"
          className="max-w-7xl mx-auto px-6 py-4"
        >
          <div className="flex items-center justify-between">

            {/* Brand */}
            <a
              href="/"
              aria-label="AQueue home"
              className={`flex items-center gap-2 rounded-lg ${focusRing}`}
              onClick={closeMenu}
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
            </a>

            {/* Desktop navigation */}
            <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
              <li>
                <a
                  href="/"
                  aria-current="page"
                  className={`text-teal-700 transition-colors ${focusRing}`}
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#how-it-works"
                  className={`hover:text-teal-700 transition-colors ${focusRing}`}
                >
                  How it works
                </a>
              </li>

              <li>
                <a
                  href="#features"
                  className={`hover:text-teal-700 transition-colors ${focusRing}`}
                >
                  Features
                </a>
              </li>
            </ul>

            {/* Desktop patient actions */}
            <div className="hidden md:flex items-center gap-5">
              <a
                href="#patient-login"
                className={`text-sm font-semibold text-slate-700 hover:text-teal-700 transition-colors ${focusRing}`}
              >
                Patient Login
              </a>

              <a
                href="#booking"
                className={`bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold px-5 py-3 rounded-lg transition-colors ${focusRing}`}
              >
                Book Appointment
              </a>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              className={`md:hidden text-slate-800 font-medium px-3 py-2 rounded-lg hover:bg-slate-100 ${focusRing}`}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? "Close" : "Menu"}
            </button>
          </div>

          {/* Mobile navigation */}
          <div
            id="mobile-navigation"
            className={`${isMenuOpen ? "block" : "hidden"} md:hidden mt-4 border-t border-slate-100 pt-4`}
          >
            <ul className="flex flex-col gap-1 text-sm font-medium text-slate-700">
              <li>
                <a
                  href="/"
                  aria-current="page"
                  onClick={closeMenu}
                  className={`block py-3 text-teal-700 ${focusRing}`}
                >
                  Home
                </a>
              </li>

              <li>
                <a
                  href="#how-it-works"
                  onClick={closeMenu}
                  className={`block py-3 hover:text-teal-700 ${focusRing}`}
                >
                  How it works
                </a>
              </li>

              <li>
                <a
                  href="#features"
                  onClick={closeMenu}
                  className={`block py-3 hover:text-teal-700 ${focusRing}`}
                >
                  Features
                </a>
              </li>

              <li className="border-t border-slate-100 pt-3">
                <a
                  href="#patient-login"
                  onClick={closeMenu}
                  className={`block py-3 hover:text-teal-700 ${focusRing}`}
                >
                  Patient Login
                </a>
              </li>

              <li>
                <a
                  href="#booking"
                  onClick={closeMenu}
                  className={`block text-center bg-teal-700 hover:bg-teal-800 text-white font-semibold px-5 py-3 rounded-lg ${focusRing}`}
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
    </>
  );
}

export default Navbar;
