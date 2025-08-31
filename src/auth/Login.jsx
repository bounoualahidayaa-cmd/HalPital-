import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

function Login() {
  const { t } = useTranslation();
  const submit = React.createRef();
  const { baseLogin, loginErrors, setLoginErrors, loginLoading, login } =
    useAuthContext();
  const { themeToggle } = useAppContext();
  const [passwordShown, setPasswordShown] = useState(false);
  const [credentials, setCredentials] = useState(baseLogin);

  useEffect(() => {
    AOS.init({
      startEvent: "DOMContentLoaded",
      easing: "ease-out-cubic",
      mirror: false,
      disable: "mobile",
      once: true,
    });

    AOS.refresh();

    window.addEventListener("resize", AOS.refresh);

    return () => {
      setLoginErrors(baseLogin);
      setCredentials(baseLogin);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };

  const handelKeyPress = (e) => {
    if (e.key === "Enter") {
      submit.current.click();
    }
  };

  const handleClick = () => {
    setLoginErrors(baseLogin);
    const newLogin = {};
    if (!/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(credentials.email)) {
      newLogin.email = t("login.form.errors.email_invalid");
    }
    if (credentials.email.trim() === "") {
      newLogin.email = t("login.form.errors.email_required");
    }
    if (credentials.password.trim() === "") {
      newLogin.password = t("login.form.errors.password_required");
    }
    if (Object.keys(newLogin).length > 0) {
      setLoginErrors(newLogin);
      return;
    }
    setPasswordShown(false);
    login(credentials);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div
        data-aos="fade-up"
        data-aos-delay="100"
        className="flex w-full max-w-5xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden transform transition-all hover:scale-[1.01] duration-300"
      >
        <div
          data-aos="fade-right"
          data-aos-delay="300"
          className="hidden md:flex md:w-1/2 bg-gradient-to-br from-teal-500 via-teal-600 to-blue-600 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white"></div>
            <div className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-white"></div>
            <div className="absolute top-40 right-10 w-20 h-20 rounded-full bg-white"></div>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-10 z-10">
            <div className="text-center">
              <div
                data-aos="zoom-in"
                data-aos-delay="600"
                className="mb-6 flex justify-center"
              >
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-user-check text-4xl"></i>
                </div>
              </div>
              <h2
                data-aos="fade-up"
                data-aos-delay="700"
                className="text-4xl font-bold mb-4"
              >
                {t("login.welcome")}
              </h2>
              <p
                data-aos="fade-up"
                data-aos-delay="800"
                className="text-white/80 max-w-xs mx-auto"
              >
                {t("login.welcome_subtitle")}
              </p>

              <div className="mt-10 text-left">
                <div
                  data-aos="fade-up"
                  data-aos-delay="900"
                  className="flex items-center mb-3"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-shield-halved text-sm"></i>
                  </div>
                  <span className="text-sm">{t("login.features.secure")}</span>
                </div>
                <div
                  data-aos="fade-up"
                  data-aos-delay="1000"
                  className="flex items-center mb-3"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-bolt text-sm"></i>
                  </div>
                  <span className="text-sm">{t("login.features.fast")}</span>
                </div>
                <div
                  data-aos="fade-up"
                  data-aos-delay="1100"
                  className="flex items-center"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-lock text-sm"></i>
                  </div>
                  <span className="text-sm">
                    {t("login.features.protection")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          data-aos="fade-left"
          data-aos-delay="300"
          className="w-full md:w-1/2 p-8 md:p-12"
        >
          <div className="max-w-md mx-auto">
            <div className="text-center mb-8">
              <h1
                data-aos="fade-down"
                data-aos-delay="400"
                className="text-3xl font-bold text-teal-600 dark:text-teal-400"
              >
                {t("login.form.title")}
              </h1>
              <p
                data-aos="fade-up"
                data-aos-delay="500"
                className="text-slate-500 dark:text-slate-400 mt-2"
              >
                {t("login.form.subtitle")}
              </p>
            </div>

            <div className="space-y-6 dark:text-white">
              <div data-aos="fade-up" data-aos-delay="600">
                <label
                  htmlFor="email"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  {t("login.form.email_label")}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    onChange={handleChange}
                    onKeyDown={handelKeyPress}
                    value={credentials.email}
                    placeholder={t("login.form.email_placeholder")}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                      loginErrors.email
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 transition-all duration-200`}
                  />
                </div>
                {loginErrors.email && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2"></i>
                    {loginErrors.email}
                  </p>
                )}
              </div>

              <div data-aos="fade-up" data-aos-delay="700">
                <div className="flex justify-between mb-2">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    {t("login.form.password_label")}
                  </label>
                  <Link
                    to="/email"
                    className="text-xs text-teal-600 dark:text-teal-400 hover:underline font-medium"
                  >
                    {t("login.form.forgot_password")}
                  </Link>
                </div>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-lock"></i>
                  </div>
                  <input
                    id="password"
                    type={passwordShown ? "text" : "password"}
                    name="password"
                    onChange={handleChange}
                    onKeyDown={handelKeyPress}
                    value={credentials.password}
                    placeholder={t("login.form.password_placeholder")}
                    className={`w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                      loginErrors.password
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
                {loginErrors.password && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2"></i>
                    {loginErrors.password}
                  </p>
                )}
              </div>

              <div data-aos="zoom-in" data-aos-delay="800" className="pt-2">
                <button
                  ref={submit}
                  onClick={handleClick}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-600 hover:from-blue-600 hover:to-teal-500 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-teal-500 dark:focus:ring-teal-400 focus:ring-opacity-50 shadow-lg"
                >
                  {loginLoading ? (
                    <span className="flex items-center justify-center">
                      {t("login.form.loading")}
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
                      {t("login.form.title")}
                    </span>
                  )}
                </button>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="900"
                className="relative my-6"
              >
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-300 dark:border-slate-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800">
                    {t("login.form.new_user")}
                  </span>
                </div>
              </div>

              <div
                data-aos="fade-up"
                data-aos-delay="1000"
                className="text-center"
              >
                <Link
                  to="/signup"
                  className="inline-flex items-center justify-center w-full py-3 px-4 border border-teal-500 dark:border-teal-400 text-teal-600 dark:text-teal-400 font-medium rounded-xl hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300"
                >
                  {t("login.form.signup_link")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
