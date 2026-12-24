import { useState } from "react";
import { useNavigate } from "react-router-dom";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

const navigation = [
  { name: "Overview", icon: "⌂" },
  { name: "Appointments", icon: "▣" },
  { name: "Patient Check-in", icon: "✓" },
  { name: "Walk-in Registration", icon: "+" },
  { name: "Queue Management", icon: "☷" },
];

const overviewCards = [
  {
    title: "Today's Appointments",
    value: "32",
    description: "Scheduled for today",
    icon: "▣",
  },
  {
    title: "Checked-in Patients",
    value: "18",
    description: "Patients checked in",
    icon: "✓",
  },
  {
    title: "Waiting Patients",
    value: "12",
    description: "Currently in queue",
    icon: "◷",
  },
  {
    title: "Completed Consultations",
    value: "6",
    description: "Consultations completed",
    icon: "✔",
  },
];

// Statuses follow the PRD: scheduled, checked-in, in-consultation, completed, no-show, cancelled
const patients = [
  {
    id: "AQ001",
    name: "John Adewale",
    doctor: "Dr. Williams",
    time: "09:00 AM",
    priority: "Normal",
    status: "Checked in",
  },
  {
    id: "AQ002",
    name: "Mary Johnson",
    doctor: "Dr. Williams",
    time: "09:30 AM",
    priority: "High",
    status: "In consultation",
  },
  {
    id: "AQ003",
    name: "David Okafor",
    doctor: "Dr. Samuel",
    time: "10:00 AM",
    priority: "Normal",
    status: "Checked in",
  },
  {
    id: "AQ004",
    name: "Grace Ibrahim",
    doctor: "Dr. Samuel",
    time: "10:30 AM",
    priority: "Urgent",
    status: "Checked in",
  },
  {
    id: "AQ005",
    name: "Peter James",
    doctor: "Dr. Williams",
    time: "11:00 AM",
    priority: "Normal",
    status: "Completed",
  },
];

// Moved outside the component so they are not recreated on every render
function getStatusStyle(status) {
  const styles = {
    Scheduled: "bg-slate-100 text-slate-700",
    "Checked in": "bg-teal-50 text-teal-800",
    "In consultation": "bg-teal-700 text-white",
    Completed: "bg-green-50 text-green-800",
    "No-show": "bg-red-50 text-red-700",
    Cancelled: "bg-slate-100 text-slate-700",
  };

  return styles[status] || "bg-slate-100 text-slate-700";
}

function getPriorityStyle(priority) {
  const styles = {
    Normal: "text-slate-600",
    High: "text-orange-700",
    Urgent: "text-red-700",
  };

  return styles[priority] || "text-slate-600";
}

function ReceptionistDashboard() {
  const navigate = useNavigate();

  const [activePage, setActivePage] = useState("Overview");

  const staff = JSON.parse(
    sessionStorage.getItem("aqueueStaff") || "null"
  );

  function handleLogout() {
    sessionStorage.removeItem("aqueueStaff");
    navigate("/staff/login", { replace: true });
  }

  return (
    <div className="min-h-screen bg-slate-50 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-white border-b border-slate-200 md:w-64 md:min-h-screen md:border-b-0 md:border-r">

        <div className="px-6 py-6 border-b border-slate-100">
          <p className="text-2xl font-bold text-teal-700">
            AQueue
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Hospital Management System
          </p>
        </div>

        <div className="p-5">
          <p className="mb-4 text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Workspace
          </p>

          <nav aria-label="Receptionist navigation" className="space-y-2">
            {navigation.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActivePage(item.name)}
                aria-current={activePage === item.name ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all duration-200 ${focusRing} ${
                  activePage === item.name
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-teal-700"
                }`}
              >
                <span aria-hidden="true" className="text-lg">{item.icon}</span>
                {item.name}
              </button>
            ))}
          </nav>
        </div>

        <div className="border-t border-slate-100 p-5 md:mt-8">
          <button
            type="button"
            onClick={handleLogout}
            className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-red-700 transition-colors duration-200 hover:bg-red-50 ${focusRing}`}
          >
            <span aria-hidden="true">↪ </span>Sign out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main id="main-content" className="min-w-0 flex-1 p-5 sm:p-8">

        {/* Header */}
        <header className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-1 text-sm text-slate-500">
              Staff Portal / Receptionist
            </p>

            <h1 className="text-2xl font-bold text-slate-800">
              {activePage}
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Welcome back, {staff?.name || "Receptionist"}.
            </p>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white px-4 py-3">
            <p className="text-xs text-slate-500">Today's date</p>
            <p className="text-sm font-semibold text-slate-800">
              {new Date().toLocaleDateString("en-NG", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </header>

        {/* Overview Cards */}
        {activePage === "Overview" && (
          <>
            <section aria-label="Today at a glance" className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {overviewCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <p className="text-sm font-medium text-slate-500">
                      {card.title}
                    </p>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-xl text-teal-700"
                    >
                      {card.icon}
                    </span>
                  </div>

                  <p className="text-3xl font-bold text-slate-800">
                    {card.value}
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    {card.description}
                  </p>
                </div>
              ))}
            </section>

            {/* Patient Queue */}
            <section
              aria-labelledby="queue-heading"
              className="overflow-hidden rounded-xl border border-slate-200 bg-white"
            >

              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                <div>
                  <h2 id="queue-heading" className="text-lg font-semibold text-slate-800">
                    Today's Patient Queue
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Overview of patients scheduled for consultation.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActivePage("Queue Management")}
                  className={`rounded-lg bg-teal-700 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-200 hover:bg-teal-800 ${focusRing}`}
                >
                  View Queue
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] text-left text-sm">
                  <caption className="sr-only">
                    Today's patient queue
                  </caption>

                  <thead className="bg-slate-50 text-xs uppercase text-slate-600">
                    <tr>
                      <th scope="col" className="px-5 py-4 font-semibold">Patient ID</th>
                      <th scope="col" className="px-5 py-4 font-semibold">Patient Name</th>
                      <th scope="col" className="px-5 py-4 font-semibold">Doctor</th>
                      <th scope="col" className="px-5 py-4 font-semibold">Appointment</th>
                      <th scope="col" className="px-5 py-4 font-semibold">Priority</th>
                      <th scope="col" className="px-5 py-4 font-semibold">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {patients.map((patient) => (
                      <tr
                        key={patient.id}
                        className="transition-colors duration-150 hover:bg-slate-50"
                      >
                        <td className="px-5 py-4 font-medium text-slate-700">
                          {patient.id}
                        </td>

                        <td className="px-5 py-4 font-medium text-slate-800">
                          {patient.name}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {patient.doctor}
                        </td>

                        <td className="px-5 py-4 text-slate-600">
                          {patient.time}
                        </td>

                        <td className={`px-5 py-4 font-medium ${getPriorityStyle(patient.priority)}`}>
                          {patient.priority}
                        </td>

                        <td className="px-5 py-4">
                          <span className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(patient.status)}`}>
                            {patient.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

              <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
                Showing {patients.length} sample patients.
              </div>

            </section>
          </>
        )}

        {/* Placeholder for other sections */}
        {activePage !== "Overview" && (
          <section className="rounded-xl border border-slate-200 bg-white p-8 text-center">
            <h2 className="text-lg font-semibold text-slate-800">
              {activePage}
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              This section will be implemented in the next development stage.
            </p>
          </section>
        )}

      </main>
    </div>
  );
}

export default ReceptionistDashboard;