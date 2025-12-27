import { useEffect, useState } from "react";
import { useAppContext } from "../contexts/AppApi";
import { useNavigate } from "react-router-dom";
import Select from "react-select";
import { Link } from "react-router-dom";
import { useBookingContext } from "../contexts/BookingApi";
import BookingButton from "../ui/Button";
import "aos/dist/aos.css";
import AOS from "aos";
import { useTranslation } from "react-i18next";

// Hardcoded dummy data (matches your backend structure exactly)
const dummySpecialties = [
  {
    id: 1,
    name: "Cardiology",
    description:
      "Specializes in diagnosing and treating heart and cardiovascular diseases.",
    created_at: "2025-12-12T13:03:49.000000Z",
    updated_at: "2025-12-12T13:03:49.000000Z",
  },
  {
    id: 2,
    name: "Orthopedics",
    description:
      "Focuses on the musculoskeletal system, including bones, joints, and muscles.",
    created_at: "2025-12-12T13:03:49.000000Z",
    updated_at: "2025-12-12T13:03:49.000000Z",
  },
  {
    id: 3,
    name: "Pediatrics",
    description:
      "Specializes in the health and treatment of infants, children, and adolescents.",
    created_at: "2025-12-12T13:03:49.000000Z",
    updated_at: "2025-12-12T13:03:49.000000Z",
  },
  {
    id: 4,
    name: "Dermatology",
    description:
      "Focuses on the skin, hair, and nails, diagnosing and treating various skin conditions.",
    created_at: "2025-12-12T13:03:49.000000Z",
    updated_at: "2025-12-12T13:03:49.000000Z",
  },
  {
    id: 5,
    name: "Neurology",
    description:
      "Deals with disorders of the nervous system, including the brain, spinal cord, and nerves.",
    created_at: "2025-12-12T13:03:49.000000Z",
    updated_at: "2025-12-12T13:03:49.000000Z",
  },
  {
    id: 6,
    name: "General Medicine",
    description:
      "Offers comprehensive care and treatment for a wide range of conditions affecting the body.",
    created_at: "2025-12-12T13:03:49.000000Z",
    updated_at: "2025-12-12T13:03:49.000000Z",
  },
];

const dummyUsers = [
  {
    id: 2,
    email: "alice@gmail.com",
    role_id: 2,
    email_verified_at: null,
    created_at: "2025-12-12T13:03:59.000000Z",
    updated_at: "2025-12-12T13:03:59.000000Z",
    doctor: {
      id: 1,
      firstName: "Alice",
      lastName: "Smith",
      user_id: 2,
      specialty_id: 1,
      licenseNumber: "CBZ5JV1N",
      yearsExperience: 17,
      available: 1,
      created_at: "2025-12-12T13:03:59.000000Z",
      updated_at: "2025-12-12T13:03:59.000000Z",
      specialty: dummySpecialties[0],
    },
    profile: {
      id: 1,
      profilePicture:
        "https://i.pinimg.com/736x/f2/aa/a6/f2aaa66093344d939e82576ff8913164.jpg",
      bio: null,
      phoneNumber: null,
      address: null,
      user_id: 2,
      created_at: "2025-12-12T13:03:59.000000Z",
      updated_at: "2025-12-12T13:03:59.000000Z",
    },
  },
  {
    id: 3,
    email: "bob@gmail.com",
    role_id: 2,
    doctor: {
      id: 2,
      firstName: "Bob",
      lastName: "Johnson",
      user_id: 3,
      specialty_id: 1,
      licenseNumber: "M0KLLZJT",
      yearsExperience: 11,
      available: 1,
      specialty: dummySpecialties[0],
    },
    profile: {
      id: 2,
      profilePicture:
        "https://i.pinimg.com/736x/15/10/16/15101613ffa5ebd066c76eb81523433d.jpg",
      phoneNumber: null,
      user_id: 3,
    },
  },
  {
    id: 4,
    email: "carol@gmail.com",
    role_id: 2,
    doctor: {
      id: 3,
      firstName: "Carol",
      lastName: "Williams",
      user_id: 4,
      specialty_id: 2,
      licenseNumber: "OLTA65R4",
      yearsExperience: 28,
      available: 1,
      specialty: dummySpecialties[1],
    },
    profile: {
      id: 3,
      profilePicture:
        "https://i.pinimg.com/736x/bf/c4/88/bfc48857774a0d4862d71dbbf4f108de.jpg",
      user_id: 4,
    },
  },
  {
    id: 5,
    email: "david@gmail.com",
    role_id: 2,
    doctor: {
      id: 4,
      firstName: "David",
      lastName: "Brown",
      user_id: 5,
      specialty_id: 2,
      licenseNumber: "5AVBJA9N",
      yearsExperience: 8,
      available: 1,
      specialty: dummySpecialties[1],
    },
    profile: {
      id: 4,
      profilePicture:
        "https://i.pinimg.com/736x/44/36/d0/4436d0cc064673be0e448f91c849edcb.jpg",
      user_id: 5,
    },
  },
  {
    id: 6,
    email: "eve@gmail.com",
    role_id: 2,
    doctor: {
      id: 5,
      firstName: "Eve",
      lastName: "Jones",
      user_id: 6,
      specialty_id: 2,
      licenseNumber: "OC1CT6CJ",
      yearsExperience: 22,
      available: 1,
      specialty: dummySpecialties[1],
    },
    profile: {
      id: 5,
      profilePicture:
        "https://i.pinimg.com/736x/02/43/0b/02430be183e4b16a9c0174e7a2f683bd.jpg",
      user_id: 6,
    },
  },
  {
    id: 7,
    email: "frank@gmail.com",
    role_id: 2,
    doctor: {
      id: 6,
      firstName: "Frank",
      lastName: "Garcia",
      user_id: 7,
      specialty_id: 2,
      licenseNumber: "CLRVQUNK",
      yearsExperience: 28,
      available: 1,
      specialty: dummySpecialties[1],
    },
    profile: {
      id: 6,
      profilePicture:
        "https://i.pinimg.com/736x/a7/fe/61/a7fe61399927da8077bcf27c7caa9f7c.jpg",
      user_id: 7,
    },
  },
];

