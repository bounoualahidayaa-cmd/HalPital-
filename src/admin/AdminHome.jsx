import React, { useEffect } from "react";
import { useAdminContext } from "../contexts/AdminContext";
import BarChartComponent from "./charts/BarChartComponent ";
import StatCard from "./StatCard";
import { useAppContext } from "../contexts/AppApi";

function AdminHome() {
  const { themeToggle } = useAppContext();
  const {
    stats,
    doctorsCount,
    patientsCount,
    statLoading,
    labels,
    data,
    todayAppointments,
    todayInscriptions,
    getStats,
  } = useAdminContext();

  useEffect(() => {
    if (!stats) {
      getStats();
    }
  }, []);

  if (statLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-64 w-full py-12 mt-25">
        <l-cardio
          size="40"
          stroke="4"
          speed="1.5"
          color={themeToggle ? "white" : "black"}
        />
      </div>
    );
  }

  if (stats) {
    return (
      <div className="p-6 space-y-6">
        {/* Chart Section */}
        <div className="p-4 mb-6">
          {labels && data ? (
            <BarChartComponent
              title="Appointments Over the Year"
              labels={labels}
              data={data}
            />
          ) : (
            <div className="flex justify-center items-center h-64">
              <div className="animate-pulse text-slate-400 dark:text-slate-500">
                Loading chart data...
              </div>
            </div>
          )}
        </div>

        {/* Stats Section */}
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-3">
            Overview Statistics
          </h2>

          {doctorsCount && patientsCount ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard
                title="Total Doctors"
                value={doctorsCount}
                icon="fa-user-doctor"
                color="bg-teal-500"
                trend="+8%"
                delay="100"
              />
              <StatCard
                title="Total Patients"
                value={patientsCount}
                icon="fa-hospital-user"
                color="bg-blue-500"
                trend="+15%"
                delay="200"
              />
              <StatCard
                title="Today's Appointments"
                value={todayAppointments}
                icon="fa-calendar-check"
                color="bg-purple-500"
                trend="+1%"
                delay="300"
              />
              <StatCard
                title="New Registrations"
                value={todayInscriptions}
                icon="fa-user-plus"
                color="bg-emerald-500"
                trend="+2%"
                delay="400"
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="h-32 bg-slate-100 dark:bg-slate-700 rounded-xl animate-pulse"
                ></div>
              ))}
            </div>
          )}
        </div>

        {/* Additional content sections could go here */}
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-24 my-10 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-100 dark:border-slate-700">
        <div className="mb-6 w-24 h-24 flex items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 shadow-inner">
          <i className="fa-solid fa-chart-column text-4xl text-teal-500 dark:text-teal-400"></i>
        </div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-3">
          No Statistics Found
        </h2>
        <p className="text-slate-500 dark:text-slate-400 max-w-md mb-6">
          We couldn't retrieve the statistics data at this time
        </p>
        <button
          onClick={() => getStats()}
          className="px-6 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg transition-colors duration-200 flex items-center gap-2 shadow-md hover:shadow-lg"
        >
          <i className="fa-solid fa-rotate"></i>
          <span>Retry</span>
        </button>
      </div>
    );
  }
}

export default AdminHome;
