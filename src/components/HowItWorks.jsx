const steps = [
  {
    number: "01",
    title: "Book an appointment",
    description:
      "Choose your preferred department, doctor, and appointment time.",
  },
  {
    number: "02",
    title: "Check in at the hospital",
    description:
      "Confirm your arrival so the hospital staff can add you to the queue.",
  },
  {
    number: "03",
    title: "Stay updated",
    description:
      "Keep track of your queue position and estimated waiting time as things change.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-2xl mx-auto text-center">
          <span className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            How it works
          </span>

          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            Three simple steps to a better hospital visit
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            From booking your appointment to knowing where you stand in the
            queue, AQueue keeps you informed.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-8"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-teal-100 text-teal-800 font-bold"
              >
                {step.number}
              </span>

              <h3 className="mt-6 text-xl font-bold text-slate-900">
                {step.title}
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default HowItWorks;