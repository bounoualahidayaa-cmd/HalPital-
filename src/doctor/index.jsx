import { useEffect, useState } from "react";
import { useDoctorContext } from "../contexts/DoctorApi";
import { useAppContext } from "../contexts/AppApi";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { Link } from "react-router-dom";
import domain from "../backend/domain";
import { useBookingContext } from "../contexts/BookingApi";
import BookingButton from "../ui/Button";
import "aos/dist/aos.css";
import AOS from "aos";
import { useTranslation } from "react-i18next";

function Doctors() {
  const { t } = useTranslation();
  const { themeToggle, customStyles } = useAppContext();
  const navigate = useNavigate();
  const {
    getDoctors,
    origin,
    users,
    setUsers,
    loading,
    getSpecialties,
    specialties,
  } = useDoctorContext();
  const { makeAppointment, requestLoading } = useBookingContext();
  const handelIcon = (id) => {
    switch (id) {
      case 1:
        return "specialties/cardio.png";
      case 2:
        return "specialties/orthopedic.png";
      case 3:
        return "specialties/pediatric.png";
      case 4:
        return "specialties/dermatology.png";
      case 5:
        return "specialties/neurology.png";
      case 6:
        return "specialties/general.png";
      default:
        return "";
    }
  };
  const lightThemeColor = "#D2691E";
  const darkThemeColor = "#C04000";
  const [specialty, setSpecialty] = useState("");
  const options =
    specialties &&
    specialties.map((s) => ({
      value: s.id,
      label: (
        <div className="flex items-center gap-2">
          <img src={`${handelIcon(s.id)}`} alt="" className="w-5 h-5" />
          <span>
            {t(`doctors.specialties.${s.name.toLowerCase()}`, {
              defaultValue: s.name,
            })}
          </span>
        </div>
      ),
    }));

  useEffect(() => {
    if (!specialties) {
      getSpecialties();
    }
    if (!users) {
      getDoctors();
    }
  }, []);
  useEffect(() => {
    if (!specialty) {
      setUsers(origin);
      return;
    } else {
      setUsers(origin.filter((user) => user.doctor.specialty_id == specialty));
    }
  }, [specialty]);
  return (
    <>
      {loading ? (
        <div className="flex items-center justify-center min-h-[70vh]">
          <l-cardio
            size="55"
            stroke="4"
            speed="1.5"
            color={themeToggle ? "white" : "black"}
          />
        </div>
      ) : users ? (
        <>
          {requestLoading && (
            <div className="flex items-center justify-center">
              <l-cardio
                size="40"
                stroke="4"
                speed="1.5"
                color={themeToggle ? "white" : "black"}
              />
            </div>
          )}
          <div className="w-full px-6 py-16 mx-auto max-w-7xl">
            <div
              className="text-center mb-20"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <span className="text-sm uppercase tracking-wider font-semibold text-teal-600 dark:text-teal-400 mb-3 inline-block">
                {t("doctors.header.tagline")}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 relative inline-block">
                <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-200">
                  {t("doctors.header.title")}
                </span>
                <span className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-teal-400 to-blue-500 dark:from-teal-500 dark:to-blue-600 -z-10 transform -rotate-1"></span>
              </h2>
              <p className="text-slate-600 dark:text-slate-300 max-w-2xl mx-auto text-lg">
                {t("doctors.header.subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {users &&
                users.map((user, index) => (
                  <div
                    key={user.id}
                    className={`rounded-xl overflow-hidden group relative transform transition-all duration-500 hover:scale-102 hover:rotate-1 ${
                      index % 3 === 0
                        ? "lg:transform lg:translate-y-6"
                        : index % 3 === 2
                        ? "lg:transform lg:-translate-y-6"
                        : ""
                    }`}
                    style={{
                      boxShadow: "0 15px 40px -15px rgba(0, 0, 0, 0.2)",
                    }}
                    data-aos={
                      index % 2 === 0 ? "fade-up-right" : "fade-up-left"
                    }
                    data-aos-delay={150 + index * 50}
                    data-aos-duration="1000"
                  >
                    {/* Color Accent Top Bar with Gradient - Updated colors */}
                    <div
                      className="h-3"
                      style={{
                        background: themeToggle
                          ? index % 2 !== 0
                            ? "linear-gradient(to right, #0d9488, #2563eb)"
                            : "linear-gradient(to right, #0f766e, #1e40af)"
                          : index % 2 === 0
                          ? "linear-gradient(to right, #14b8a6, #3b82f6)"
                          : "linear-gradient(to right, #0d9488, #2563eb)",
                      }}
                    ></div>

                    {/* Doctor Image with Enhanced Overlay */}
                    <div className="h-80 overflow-hidden relative">
                      <img
                        src={
                          user.profile?.profilePicture
                            ? `http://${domain}:8000/storage/doctors/${user.profile.profilePicture}`
                            : "/api/placeholder/400/400"
                        }
                        alt={t("doctors.card.image_alt", {
                          firstName: user.doctor.firstName,
                          lastName: user.doctor.lastName,
                        })}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-70"></div>

                      {/* Specialty Badge - Updated colors */}
                      <div className="absolute top-4 left-4 px-3 py-1 bg-white bg-opacity-90 dark:bg-slate-800 dark:bg-opacity-90 rounded-full shadow-lg text-xs font-medium flex items-center">
                        <span
                          className="w-2 h-2 rounded-full mr-2"
                          style={{
                            backgroundColor: themeToggle
                              ? "#0d9488" // teal-600
                              : "#14b8a6", // teal-500
                          }}
                        ></span>
                        <span className="text-slate-800 dark:text-white">
                          {t(
                            `doctors.specialties.${user.doctor.specialty?.name.toLowerCase()}`,
                            {
                              defaultValue: user.doctor.specialty?.name,
                            }
                          )}
                        </span>
                      </div>

                      {/* Availability Badge - Updated colors */}
                      {user.doctor.available === 1 ? (
                        <div className="absolute top-4 right-4 bg-teal-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center">
                          <div className="w-2 h-2 bg-white rounded-full mr-1 animate-pulse"></div>
                          {t("doctors.card.available")}
                        </div>
                      ) : (
                        <div className="absolute top-4 right-4 bg-slate-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg flex items-center">
                          <div className="w-2 h-2 bg-white rounded-full mr-1"></div>
                          {t("doctors.card.unavailable")}
                        </div>
                      )}

                      {/* Name Overlay with Enhanced Style */}
                      <div className="absolute bottom-0 left-0 right-0 p-5 text-white bg-gradient-to-t from-black/90 to-transparent">
                        <h3
                          className="text-2xl font-bold tracking-tight hover:underline cursor-pointer"
                          onClick={() => navigate(`/profile/${user.id}`)}
                        >
                          {t("doctors.card.doctor_name", {
                            firstName: user.doctor.firstName,
                            lastName: user.doctor.lastName,
                          })}
                        </h3>
                        <div className="flex items-center mt-1">
                          <svg
                            className="w-4 h-4 mr-1 text-teal-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                          </svg>
                          <span className="text-sm">
                            {t("doctors.card.experience", {
                              years: user.doctor.yearsExperience,
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Doctor Information with Improved Styling - Updated colors */}
                    <div
                      className={`p-7 relative overflow-hidden ${
                        themeToggle
                          ? index % 2 === 0
                            ? "bg-slate-800 text-white"
                            : "bg-slate-700 text-white"
                          : index % 2 === 0
                          ? "bg-teal-600 text-white"
                          : "bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                      }`}
                    >
                      {/* Background Pattern */}
                      <div className="absolute right-0 bottom-0 opacity-5">
                        <svg
                          width="120"
                          height="120"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M19 3H5c-1.1 0-1.99.9-1.99 2L3 19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-1 11h-4v4h-4v-4H6v-4h4V6h4v4h4v4z" />
                        </svg>
                      </div>

                      <div className="flex flex-col space-y-4 relative z-10">
                        <div className="flex items-center">
                          <svg
                            className="w-5 h-5 mr-3 opacity-80"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 4h3a3 3 0 006 0h3a2 2 0 012 2v9a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2zm2.5 7a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm2.45 4a2.5 2.5 0 10-4.9 0h4.9zM12 9a1 1 0 100 2h3a1 1 0 100-2h-3zm-1 4a1 1 0 011-1h2a1 1 0 110 2h-2a1 1 0 01-1-1z"
                              clipRule="evenodd"
                            ></path>
                          </svg>
                          <p className="text-sm">
                            <span className="opacity-80">
                              {t("doctors.card.license_label")}
                            </span>{" "}
                            <span className="font-bold">
                              {user.doctor.licenseNumber}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center">
                          <svg
                            className="w-5 h-5 mr-3 opacity-80"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
                          </svg>
                          <p className="text-sm truncate max-w-full">
                            <span className="opacity-80">
                              {t("doctors.card.contact_label")}
                            </span>{" "}
                            <span className="font-medium">{user.email}</span>
                          </p>
                        </div>

                        {user.profile?.phoneNumber && (
                          <div className="flex items-center">
                            <svg
                              className="w-5 h-5 mr-3 opacity-80"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path d="M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2V7a5 5 0 00-5-5zm0 2a3 3 0 013 3v2H7V7a3 3 0 013-3z" />
                            </svg>
                            <p className="text-sm">
                              <span className="opacity-80">
                                {t("doctors.card.phone_label")}
                              </span>{" "}
                              <span className="font-medium">
                                {user.profile.phoneNumber}
                              </span>
                            </p>
                          </div>
                        )}
                      </div>

                      {user.doctor.specialty?.description && (
                        <div className="mt-5 pt-4 border-t border-white/20 dark:border-slate-700">
                          <div className="relative">
                            <svg
                              className="absolute -top-3 -left-1 w-8 h-8 opacity-20"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M14.645 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4.636v10h-9.636zm-14.645 0V7.39c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10H0z" />
                            </svg>
                            <p className="text-sm italic leading-relaxed pl-5xl">
                              {t(
                                `doctors.specialties.${user.doctor.specialty?.name.toLowerCase()}_description`,
                                {
                                  defaultValue:
                                    user.doctor.specialty?.description,
                                }
                              )}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="mt-6 flex items-center space-x-3">
                        {user.doctor.available === 1 ? (
                          <button
                            onClick={() => makeAppointment(user.doctor.id)}
                            className="flex-1 py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition duration-300 transform hover:-translate-y-1 flex items-center justify-center shadow-lg"
                          >
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                            {t("doctors.card.book_button")}
                          </button>
                        ) : (
                          <button
                            disabled
                            className="flex-1 py-2.5 px-4 bg-slate-400 text-white text-sm font-medium rounded-lg cursor-not-allowed flex items-center justify-center shadow-lg opacity-80"
                          >
                            <svg
                              className="w-4 h-4 mr-2"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                                clipRule="evenodd"
                              ></path>
                            </svg>
                            {t("doctors.card.unavailable_button")}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </>
      ) : (
        <>{t("doctors.no_doctors")}</>
      )}
    </>
  );
}

export default Doctors;
