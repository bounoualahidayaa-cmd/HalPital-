import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Navigate,
  Outlet,
  useLocation,
  NavLink,
  useNavigate,
} from "react-router-dom";

import {
  faCalendarAlt,
  faUserPlus,
  faPhone,
  faUserCircle,
  faSignInAlt,
  faMapMarkerAlt,
  faEnvelope,
  faStethoscope,
  faHeartbeat,
  faMedkit,
} from "@fortawesome/free-solid-svg-icons";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { useAppContext } from "../contexts/AppApi";
import { useAuthContext } from "../contexts/AuthApi";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

// import CustomToast from "./components/CustomToast";
import AOS from "aos";
import Theme from "../ui/ThemeToggle";
import NavBars from "../ui/NavBars";
import CustomToastContainer from "../ui/Toast.jsx";
import LanguageDropdown from "../PatientLanguageSelector.jsx";

function Patient({ children }) {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const { isLogged, userInfos } = useAuthContext();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);
  window.addEventListener("resize", () => {
    AOS.refresh();
  });
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const { isNavOpen, setIsNavOpen } = useAppContext();
  const [scrolled, setScrolled] = useState(false);

  const changeLanguage = (event) => {
    i18n.changeLanguage(event.target.value);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#e9e9e7] dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950 transition-all duration-300">
      <div
        className={`sticky top-0 z-30 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm"
            : "bg-transparent"
        }`}
      >
        <header className="w-full px-6 md:px-12 py-4 transition-all duration-300">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            {/* Logo */}
            <div
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => navigate("/")}
              data-aos="fade-right"
            >
              <div className="flex flex-col">
                <h1 className="font-bold text-xl md:text-2xl text-slate-800 dark:text-white tracking-tight">
                  <span className="fontClicker text-4xl sm:text-5xl text-[#00b7a7]">
                    W
                  </span>
                  <span className="font-medium">alPital</span>
                </h1>
                <span className="text-xs text-teal-600 dark:text-teal-400 font-medium tracking-wider -mt-1">
                  {t("header.logo_subtitle")}
                </span>
              </div>
            </div>

            {/* Desktop Nav - Clean and professional */}
            <nav
              className="hidden md:flex items-center space-x-8"
              data-aos="fade-down"
              data-aos-delay="100"
            >
              {[
                {
                  name: t("nav.appointments"),
                  key: "appointments",
                  icon: faCalendarAlt,
                },
                { name: t("nav.doctors"), key: "doctors", icon: faUserPlus },
              ].map(({ name, key, icon }) => (
                <NavLink
                  key={key}
                  to={`/${key}`}
                  className={({ isActive }) =>
                    `relative py-2 px-3 text-slate-700 dark:text-slate-200 font-medium transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400 flex items-center gap-2 ${
                      isActive ? "text-teal-600 dark:text-teal-400" : ""
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <FontAwesomeIcon
                        icon={icon}
                        className={`w-4 h-4 ${
                          isActive
                            ? "text-teal-600 dark:text-teal-400"
                            : "text-slate-500 dark:text-slate-400"
                        } transition-colors duration-300`}
                      />
                      {name}
                      {isActive && (
                        <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 dark:bg-teal-400"></span>
                      )}
                    </>
                  )}
                </NavLink>
              ))}

              {isLogged ? (
                <div className="relative">
                  <NavLink
                    to={`/profile/${userInfos.id}`}
                    className={({ isActive }) =>
                      `relative flex items-center gap-2 py-2 px-3 text-slate-700 dark:text-slate-200 font-medium transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400 ${
                        isActive ? "text-teal-600 dark:text-teal-400" : ""
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <div className="relative flex items-center justify-center w-8 h-8">
                          <FontAwesomeIcon
                            icon={faUserCircle}
                            className={`w-5 h-5 ${
                              isActive
                                ? "text-teal-600 dark:text-teal-400"
                                : "text-slate-600 dark:text-slate-300"
                            } transition-colors duration-300`}
                          />
                        </div>
                        <span>{t("nav.profile")}</span>
                        {isActive && (
                          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 dark:bg-teal-400"></span>
                        )}
                      </>
                    )}
                  </NavLink>
                </div>
              ) : (
                <>
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `relative py-2 px-4 flex items-center gap-2 text-slate-700 dark:text-slate-200 font-medium transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400 ${
                        isActive ? "text-teal-600 dark:text-teal-400" : ""
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <FontAwesomeIcon
                          icon={faSignInAlt}
                          size="sm"
                          className={`${
                            isActive
                              ? "text-teal-600 dark:text-teal-400"
                              : "text-slate-500 dark:text-slate-400"
                          }`}
                        />
                        {t("nav.login")}
                        {isActive && (
                          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-teal-500 dark:bg-teal-400"></span>
                        )}
                      </>
                    )}
                  </NavLink>
                  <NavLink
                    to="/signup"
                    className="px-5 py-2.5 rounded-full bg-teal-500 text-white font-medium transition-all duration-300 flex items-center gap-2 hover:bg-teal-600"
                  >
                    <FontAwesomeIcon icon={faUserPlus} size="sm" />
                    {t("nav.signup")}
                  </NavLink>
                </>
              )}
            </nav>

            <div
              className="flex items-center space-x-4"
              data-aos="fade-left"
              data-aos-delay="200"
            >
              {/* Language Selector */}
              <select
                onChange={changeLanguage}
                value={i18n.language}
                className="p-2 rounded-md bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-500 transition-all duration-300 min-w-32"
                aria-label={t("header.language_select")}
              >
                <option value="en">{t("header.languages.english")}</option>
                <option value="fr">{t("header.languages.french")}</option>
                <option value="ar">{t("header.languages.arabic")}</option>
              </select>

              {/* Theme Toggle Button */}
              <button className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-300">
                <Theme />
              </button>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-slate-700 dark:text-slate-200"
                // onClick={() => setIsNavOpen(!isNavOpen)}
              >
                <NavBars />
              </button>
            </div>
          </div>
        </header>

        {/* Mobile Nav - Clean and professional */}
        <div
          className={`md:hidden bg-white dark:bg-slate-800 px-6 transition-all duration-300 overflow-hidden ${
            isNavOpen ? "max-h-96 py-4" : "max-h-0 py-0"
          }`}
        >
          <div className="space-y-4">
            {[
              {
                name: t("nav.appointments"),
                key: "appointments",
                icon: faCalendarAlt,
              },
              { name: t("nav.doctors"), key: "doctors", icon: faUserPlus },
            ].map(({ name, key, icon }) => (
              <div
                key={key}
                className="transform transition-transform duration-300 hover:translate-x-2"
              >
                <NavLink
                  to={`/${key}`}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-3 ${
                      isActive
                        ? "text-teal-600 dark:text-teal-400 font-medium"
                        : "text-slate-700 dark:text-slate-200"
                    } text-lg transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400`
                  }
                  onClick={() => setIsNavOpen(false)}
                >
                  <FontAwesomeIcon
                    icon={icon}
                    className={`w-5 h-5 ${
                      location.pathname === `/${key}`
                        ? "text-teal-600 dark:text-teal-400"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  />
                  {name}
                </NavLink>
              </div>
            ))}

            {isLogged ? (
              <div className="transform transition-transform duration-300 hover:translate-x-2">
                <NavLink
                  to={`/profile/${userInfos.id}`}
                  className={({ isActive }) =>
                    `flex items-center gap-3 p-3 ${
                      isActive
                        ? "text-teal-600 dark:text-teal-400 font-medium"
                        : "text-slate-700 dark:text-slate-200"
                    } text-lg transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400`
                  }
                  onClick={() => setIsNavOpen(false)}
                >
                  <FontAwesomeIcon
                    icon={faUserCircle}
                    className={`w-6 h-6 ${
                      location.pathname == `/profile/${userInfos.id}`
                        ? "text-teal-600 dark:text-teal-400"
                        : "text-slate-600 dark:text-slate-300"
                    }`}
                  />
                  <span>{t("nav.profile")}</span>
                </NavLink>
              </div>
            ) : (
              <>
                <div className="transform transition-transform duration-300 hover:translate-x-2">
                  <NavLink
                    to="/login"
                    className={({ isActive }) =>
                      `flex items-center gap-3 p-3 ${
                        isActive
                          ? "text-teal-600 dark:text-teal-400 font-medium"
                          : "text-slate-700 dark:text-slate-200"
                      } text-lg transition-all duration-300 ease-in-out hover:text-teal-600 dark:hover:text-teal-400`
                    }
                    onClick={() => setIsNavOpen(false)}
                  >
                    <FontAwesomeIcon
                      icon={faSignInAlt}
                      className={`w-5 h-5 ${
                        location.pathname === "/login"
                          ? "text-teal-600 dark:text-teal-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    />
                    {t("nav.login")}
                  </NavLink>
                </div>
                <div className="mt-3">
                  <NavLink
                    to="/signup"
                    className="flex items-center justify-center gap-2 p-3 text-center rounded-lg bg-teal-500 text-white font-medium transition-all duration-300 hover:bg-teal-600"
                    onClick={() => setIsNavOpen(false)}
                  >
                    <FontAwesomeIcon icon={faUserPlus} />
                    {t("nav.signup")}
                  </NavLink>
                </div>
              </>
            )}

            {/* Quick Contact for Mobile */}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 transition-all duration-300 ease-in-out max-w-7xl mx-auto w-full">
        {/* Subtle Icon Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02] dark:opacity-[0.01]">
          <div className="absolute top-20 left-10 text-blue-500">
            <FontAwesomeIcon icon={faStethoscope} size="6x" />
          </div>
          <div className="absolute bottom-40 right-10 text-teal-500">
            <FontAwesomeIcon icon={faHeartbeat} size="5x" />
          </div>
          <div className="absolute top-1/2 left-1/3 text-blue-400">
            <FontAwesomeIcon icon={faMedkit} size="4x" />
          </div>
        </div>

        <div
          key={location.pathname}
          data-aos="fade-up"
          data-aos-duration="600"
          className="w-full"
        >
          <Outlet />
          {children}
        </div>
      </main>

      {/* Toast Container */}
      {/* <CustomToast /> */}

      {/* Footer */}
      <footer className="py-10 px-6 bg-white dark:bg-slate-800 transition-all duration-300 mt-auto border-t border-slate-100 dark:border-slate-700">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div data-aos="fade-right">
              <div className="flex items-center space-x-3 mb-4">
                <span className="font-bold text-xl text-slate-800 dark:text-white">
                  <span className="fontClicker text-3xl text-[#00b9a5]">W</span>
                  alPital
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-sm">
                {t("footer.description")}
              </p>
              <div className="flex mt-4 space-x-2">
                <a
                  href="#"
                  className="p-2 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <FontAwesomeIcon icon={faFacebookF} size="sm" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <FontAwesomeIcon icon={faTwitter} size="sm" />
                </a>
                <a
                  href="#"
                  className="p-2 bg-slate-100 dark:bg-slate-700 rounded-full text-slate-600 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                >
                  <FontAwesomeIcon icon={faInstagram} size="sm" />
                </a>
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="100">
              <h4 className="font-semibold text-slate-800 dark:text-white mb-4">
                {t("footer.quick_links.title")}
              </h4>
              <ul className="space-y-2 text-sm">
                {[
                  { key: "about", text: t("footer.quick_links.about") },
                  { key: "services", text: t("footer.quick_links.services") },
                  { key: "insurance", text: t("footer.quick_links.insurance") },
                  { key: "blog", text: t("footer.quick_links.blog") },
                  { key: "contact", text: t("footer.quick_links.contact") },
                ].map(({ key, text }) => (
                  <li key={key}>
                    <a
                      href="#"
                      className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
                    >
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div data-aos="fade-left" data-aos-delay="200">
              <h4 className="font-semibold text-slate-800 dark:text-white mb-4">
                {t("footer.contact.title")}
              </h4>
              <ul className="space-y-3 text-sm">
                <li className="flex items-start gap-2">
                  <FontAwesomeIcon
                    icon={faMapMarkerAlt}
                    className="text-teal-600 dark:text-teal-400 mt-0.5"
                  />
                  <span className="text-slate-600 dark:text-slate-400">
                    {t("footer.contact.address")}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faPhone}
                    className="text-teal-600 dark:text-teal-400"
                  />
                  <span className="text-slate-600 dark:text-slate-400">
                    {t("footer.contact.phone")}
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faEnvelope}
                    className="text-teal-600 dark:text-teal-400"
                  />
                  <span className="text-slate-600 dark:text-slate-400">
                    {t("footer.contact.email")}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 text-sm text-slate-500 dark:text-slate-500">
            <div>
              {t("footer.copyright", { year: new Date().getFullYear() })}
            </div>
            <div className="flex gap-4">
              <a
                href="#"
                className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {t("footer.links.privacy")}
              </a>
              <a
                href="#"
                className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {t("footer.links.terms")}
              </a>
              <a
                href="#"
                className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors"
              >
                {t("footer.links.accessibility")}
              </a>
            </div>
          </div>
        </div>
      </footer>
      <CustomToastContainer />
    </div>
  );
}

export default Patient;
