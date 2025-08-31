import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";
import { Link } from "react-router-dom";
import AOS from "aos";

function Email() {
  const { t } = useTranslation();
  const submit = React.createRef();
  const { themeToggle } = useAppContext();
  const {
    baseEmail,
    email: sendEmail,
    emailErrors,
    emailSuccess,
    emailLoading,
    setEmailErrors,
    setEmailSuccess,
  } = useAuthContext();
  const [credentials, setCredentials] = useState(baseEmail);

  useEffect(() => {
    AOS.init({
      // Global settings
      startEvent: "DOMContentLoaded",
      easing: "ease-out-cubic",
      mirror: false,
      disable: "mobile", // Disable on mobile devices to improve performance
      once: true, // Whether animation should happen only once
    });

    // Refresh AOS when component mounts
    AOS.refresh();

    // Handle resize events to ensure animations work properly on viewport changes
    window.addEventListener("resize", AOS.refresh);
    setCredentials(baseEmail);
    setEmailErrors(baseEmail);
    setEmailSuccess("");
  }, []);

  const handelKeyPress = (e) => {
    if (e.key === "Enter") {
      submit.current.click();
    }
  };

  const handleClick = () => {
    setEmailSuccess("");
    setEmailErrors(baseEmail);
    const newEmail = {};
    if (!/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(credentials.email)) {
      newEmail.email = "The email field must be a valid email address.";
    }
    if (credentials.email.trim() === "") {
      newEmail.email = "The email field is required.";
    }
    if (Object.keys(newEmail).length > 0) {
      setEmailErrors(newEmail);
      return;
    }
    sendEmail(credentials);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="flex w-full max-w-4xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden transform transition-all hover:scale-[1.01] duration-300"
      >
        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="max-w-md mx-auto">
            <div
              data-aos="fade-down"
              data-aos-delay="300"
              className="text-center mb-8"
            >
              <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                {t("email.form.title")}
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2">
                {t("email.form.subtitle")}
              </p>
            </div>

            <div className="space-y-6 dark:text-white">
              {/* Email Field */}
              <div data-aos="fade-up" data-aos-delay="400">
                <label
                  htmlFor="email"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  {t("email.form.email_label")}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-envelope" />
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={credentials.email}
                    onChange={(e) => {
                      const { value } = e.target;
                      setCredentials({ ...credentials, email: value });
                    }}
                    onKeyDown={handelKeyPress}
                    placeholder={t("email.form.email_placeholder")}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                      emailErrors.email
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all duration-200`}
                  />
                </div>
                {emailErrors.email && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2" />
                    {emailErrors.email}
                  </p>
                )}
                {emailSuccess && (
                  <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-check mr-2" />
                    {emailSuccess}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-2" data-aos="fade-up" data-aos-delay="500">
                <button
                  ref={submit}
                  onClick={handleClick}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-500 hover:from-teal-600 hover:to-blue-600 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:ring-opacity-50 shadow-lg"
                >
                  {emailLoading ? (
                    <span className="flex items-center justify-center">
                      {t("email.form.loading")}
                      <l-cardio
                        size="25"
                        stroke="4"
                        speed="1.5"
                        color="white"
                        className="ms-5"
                      />
                    </span>
                  ) : (
                    <span className="flex items-center justify-center">
                      {t("email.form.submit")}
                      <i className="fa-solid fa-paper-plane ml-2" />
                    </span>
                  )}
                </button>
              </div>

              {/* Divider */}
              <div
                className="relative my-6"
                data-aos="fade"
                data-aos-delay="600"
              >
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-300 dark:border-slate-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800">
                    {t("email.form.remember")}
                  </span>
                </div>
              </div>

              {/* Login Link */}
              <div
                className="text-center"
                data-aos="fade-up"
                data-aos-delay="700"
              >
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center w-full py-3 px-4 border border-teal-500 dark:border-teal-400 text-teal-600 dark:text-teal-400 font-medium rounded-xl hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300"
                >
                  {t("email.form.login_link")}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Illustration & Text */}
        <div
          className="hidden md:flex md:w-1/2 bg-gradient-to-br from-teal-500 via-blue-500 to-teal-600 relative overflow-hidden"
          data-aos="fade-left"
          data-aos-delay="200"
        >
          {/* Decorative patterns with separate animations */}
          <div className="absolute inset-0 opacity-10">
            <div
              className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white"
              data-aos="fade-down-right"
              data-aos-delay="600"
              data-aos-duration="1000"
            ></div>
            <div
              className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-white"
              data-aos="fade-up-left"
              data-aos-delay="800"
              data-aos-duration="1000"
            ></div>
            <div
              className="absolute top-40 right-10 w-20 h-20 rounded-full bg-white"
              data-aos="zoom-in"
              data-aos-delay="1000"
              data-aos-duration="1000"
            ></div>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-10 z-10">
            <div className="text-center">
              <div
                className="mb-6 flex justify-center"
                data-aos="zoom-in"
                data-aos-delay="300"
              >
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-key text-4xl" />
                </div>
              </div>
              <h2
                className="text-4xl font-bold mb-4"
                data-aos="fade-up"
                data-aos-delay="400"
              >
                {t("email.title")}
              </h2>
              <p
                className="text-white/80 max-w-xs mx-auto"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                {t("email.subtitle")}
              </p>

              {/* Process info with staggered animations */}
              <div className="mt-10 text-left">
                <div
                  className="flex items-center mb-3"
                  data-aos="fade-right"
                  data-aos-delay="600"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-envelope text-sm" />
                  </div>
                  <span className="text-sm">{t("email.steps.enter")}</span>
                </div>
                <div
                  className="flex items-center mb-3"
                  data-aos="fade-right"
                  data-aos-delay="800"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-paper-plane text-sm" />
                  </div>
                  <span className="text-sm">{t("email.steps.receive")}</span>
                </div>
                <div
                  className="flex items-center"
                  data-aos="fade-right"
                  data-aos-delay="1000"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-lock-open text-sm" />
                  </div>
                  <span className="text-sm">{t("email.steps.create")}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Email;
