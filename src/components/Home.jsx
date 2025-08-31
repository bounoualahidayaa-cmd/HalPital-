import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "../index.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const { t } = useTranslation();
  // We'll simulate navigation with a mock function
  const navigate = useNavigate();

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Set visible after a small delay for entrance animation
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  const features = [
    { id: 1, text: t("home.hero.features.appointments"), icon: "✓" },
    { id: 2, text: t("home.hero.features.consultations"), icon: "✓" },
    { id: 3, text: t("home.hero.features.no_waiting"), icon: "✓" },
    { id: 4, text: t("home.hero.features.care_plans"), icon: "✓" },
  ];

  return (
    <div className="transition-all duration-1000 ease-in-out">
      {/* Hero Section */}
      <div
        className={`px-4 py-12 md:py-24 max-w-6xl mx-auto transition-all duration-1000 ease-in-out ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-8">
            <div
              className="transition-all duration-700 delay-300"
              data-aos="fade-down"
              data-aos-duration="1500"
            >
              <h2 className="text-4xl md:text-6xl font-extrabold text-gray-900 dark:text-white">
                <span className="inline-block">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
                    <span className="italic text-5xl md:text-7xl text-gray-900 dark:text-white">
                      W
                    </span>
                    <span className="text-3xl md:text-5xl">alPital</span>
                  </span>
                </span>{" "}
                <span className="block mt-2 md:mt-4">
                  {t("home.hero.title")}
                </span>
              </h2>
            </div>

            <div
              className="transition-all duration-700 delay-700"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300">
                {t("home.hero.subtitle")}
              </p>
            </div>

            <div
              className="space-y-3 transition-all duration-700 delay-1000"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {features.map((feature) => (
                <div key={feature.id} className="flex items-center gap-3">
                  <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full bg-teal-100 text-teal-600 dark:bg-teal-900 dark:text-teal-300">
                    {feature.icon}
                  </span>
                  <p className="text-gray-700 dark:text-gray-300">
                    {feature.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-1200">
              <button
                onClick={() => navigate("/login")}
                className="px-6 py-3 bg-gradient-to-r from-blue-500 to-teal-400 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
                data-aos="zoom-in"
                data-aos-duration="1200"
              >
                {t("home.hero.buttons.book")}
              </button>

              <button
                onClick={() => navigate("/services")}
                className="px-6 py-3 bg-white border-2 border-teal-500 text-teal-600 font-medium rounded-lg shadow hover:shadow-md transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50"
                data-aos="zoom-in"
                data-aos-duration="1200"
                data-aos-delay="200"
              >
                {t("home.hero.buttons.services")}
              </button>
            </div>
          </div>

          <div
            className="hidden md:block transition-all duration-1000 delay-500"
            data-aos="fade-left"
            data-aos-duration="1500"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-teal-200 dark:from-blue-900 dark:to-teal-800 rounded-2xl transform -rotate-3"></div>
              <div className="relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl transform rotate-3">
                <div className="aspect-w-4 aspect-h-3 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden mb-6">
                  <img
                    src="/api/placeholder/600/400"
                    alt={t("home.hero.image_alt")}
                    className="object-cover h-full w-full"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {t("home.hero.trusted.title")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t("home.hero.trusted.subtitle")}
                </p>
                <div className="flex items-center space-x-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-5 h-5 text-teal-500"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-gray-600 dark:text-gray-300 ml-2">
                    {t("home.hero.trusted.rating")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <div className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {t("home.services.title")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
                {t("home.services.title_highlight")}
              </span>{" "}
              {t("home.services.title_end")}
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              {t("home.services.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service Card 1 - Booking */}
            <div
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="100"
            >
              <div className="h-3 bg-gradient-to-r from-blue-500 to-teal-400"></div>
              <div className="p-6">
                <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-teal-600 dark:text-teal-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t("home.services.cards.booking.title")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t("home.services.cards.booking.description")}
                </p>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-teal-600 dark:text-teal-400 font-medium flex items-center">
                    {t("home.services.cards.booking.link")}
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            {/* Service Card 2 - Doctors */}
            <div
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <div className="h-3 bg-gradient-to-r from-blue-500 to-teal-400"></div>
              <div className="p-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-blue-600 dark:text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t("home.services.cards.doctors.title")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t("home.services.cards.doctors.description")}
                </p>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <span
                    onClick={() => navigate("/doctors")}
                    className="text-blue-600 dark:text-blue-400 font-medium flex items-center"
                  >
                    {t("home.services.cards.doctors.link")}
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            {/* Service Card 3 - Quality */}
            <div
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <div className="h-3 bg-gradient-to-r from-blue-500 to-teal-400"></div>
              <div className="p-6">
                <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900 rounded-lg flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-teal-600 dark:text-teal-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t("home.services.cards.quality.title")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t("home.services.cards.quality.description")}
                </p>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-teal-600 dark:text-teal-400 font-medium flex items-center">
                    {t("home.services.cards.quality.link")}
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </span>
                </div>
              </div>
            </div>

            {/* Service Card 4 - Fast Response */}
            <div
              className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="400"
            >
              <div className="h-3 bg-gradient-to-r from-blue-500 to-teal-400"></div>
              <div className="p-6">
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-6">
                  <svg
                    className="w-8 h-8 text-blue-600 dark:text-blue-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {t("home.services.cards.response.title")}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {t("home.services.cards.response.description")}
                </p>
                <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                  <span className="text-blue-600 dark:text-blue-400 font-medium flex items-center">
                    {t("home.services.cards.response.link")}
                    <svg
                      className="w-4 h-4 ml-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            <div
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow"
              data-aos="zoom-in"
              data-aos-duration="1000"
              data-aos-delay="100"
            >
              <div className="text-4xl md:text-5xl font-bold text-teal-600 dark:text-teal-400 mb-2">
                {t("home.services.stats.satisfaction.value")}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {t("home.services.stats.satisfaction.label")}
              </p>
            </div>

            <div
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow"
              data-aos="zoom-in"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <div className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {t("home.services.stats.doctors.value")}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {t("home.services.stats.doctors.label")}
              </p>
            </div>

            <div
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow"
              data-aos="zoom-in"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <div className="text-4xl md:text-5xl font-bold text-teal-600 dark:text-teal-400 mb-2">
                {t("home.services.stats.support.value")}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {t("home.services.stats.support.label")}
              </p>
            </div>

            <div
              className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow"
              data-aos="zoom-in"
              data-aos-duration="1000"
              data-aos-delay="400"
            >
              <div className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {t("home.services.stats.patients.value")}
              </div>
              <p className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
                {t("home.services.stats.patients.label")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <div className="py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              {t("home.testimonials.title")}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400">
                {t("home.testimonials.title_highlight")}
              </span>{" "}
              {t("home.testimonials.title_end")}
            </h2>
            <p
              className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              {t("home.testimonials.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div
              className="bg-gray-50 dark:bg-gray-700 p-8 rounded-xl shadow relative"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="100"
            >
              <div className="absolute -top-5 left-8">
                <svg
                  className="w-10 h-10 text-teal-500 opacity-30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 pt-6">
                {t("home.testimonials.cards.one.text")}
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-800 rounded-full flex items-center justify-center text-teal-600 dark:text-teal-300 font-bold mr-4">
                  {t("home.testimonials.cards.one.initials")}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {t("home.testimonials.cards.one.name")}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t("home.testimonials.cards.one.since")}
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div
              className="bg-gray-50 dark:bg-gray-700 p-8 rounded-xl shadow relative"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              <div className="absolute -top-5 left-8">
                <svg
                  className="w-10 h-10 text-teal-500 opacity-30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 pt-6">
                {t("home.testimonials.cards.two.text")}
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 dark:bg-blue-800 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-300 font-bold mr-4">
                  {t("home.testimonials.cards.two.initials")}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {t("home.testimonials.cards.two.name")}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t("home.testimonials.cards.two.since")}
                  </p>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div
              className="bg-gray-50 dark:bg-gray-700 p-8 rounded-xl shadow relative"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="300"
            >
              <div className="absolute -top-5 left-8">
                <svg
                  className="w-10 h-10 text-teal-500 opacity-30"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 pt-6">
                {t("home.testimonials.cards.three.text")}
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-teal-100 dark:bg-teal-800 rounded-full flex items-center justify-center text-teal-600 dark:text-teal-300 font-bold mr-4">
                  {t("home.testimonials.cards.three.initials")}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white">
                    {t("home.testimonials.cards.three.name")}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {t("home.testimonials.cards.three.since")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-teal-500 to-blue-600 py-16 md:py-24 rounded-lg">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-5xl font-bold mb-6 text-white"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            {t("home.cta.title")}
          </h2>
          <p
            className="text-lg md:text-xl text-slate-50 max-w-3xl mx-auto mb-10"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="200"
          >
            {t("home.cta.subtitle")}
          </p>
          <div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="400"
          >
            <button
              onClick={() => navigate("/signup")}
              className="px-8 py-4 bg-white text-teal-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            >
              {t("home.cta.buttons.register")}
            </button>
            <button
              onClick={() => alert("Sorry a problem occured !")}
              className="px-8 py-4 bg-transparent border-2 border-white text-white font-medium rounded-lg shadow hover:shadow-md transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-white focus:ring-opacity-50"
            >
              {t("home.cta.buttons.contact")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
