import { useEffect, useState } from "react";
import { useAppContext } from "../contexts/AppApi";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
function Show() {
  const { id } = useParams();
  const { themeToggle } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  useEffect(() => {
    const getDoctor = async () => {
      try {
        const response = await fetch(`http://192.168.1.9:8000/doctors/${id}`);
        if (!response.ok) {
          throw new Error("Show error occured ~");
        }
        const answer = await response.json();
        console.log(answer);
        setUser(answer.user);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getDoctor();
  }, []);
  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center mt-20">
          <l-cardio
            size="50"
            stroke="4"
            speed="1.5"
            color={themeToggle ? "white" : "black"}
          />
        </div>
      ) : user ? (
        <>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white tracking-tight border-b-2 border-[#D2691E] dark:border-[#C04000] pb-2 mb-6 w-fit mx-auto text-center">
            Doctor Profile
          </h1>

          <div className="max-w-5xl mx-auto px-6 py-10 bg-white dark:bg-[#10151B] rounded-3xl shadow-xl border border-gray-300 dark:border-[#374151] md:mt-20">
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex-shrink-0">
                <img
                  src={`http://192.168.1.9:8000/storage/doctors/${user.profile.profilePicture}`}
                  alt="doctor"
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-full object-cover border-4 border-[#D2691E] dark:border-[#C04000] shadow-lg"
                />
              </div>

              <div className="flex-1 space-y-4 text-center md:text-left">
                <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                  Dr. {user.doctor.firstName} {user.doctor.lastName}
                </h1>

                <p className="text-lg text-[#D2691E] dark:text-[#C04000] font-semibold">
                  <i className="fa-solid fa-stethoscope mr-2"></i>
                  {user.doctor.specialty.name}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 dark:text-gray-300 text-sm sm:text-base mt-4">
                  <div className="flex items-center gap-2">
                    <i className="fa-solid fa-id-card text-[#D2691E] dark:text-[#C04000]"></i>
                    <span>
                      <strong>License:</strong> {user.doctor.licenseNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="fa-solid fa-briefcase text-[#D2691E] dark:text-[#C04000]"></i>
                    <span>
                      <strong>Experience:</strong> {user.doctor.yearsExperience}{" "}
                      years
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:justify-start justify-center">
                  <Link
                    to="/appointments"
                    className="px-6 py-3 rounded-md bg-[#D2691E] dark:bg-[#C04000] text-white font-semibold hover:opacity-90 transition"
                  >
                    <i className="fa-solid fa-calendar-check mr-2"></i>
                    Book Appointment
                  </Link>

                  <Link
                    to="/doctors"
                    className="px-6 py-3 rounded-md border border-[#D2691E] dark:border-[#C04000] text-[#D2691E] dark:text-[#C04000] hover:bg-[#D2691E]/10 dark:hover:bg-[#C04000]/10 transition font-medium"
                  >
                    <i className="fa-solid fa-arrow-left mr-2"></i>
                    Back to List
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        <p className="text-center text-gray-600 dark:text-gray-400 mt-10 text-lg">
          No doctor found.
        </p>
      )}
    </>
  );
}

export default Show;
