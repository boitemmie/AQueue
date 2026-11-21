import heroImage from "../assets/images/hero-visual.jpg"
import { Link } from "react-router-dom";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";



function Hero() {
  return (
    <section className="bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Hero text */}
        <div>
          <span className="inline-flex items-center rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800">
            A simpler way to manage hospital visits
          </span>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 leading-tight">
            Your healthcare visit,
            <span className="text-teal-700"> without the uncertainty.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            Book appointments, check in, and stay informed about your
            place in the queue. AQueue helps make your hospital visit
            easier to plan.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#booking"
              className={`inline-flex justify-center items-center rounded-lg bg-teal-700 px-6 py-3.5 text-sm font-semibold text-white hover:bg-teal-800 transition-colors ${focusRing}`}
            >
              Book an Appointment
            </a>

            <Link
              to="patient/login"
              className={`inline-flex justify-center items-center rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors ${focusRing}`}
            >
              Check Your Queue
            </Link>
          </div>

          <p className="mt-6 text-sm text-slate-500">
            Simple appointment booking. Clearer waiting-time updates.
          </p>
        </div>

        {/* Hero visual */}
        <div className="relative">
          <div className="rounded-3xl bg-teal-100 p-5 sm:p-8">
            <img
              src={heroImage}
              alt="Healthcare professional working in a modern clinical setting"
              className="w-full h-80 sm:h-[420px] object-cover rounded-2xl"
            />
          </div>

          {/* Queue information card */}
          <div className="absolute -bottom-6 left-2 sm:-left-6 rounded-2xl bg-white p-5 shadow-xl border border-slate-100 max-w-xs">
            <p className="text-sm font-medium text-slate-500">
              Your appointment
            </p>

            <p className="mt-2 text-2xl font-bold text-slate-900">
              Queue updates
            </p>

            <p className="mt-1 text-sm text-teal-700 font-medium">
              Stay informed as the queue changes
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}


export default Hero;