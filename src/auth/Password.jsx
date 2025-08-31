import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useSearchParams } from "react-router-dom";
import { useAppContext } from "../contexts/AppApi";
import { useAuthContext } from "../contexts/AuthApi";
import AOS from "aos";
import "aos/dist/aos.css";

function Password() {
  const { t } = useTranslation();
  const submit = React.createRef();
  const { token } = useParams();
  const [searchQueries] = useSearchParams();
  const email = searchQueries.get("email");
  const { themeToggle } = useAppContext();
  const { baseReset, reset, resetErrors, setResetErrors, resetLoading } =
    useAuthContext();

  const [passwordShown, setPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);
  const [credentials, setCredentials] = useState(baseReset);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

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
    return () => {
      setCredentials(baseReset);
      setResetErrors(baseReset);
    };
  }, []);

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      submit.current.click();
    }
  };

  const handleClick = () => {
    setResetErrors(baseReset);
    const newReset = {};
    if (!/^(?=.*\d)[a-zA-Z\d.]{5,}$/.test(credentials.password)) {
      newReset.password =
        "The password field must contain at least one number.";
    }
    if (credentials.password.length < 5) {
      newReset.password = "The password field must be at least 5 characters";
    }
    if (credentials.password !== credentials.password_confirmation) {
      newReset.password = "The password field confirmation does not match.";
    }
    if (credentials.password.trim() === "") {
      newReset.password = "The password field is required.";
    }
    if (Object.keys(newReset).length > 0) {
      setResetErrors(newReset);
      return;
    }
    setPasswordShown(false);
    setConfirmPasswordShown(false);
    const payload = { ...credentials, token: token, email: email };
    reset(payload);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="flex w-full max-w-5xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden transform transition-all hover:scale-[1.01] duration-300"
      >
        {/* Left Side - Welcome Image & Text */}
        <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-teal-500 via-teal-600 to-blue-600 relative overflow-hidden">
          {/* Decorative patterns */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white"></div>
            <div className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-white"></div>
            <div className="absolute top-40 right-10 w-20 h-20 rounded-full bg-white"></div>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-10 z-10">
            <div
              className="text-center"
              data-aos="fade-right"
              data-aos-delay="300"
            >
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-lock-open text-4xl"></i>
                </div>
              </div>
              <h2 className="text-4xl font-bold mb-4">{t("password.title")}</h2>
              <p className="text-white/80 max-w-xs mx-auto">
                {t("password.subtitle")}
              </p>

              {/* Features list */}
              <div className="mt-10 text-left">
                <div
                  data-aos="fade-up"
                  data-aos-delay="400"
                  className="flex items-center mb-3"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-shield-halved text-sm"></i>
                  </div>
                  <span className="text-sm">
                    {t("password.features.strong")}
                  </span>
                </div>
                <div
                  data-aos="fade-up"
                  data-aos-delay="500"
                  className="flex items-center mb-3"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-bolt text-sm"></i>
                  </div>
                  <span className="text-sm">
                    {t("password.features.recovery")}
                  </span>
                </div>
                <div
                  data-aos="fade-up"
                  data-aos-delay="600"
                  className="flex items-center"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-key text-sm"></i>
                  </div>
                  <span className="text-sm">
                    {t("password.features.secure")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="max-w-md mx-auto">
            <div
              data-aos="fade-down"
              data-aos-delay="200"
              className="text-center mb-8"
            >
              <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                {t("password.form.title")}
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2">
                {t("password.form.subtitle")}
              </p>
            </div>

            <div className="space-y-6 dark:text-white">
              {/* New Password Field */}
              <div data-aos="fade-up" data-aos-delay="300">
                <label
                  htmlFor="password"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  {t("password.form.password_label")}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-lock"></i>
                  </div>
                  <input
                    id="password"
                    type={passwordShown ? "text" : "password"}
                    name="password"
                    onChange={handleChange}
                    onKeyDown={handleKeyPress}
                    value={credentials.password}
                    placeholder={t("password.form.placeholder")}
                    className={`w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                      resetErrors.password
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all duration-200`}
                  />
                  <button
                    type="button"
                    onClick={() => setPasswordShown(!passwordShown)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                  >
                    <i
                      className={`fa-solid ${
                        passwordShown ? "fa-eye-slash" : "fa-eye"
                      }`}
                    ></i>
                  </button>
                </div>
                {resetErrors.password && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2"></i>
                    {resetErrors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div data-aos="fade-up" data-aos-delay="400">
                <label
                  htmlFor="password_confirmation"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  {t("password.form.confirm_label")}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-check-double"></i>
                  </div>
                  <input
                    id="password_confirmation"
                    type={confirmPasswordShown ? "text" : "password"}
                    name="password_confirmation"
                    onChange={handleChange}
                    onKeyDown={handleKeyPress}
                    value={credentials.password_confirmation}
                    placeholder={t("password.form.placeholder")}
                    className="w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setConfirmPasswordShown(!confirmPasswordShown)
                    }
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-all"
                  >
                    <i
                      className={`fa-solid ${
                        confirmPasswordShown ? "fa-eye-slash" : "fa-eye"
                      }`}
                    ></i>
                  </button>
                </div>
              </div>

              {/* Password Requirements */}
              <div
                data-aos="fade-up"
                data-aos-delay="500"
                className="bg-slate-50 dark:bg-slate-700/50 p-4 rounded-lg border border-slate-200 dark:border-slate-600"
              >
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                  {t("password.form.requirements.title")}
                </p>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <li className="flex items-center">
                    <i className="fa-solid fa-check text-green-500 mr-2"></i>
                    {t("password.form.requirements.length")}
                  </li>
                  <li className="flex items-center">
                    <i className="fa-solid fa-check text-green-500 mr-2"></i>
                    {t("password.form.requirements.number")}
                  </li>
                </ul>
              </div>

              {/* Submit Button */}
              <div data-aos="fade-up" data-aos-delay="600" className="pt-2">
                <button
                  ref={submit}
                  onClick={handleClick}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-blue-600 hover:to-teal-500 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:ring-opacity-50 shadow-lg"
                >
                  {resetLoading ? (
                    <span className="flex items-center justify-center">
                      {t("password.form.loading")}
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
                      {t("password.form.submit")}
                      <i className="fa-solid fa-key ml-2"></i>
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Password;
