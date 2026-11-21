const features = [
  {
    number: "01",
    title: "Easy appointment booking",
    description:
      "Book hospital appointments without having to go through the usual back-and-forth.",
  },
  {
    number: "02",
    title: "Real-time queue updates",
    description:
      "Stay informed about your queue position and estimated waiting time.",
  },
  {
    number: "03",
    title: "Smarter queue management",
    description:
      "The system adjusts queue order when situations such as late arrivals, no-shows, and walk-ins occur.",
  },
  {
    number: "04",
    title: "Staff-controlled priority",
    description:
      "Authorised hospital staff can assign clinical priority and manually adjust the queue when necessary.",
  },
  {
    number: "05",
    title: "Appointment tracking",
    description:
      "Keep track of upcoming appointments and know when it is time to check in.",
  },
  {
    number: "06",
    title: "Clearer waiting-time estimates",
    description:
      "Get updated waiting-time estimates when changes occur in the queue.",
  },
];

function Features() {
  return (
    <section id="features" className="bg-slate-50 py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            What AQueue offers
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Everything you need for a more organised hospital visit
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            From appointment booking to queue updates, AQueue helps patients
            and hospital staff manage the waiting process more effectively.
          </p>
        </div>

        <ul className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <li
              key={feature.number}
              className="rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <span
                aria-hidden="true"
                className="text-sm font-bold text-teal-700"
              >
                {feature.number}
              </span>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                {feature.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {feature.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Features;