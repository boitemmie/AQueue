import { Link } from "react-router-dom";
const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

function CTA() {
  return (
    <section id="booking" className="bg-white py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="rounded-3xl bg-teal-800 px-8 py-14 sm:px-14 lg:py-16 text-center">
          <h2 className="mx-auto max-w-3xl text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Make your next hospital visit easier.
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-teal-100">
            Book your appointment, check in, and stay informed about your
            place in the queue with AQueue.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="patient/login"
              className={`inline-flex justify-center items-center rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-teal-800 hover:bg-teal-50 transition-colors ${focusRing}`}
            >
              Get Started
            </Link>

            <a
              href="#how-it-works"
              className={`inline-flex justify-center items-center rounded-lg border border-teal-300 px-6 py-3.5 text-sm font-semibold text-white hover:bg-teal-700 transition-colors ${focusRing}`}
            >
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;