function Doctors() {
  const { t } = useTranslation();
  const { themeToggle, customStyles } = useAppContext();
  const navigate = useNavigate();
  const { makeAppointment, requestLoading } = useBookingContext();

  const [specialties] = useState(dummySpecialties);
  const [origin] = useState(dummyUsers);
  const [users, setUsers] = useState(dummyUsers);
  const [specialty, setSpecialty] = useState("");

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

  const options = specialties.map((s) => ({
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

  // Filter doctors when specialty changes
  useEffect(() => {
    if (!specialty) {
      setUsers(origin);
    } else {
      setUsers(origin.filter((user) => user.doctor.specialty_id === specialty));
    }
  }, [specialty, origin]);

  // Initialize AOS (optional, keep if you use animations)
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <>
      {requestLoading && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <l-cardio
            size="60"
            stroke="4"
            speed="1.5"
            color={themeToggle ? "white" : "black"}
          />
        </div>
      )}

      <div className="w-full px-6 py-16 mx-auto max-w-7xl">
        {/* Header */}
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

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {users.map((user, index) => (
            <div
              key={user.id}
              className={`rounded-xl overflow-hidden group relative transform transition-all duration-500 hover:scale-102 hover:rotate-1 ${
                index % 3 === 0
                  ? "lg:transform lg:translate-y-6"
                  : index % 3 === 2
                  ? "lg:transform lg:-translate-y-6"
                  : ""
              }`}
              style={{ boxShadow: "0 15px 40px -15px rgba(0, 0, 0, 0.2)" }}
              data-aos={index % 2 === 0 ? "fade-up-right" : "fade-up-left"}
              data-aos-delay={150 + index * 50}
            >
              {/* Top color bar */}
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

              {/* Image Section */}
              <div className="h-80 overflow-hidden relative">
                <img
                  src={
                    // user.profile?.profilePicture
                    //   ? `/doctors/${user.profile.profilePicture}` // assuming images are in public/doctors folder
                    //   : "/api/placeholder/400/400"
                    user.profile.profilePicture
                  }
                  alt={t("doctors.card.image_alt", {
                    firstName: user.doctor.firstName,
                    lastName: user.doctor.lastName,
                  })}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent opacity-70"></div>

                {/* Specialty Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-white bg-opacity-90 dark:bg-slate-800 dark:bg-opacity-90 rounded-full shadow-lg text-xs font-medium flex items-center">
                  <span
                    className="w-2 h-2 rounded-full mr-2"
                    style={{
                      backgroundColor: themeToggle ? "#0d9488" : "#14b8a6",
                    }}
                  ></span>
                  <span className="text-slate-800 dark:text-white">
                    {t(
                      `doctors.specialties.${user.doctor.specialty?.name.toLowerCase()}`,
                      { defaultValue: user.doctor.specialty?.name }
                    )}
                  </span>
                </div>

                {/* Availability Badge */}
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

                {/* Name Overlay */}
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

              {/* Doctor Info Card */}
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
                {/* Rest of the card content remains the same... */}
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
                    <p className="text-sm truncate">
                      <span className="opacity-80">
                        {t("doctors.card.contact_label")}
                      </span>{" "}
                      <span className="font-medium">{user.email}</span>
                    </p>
                  </div>
                </div>

                {user.doctor.specialty?.description && (
                  <div className="mt-5 pt-4 border-t border-white/20 dark:border-slate-700">
                    <p className="text-sm italic leading-relaxed pl-5">
                      {t(
                        `doctors.specialties.${user.doctor.specialty.name.toLowerCase()}_description`,
                        {
                          defaultValue: user.doctor.specialty.description,
                        }
                      )}
                    </p>
                  </div>
                )}

                <div className="mt-6">
                  {user.doctor.available === 1 ? (
                    <button
                      onClick={() => makeAppointment(user.doctor.id)}
                      className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition duration-300 transform hover:-translate-y-1 flex items-center justify-center shadow-lg"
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
                      className="w-full py-2.5 px-4 bg-slate-400 text-white text-sm font-medium rounded-lg cursor-not-allowed opacity-80"
                    >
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
  );
}

export default Doctors;
