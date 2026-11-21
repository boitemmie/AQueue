import { Link } from "react-router-dom";


const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

const patient = {
  firstName: "Temmie",
  appointment: {
    department: "General Outpatient",
    doctor: "Dr. Sarah Johnson",
    date: "Tuesday, 20 October 2026",
    time: "10:30 AM",
    status: "Confirmed",
  },
  queue: {
    position: null,
    patientsAhead: null,
    estimatedWait: "Available after check-in",
    status: "Not checked in",
  },
};

const activities = [
  {
    id: "booked",
    title: "Appointment booked",
    description: "General Outpatient",
    date: "1 February 2027",
  },
  {
    id: "confirmed",
    title: "Appointment confirmed",
    description: "Your appointment was confirmed.",
    date: "20 October 2026",
  },
];

const quickActions = ["Book an appointment", "Check in", "View appointments"];

function Dashboard() {
  return (
    <>
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link
            to="/"
            aria-label="AQueue home"
            className={`flex items-center gap-2 rounded-lg ${focusRing}`}
          >
            <div
              aria-hidden="true"
              className="w-9 h-9 bg-teal-700 rounded-lg flex items-center justify-center"
            >
              <span className="text-white font-bold text-lg">A</span>
            </div>

            <span className="text-xl font-bold text-slate-900">AQueue</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-slate-800">
                {patient.firstName}
              </p>
              <p className="text-xs text-slate-500">Patient</p>
            </div>

            <div
              aria-hidden="true"
              className="w-10 h-10 rounded-full bg-teal-100 text-teal-800 flex items-center justify-center font-semibold"
            >
              {patient.firstName.charAt(0)}
            </div>
          </div>
        </div>
      </header>

      <main className="min-h-screen bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 py-10">
          {/* Welcome */}
          <section className="mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Welcome back, {patient.firstName}!
            </h1>

            <p className="mt-2 text-slate-600">
              Here's an overview of your hospital appointments.
            </p>
          </section>

          {/* Appointment and Queue */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Appointment Card */}
            <section
              aria-labelledby="appointment-heading"
              className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3 mb-6">
                <h2
                  id="appointment-heading"
                  className="text-lg font-bold text-slate-900"
                >
                  Upcoming appointment
                </h2>

                <span className="text-xs font-semibold bg-green-100 text-green-800 px-3 py-1 rounded-full">
                  {patient.appointment.status}
                </span>
              </div>

              <p className="text-sm text-slate-500">Department</p>
              <p className="font-semibold text-slate-900 mt-1">
                {patient.appointment.department}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
                <div>
                  <p className="text-sm text-slate-500">Doctor</p>
                  <p className="font-medium text-slate-800 mt-1">
                    {patient.appointment.doctor}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Date</p>
                  <p className="font-medium text-slate-800 mt-1">
                    {patient.appointment.date}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500">Appointment time</p>
                  <p className="font-medium text-slate-800 mt-1">
                    {patient.appointment.time}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap gap-3">
                <button
                  type="button"
                  className={`bg-teal-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-teal-800 transition-colors ${focusRing}`}
                >
                  View appointment
                </button>

                <button
                  type="button"
                  className={`border border-slate-300 text-slate-700 px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-50 transition-colors ${focusRing}`}
                >
                  Book another
                </button>
              </div>
            </section>

            {/* Queue Card */}
            <section
              aria-labelledby="queue-heading"
              className="bg-teal-800 text-white rounded-2xl p-6 shadow-sm"
            >
              <h2 id="queue-heading" className="text-lg font-bold">
                Your queue status
              </h2>

              <p className="text-teal-100 text-sm mt-1">
                Your current position
              </p>

              {/* aria-live so screen readers hear changes when the queue updates */}
              <div aria-live="polite">
                <p className="text-5xl font-bold mt-5">
                  {patient.queue.position !== null ? `#{patient.queue.position}` : "-"}
                </p>

                <div className="mt-6 space-y-4 border-t border-teal-600 pt-5">
                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-teal-100">Patients ahead</span>
                    <span className="font-semibold">
                      {patient.queue.patientsAhead ?? "Not available"}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-teal-100">Estimated wait</span>
                    <span className="font-semibold">
                      {patient.queue.estimatedWait}
                    </span>
                  </div>

                  <div className="flex justify-between gap-3 text-sm">
                    <span className="text-teal-100">Status</span>
                    <span className="font-semibold">
                      {patient.queue.status}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-xs text-teal-100 mt-6">
                 Check in when you arrive at the hospital to join the queue
                    and receive your waiting-time estimate.
              </p>
            </section>
          </div>

          {/* Quick Actions */}
          <section className="mt-10">
            <h2 className="text-lg font-bold text-slate-900 mb-5">
              Quick actions
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {quickActions.map((action) => (
                <button
                  key={action}
                  type="button"
                  className={`bg-white border border-slate-200 rounded-xl p-5 text-left font-semibold cursor-pointer text-slate-800 hover:border-teal-600 hover:text-teal-700 transition-colors ${focusRing}`}
                >
                  {action}
                  <span aria-hidden="true" className="block text-xl mt-3">
                    →
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Recent Activity */}
          <section className="mt-10">
            <h2 className="text-lg font-bold text-slate-900 mb-5">
              Recent activity
            </h2>

            <ul className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100">
              {activities.map((activity) => (
                <li key={activity.id} className="p-5">
                  <h3 className="font-semibold text-slate-800">
                    {activity.title}
                  </h3>

                  <p className="text-sm text-slate-600 mt-1">
                    {activity.description}
                  </p>

                  <p className="text-xs text-slate-500 mt-2">
                    {activity.date}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
    </>
  );
}

export default Dashboard;