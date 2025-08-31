import React, { useEffect } from "react";
import { useAdminContext } from "../contexts/AdminContext";
import { useAppContext } from "../contexts/AppApi";

function AdminAppointments() {
  const { themeToggle } = useAppContext();
  const { getRequests, loading, requests } = useAdminContext();
  useEffect(() => {
    getRequests();
  }, []);
  return (
    <div className="text-black dark:text-white min-h-[400px]">
      {loading ? (
        <div className="flex justify-center items-center h-96">
          <div className="w-12 h-12 border-4 border-dashed rounded-full animate-spin border-orange-500 dark:border-orange-400"></div>
        </div>
      ) : requests && requests.length > 0 ? (
        <div className="grid gap-8 p-4 md:grid-cols-2">
          {requests.map((request, index) => {
            const { patientInfos, doctorInfos } = request;
            const patient = patientInfos?.patient;
            const doctor = doctorInfos?.doctor;
            const patientProfile = patientInfos?.profile;
            const doctorProfile = doctorInfos?.profile;

            return (
              <div
                key={index}
                className="bg-[#F5F5F5] dark:bg-[#1A1A1A] rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 relative">
                      <img
                        src={
                          patientProfile?.profilePicture
                            ? `http://192.168.1.9:8000/storage/patients/${patientProfile.profilePicture}`
                            : "https://i.pinimg.com/736x/83/bc/8b/83bc8b88cf6bc4b4e04d153a418cde62.jpg"
                        }
                        alt="Patient"
                        className="rounded-full w-full h-full object-cover border-2 border-[#D2691E]"
                      />
                      <i class="fa-solid fa-user-injured absolute -bottom-2 -right-2 text-[#D2691E] bg-white dark:bg-[#1A1A1A] rounded-full text-xl p-1" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">
                        {patient?.firstName} {patient?.lastName}
                      </p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Patient
                      </p>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-300 dark:border-gray-700 my-4"></div>

                {/* Doctor Info */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 relative">
                    <img
                      src={
                        doctorProfile?.profilePicture
                          ? `http://192.168.1.9:8000/storage/doctors/${doctorProfile.profilePicture}`
                          : "https://cdn-icons-png.flaticon.com/512/387/387561.png"
                      }
                      alt="Doctor"
                      className="rounded-full w-full h-full object-cover border-2 border-[#C04000]"
                    />
                    <i class="fa-solid fa-user-doctor absolute -bottom-2 -right-2 text-[#C04000] bg-white dark:bg-[#1A1A1A] rounded-full text-xl p-1" />
                  </div>
                  <div>
                    <p className="font-bold text-lg">
                      {doctor?.firstName} {doctor?.lastName}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {doctorInfos?.specialty?.name || "Doctor"}
                    </p>
                  </div>
                </div>

                {/* Set Appointment Button */}
                <div className="mt-6 flex justify-end">
                  <button className="bg-[#D2691E] hover:bg-[#b85817] dark:bg-[#C04000] dark:hover:bg-[#a03a00] text-white font-semibold py-2 px-5 rounded-lg transition">
                    Set Appointment
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="flex justify-center items-center h-96">
          <p className="text-gray-500 text-lg">No requests available.</p>
        </div>
      )}
    </div>
  );
}

export default AdminAppointments;
