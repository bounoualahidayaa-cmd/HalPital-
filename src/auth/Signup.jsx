import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";
import AOS from "aos";

function Signup() {
  const submit = React.createRef();
  const { themeToggle } = useAppContext();
  const { baseSignup, signup, signupErrors, setSignupErrors, signupLoading } =
    useAuthContext();
  const [passwordShown, setPasswordShown] = useState(false);
  const [confirmPasswordShown, setConfirmPasswordShown] = useState(false);
  const [credentials, setCredentials] = useState(baseSignup);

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
      setCredentials(baseSignup);
      setSignupErrors(baseSignup);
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
    setSignupErrors(baseSignup);
    const newSignup = {};
    if (!/^[A-Z][a-zA-Z]{1,24}$/.test(credentials.firstName)) {
      newSignup.firstName = "The first name field format is invalid.";
    }
    if (credentials.firstName.trim() === "") {
      newSignup.firstName = "The first name field is required.";
    }
    if (!/^[A-Z][a-zA-Z]{1,24}$/.test(credentials.lastName)) {
      newSignup.lastName = "The last name field format is invalid.";
    }
    if (credentials.lastName.trim() === "") {
      newSignup.lastName = "The last name field is required.";
    }
    if (!/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(credentials.email)) {
      newSignup.email = "The email field must be a valid email address.";
    }
    if (credentials.email.trim() === "") {
      newSignup.email = "The email field is required.";
    }
    if (!/^(?=.*\d)[a-zA-Z\d.]{5,}$/.test(credentials.password)) {
      newSignup.password =
        "The password field must contain at least one number.";
    }
    if (credentials.password.length < 5) {
      newSignup.password = "The password field must be at least 5 characters";
    }
    if (credentials.password !== credentials.password_confirmation) {
      newSignup.password = "The password field confirmation does not match.";
    }
    if (credentials.password.trim() === "") {
      newSignup.password = "The password field is required.";
    }
    if (
      !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(
        credentials.birthDate
      )
    ) {
      newSignup.birthDate = "The birth date field format is invalid.";
    } else {
      const birthDate = new Date(credentials.birthDate);
      if (birthDate < new Date("1900-01-01")) {
        newSignup.birthDate =
          "The birth date field must be a date after 1900-01-01.";
      }
      if (birthDate > new Date()) {
        newSignup.birthDate =
          "The birth date field must be a date before today.";
      }
    }

    if (credentials.gender !== "male" && credentials.gender !== "female") {
      newSignup.gender = "The selected gender is invalid.";
    }
    if (credentials.gender.trim() === "") {
      newSignup.gender = "The gender field is required.";
    }

    if (Object.keys(newSignup).length > 0) {
      setSignupErrors(newSignup);
      return;
    }
    setPasswordShown(false);
    setConfirmPasswordShown(false);
    signup(credentials);
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-10">
      <div
        data-aos="fade-up"
        data-aos-offset="0"
        data-aos-duration="800"
        data-aos-once="true"
        className="flex w-full max-w-5xl bg-white dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden transform transition-all hover:scale-[1.01] duration-300"
      >
        {/* Left Side - Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12">
          <div className="max-w-md mx-auto text-black dark:text-white">
            <div
              data-aos="fade-down"
              data-aos-offset="0"
              data-aos-duration="800"
              data-aos-once="true"
              className="text-center mb-8"
            >
              <h1 className="text-3xl font-bold text-teal-600 dark:text-teal-400">
                Sign Up
              </h1>
              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Create your account and get started today!
              </p>
            </div>

            <div className="space-y-5 dark:text-white">
              {/* First & Last Name - Two Columns */}
              <div
                data-aos="fade-right"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {/* First Name Field */}
                <div>
                  <label
                    htmlFor="firstName"
                    className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                  >
                    First Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <input
                      id="firstName"
                      name="firstName"
                      value={credentials.firstName}
                      onChange={(e) => {
                        const { value } = e.target;
                        setCredentials({
                          ...credentials,
                          firstName:
                            value.charAt(0).toUpperCase() + value.slice(1),
                        });
                      }}
                      onKeyDown={handelKeyPress}
                      placeholder="John"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                        signupErrors.firstName
                          ? "border-red-500 dark:border-red-500"
                          : "border-slate-200 dark:border-slate-600"
                      } focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 transition-all duration-200`}
                    />
                  </div>
                  {signupErrors.firstName && (
                    <p className="text-sm text-red-600 mt-2 flex items-center">
                      <i className="fa-solid fa-circle-exclamation mr-2"></i>
                      {signupErrors.firstName}
                    </p>
                  )}
                </div>

                {/* Last Name Field */}
                <div>
                  <label
                    htmlFor="lastName"
                    className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                  >
                    Last Name
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                      <i className="fa-solid fa-user"></i>
                    </div>
                    <input
                      id="lastName"
                      name="lastName"
                      value={credentials.lastName}
                      onChange={(e) => {
                        const { value } = e.target;
                        setCredentials({
                          ...credentials,
                          lastName:
                            value.charAt(0).toUpperCase() + value.slice(1),
                        });
                      }}
                      onKeyDown={handelKeyPress}
                      placeholder="Doe"
                      className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border  ${
                        signupErrors.lastName
                          ? "border-red-500 dark:border-red-500"
                          : "border-slate-200 dark:border-slate-600"
                      } focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 transition-all duration-200`}
                    />
                  </div>
                  {signupErrors.lastName && (
                    <p className="text-sm text-red-600 mt-2 flex items-center">
                      <i className="fa-solid fa-circle-exclamation mr-2"></i>
                      {signupErrors.lastName}
                    </p>
                  )}
                </div>
              </div>

              {/* Email Field */}
              <div
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                data-aos-anchor-placement="top-bottom"
              >
                <label
                  htmlFor="email"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  Email Address
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={credentials.email}
                    onChange={handleChange}
                    onKeyDown={handelKeyPress}
                    placeholder="you@example.com"
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                      signupErrors.email
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 transition-all duration-200`}
                  />
                </div>
                {signupErrors.email && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2"></i>
                    {signupErrors.email}
                  </p>
                )}
              </div>

              {/* Birth Date Field */}
              <div
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                data-aos-anchor-placement="top-bottom"
              >
                <label
                  htmlFor="birthDate"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  Birth Date
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-calendar"></i>
                  </div>
                  <input
                    id="birthDate"
                    type="date"
                    name="birthDate"
                    value={credentials.birthDate}
                    onChange={handleChange}
                    onKeyDown={handelKeyPress}
                    className={`w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                      signupErrors.birthDate
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 transition-all duration-200`}
                  />
                </div>
                {signupErrors.birthDate && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2"></i>
                    {signupErrors.birthDate}
                  </p>
                )}
              </div>

              {/* Gender Field */}
              <div
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                data-aos-anchor-placement="top-bottom"
              >
                <label className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300">
                  Gender
                </label>
                <div className="flex space-x-4">
                  <div className="flex items-center">
                    <input
                      id="male"
                      type="radio"
                      name="gender"
                      value="male"
                      checked={credentials.gender === "male"}
                      onChange={handleChange}
                      className="w-4 h-4 text-teal-600 border-slate-300 focus:ring-teal-600 dark:focus:ring-teal-400"
                    />
                    <label
                      htmlFor="male"
                      className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Male
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      id="female"
                      type="radio"
                      name="gender"
                      value="female"
                      checked={credentials.gender === "female"}
                      onChange={handleChange}
                      className="w-4 h-4 text-teal-600 border-slate-300 focus:ring-teal-600 dark:focus:ring-teal-400"
                    />
                    <label
                      htmlFor="female"
                      className="ml-2 text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Female
                    </label>
                  </div>
                </div>
                {signupErrors.gender && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2"></i>
                    {signupErrors.gender}
                  </p>
                )}
              </div>

              {/* Password Field */}
              <div
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                data-aos-anchor-placement="top-bottom"
              >
                <label
                  htmlFor="password"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-lock"></i>
                  </div>
                  <input
                    id="password"
                    type={passwordShown ? "text" : "password"}
                    name="password"
                    value={credentials.password}
                    onChange={handleChange}
                    onKeyDown={handelKeyPress}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border ${
                      signupErrors.password
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-600"
                    } focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 transition-all duration-200`}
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
                {signupErrors.password && (
                  <p className="text-sm text-red-600 mt-2 flex items-center">
                    <i className="fa-solid fa-circle-exclamation mr-2"></i>
                    {signupErrors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password Field */}
              <div
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                data-aos-anchor-placement="top-bottom"
              >
                <label
                  htmlFor="password_confirmation"
                  className="text-sm font-medium block mb-2 text-slate-700 dark:text-slate-300"
                >
                  Confirm Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                    <i className="fa-solid fa-shield-halved"></i>
                  </div>
                  <input
                    id="password_confirmation"
                    type={confirmPasswordShown ? "text" : "password"}
                    name="password_confirmation"
                    value={credentials.password_confirmation}
                    onChange={handleChange}
                    onKeyDown={handelKeyPress}
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-12 py-3 rounded-xl bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 transition-all duration-200`}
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

              {/* Submit Button */}
              <div
                data-aos="zoom-in"
                data-aos-offset="0"
                data-aos-duration="700"
                data-aos-once="true"
                className="pt-2"
              >
                <button
                  onClick={handleClick}
                  className="w-full bg-gradient-to-r from-teal-500 to-blue-500 hover:from-blue-500 hover:to-teal-500 text-white font-semibold py-3.5 px-4 rounded-xl transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-teal-600 dark:focus:ring-teal-400 focus:ring-opacity-50 shadow-lg"
                >
                  {signupLoading ? (
                    <span className="flex items-center justify-center">
                      Creating account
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
                      Create Account
                      <i className="fa-solid fa-user-plus ml-2"></i>
                    </span>
                  )}
                </button>
              </div>

              {/* Divider */}
              <div
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                className="relative my-6"
              >
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-300 dark:border-slate-600"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800">
                    Already have an account?
                  </span>
                </div>
              </div>

              {/* Login Link */}
              <div
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="600"
                data-aos-once="true"
                className="text-center"
              >
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center w-full py-3 px-4 border border-teal-600 dark:border-teal-400 text-teal-600 dark:text-teal-400 font-medium rounded-xl hover:bg-teal-50 dark:hover:bg-slate-700 transition-all duration-300"
                >
                  Login to your account
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Welcome Image & Text */}
        <div
          data-aos="fade-left"
          data-aos-offset="0"
          data-aos-duration="800"
          data-aos-once="true"
          className="hidden md:flex md:w-1/2 bg-gradient-to-br from-teal-500 via-teal-400 to-blue-500 relative overflow-hidden"
        >
          {/* Decorative patterns */}
          <div className="absolute inset-0 opacity-10">
            <div
              data-aos="fade-down-right"
              data-aos-offset="0"
              data-aos-duration="1000"
              data-aos-once="true"
              className="absolute top-0 left-0 w-40 h-40 rounded-full bg-white"
            ></div>
            <div
              data-aos="fade-up-left"
              data-aos-offset="0"
              data-aos-duration="1000"
              data-aos-once="true"
              className="absolute bottom-20 right-10 w-32 h-32 rounded-full bg-white"
            ></div>
            <div
              data-aos="zoom-in"
              data-aos-offset="0"
              data-aos-duration="1000"
              data-aos-once="true"
              className="absolute top-40 right-10 w-20 h-20 rounded-full bg-white"
            ></div>
          </div>

          <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-10 z-10">
            <div className="text-center">
              <div
                data-aos="zoom-in"
                data-aos-offset="0"
                data-aos-duration="800"
                data-aos-once="true"
                className="mb-6 flex justify-center"
              >
                <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <i className="fa-solid fa-user-plus text-4xl"></i>
                </div>
              </div>
              <h2
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="800"
                data-aos-once="true"
                className="text-4xl font-bold mb-4"
              >
                Join WalPital Today!
              </h2>
              <p
                data-aos="fade-up"
                data-aos-offset="0"
                data-aos-duration="800"
                data-aos-once="true"
                className="text-white/80 max-w-xs mx-auto"
              >
                Create an account to access personalized healthcare services and
                schedule appointments.
              </p>

              {/* Benefits list */}
              <div className="mt-10 text-left">
                <div
                  data-aos="fade-right"
                  data-aos-offset="0"
                  data-aos-duration="800"
                  data-aos-once="true"
                  className="flex items-center mb-3"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-calendar-check text-sm"></i>
                  </div>
                  <span className="text-sm">Easy Appointment Scheduling</span>
                </div>
                <div
                  data-aos="fade-right"
                  data-aos-offset="0"
                  data-aos-duration="900"
                  data-aos-once="true"
                  className="flex items-center mb-3"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-user-doctor text-sm"></i>
                  </div>
                  <span className="text-sm">Access to Expert Doctors</span>
                </div>
                <div
                  data-aos="fade-right"
                  data-aos-offset="0"
                  data-aos-duration="1000"
                  data-aos-once="true"
                  className="flex items-center"
                >
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-3">
                    <i className="fa-solid fa-heartbeat text-sm"></i>
                  </div>
                  <span className="text-sm">
                    Personalized Healthcare Solutions
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
