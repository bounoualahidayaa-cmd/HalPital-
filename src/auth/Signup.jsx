import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";
function Signup() {
  const submit = React.createRef();
  const { themeToggle } = useAppContext();
  const { baseSignup, signup, signupErrors, setSignupErrors, signupLoading } =
    useAuthContext();
  const [passwordShown, setPasswordShown] = useState(false);
  const [credentials, setCredentials] = useState(baseSignup);
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };
  useEffect(() => {
    return () => {
      setCredentials(baseSignup);
      setSignupErrors(baseSignup);
    };
  }, []);
  const handelKeyPress = (e) => {
    if (e.key == "Enter") {
      submit.current.click();
    }
  };
  const hanldeRadios = (e) => {
    const { value } = e.target;
    setCredentials({ ...credentials, gender: value });
  };
  const handleClick = () => {
    setSignupErrors(baseSignup);
    const newSignup = {};
    if (!/^[A-Z][a-zA-Z]{1,24}$/.test(credentials.firstName)) {
      newSignup.firstName = "The first name field format is invalid.";
    }
    if (credentials.firstName.trim() == "") {
      newSignup.firstName = "The first name field is required.";
    }
    if (!/^[A-Z][a-zA-Z]{1,24}$/.test(credentials.lastName)) {
      newSignup.lastName = "The last name field format is invalid.";
    }
    if (credentials.lastName.trim() == "") {
      newSignup.lastName = "The last name field is required.";
    }
    if (!/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(credentials.email)) {
      newSignup.email = "The email field must be a valid email address.";
    }
    if (credentials.email.trim() == "") {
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
    if (credentials.password.trim() == "") {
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
    if (credentials.gender.trim() == "") {
      newSignup.gender = "The gender field is required.";
    }

    if (Object.keys(newSignup).length > 0) {
      setSignupErrors(newSignup);
      return;
    }
    setPasswordShown(() => false);
    signup(credentials);
  };
  return (
    <div className="flex items-center justify-center text-black dark:text-white px-4 py-10">
      <div className="w-full sm:min-w-md bg-white dark:bg-[#343434] rounded-2xl shadow-lg p-6 md:p-10 space-y-6">
        <h1 className="text-3xl font-bold text-center text-[#D2691E] dark:text-[#C04000]">
          Signup
        </h1>

        <div className="flex flex-col space-y-2">
          <label htmlFor="firstName" className="text-sm font-medium">
            First Name
          </label>
          <input
            id="firstName"
            name="firstName"
            placeholder="John"
            value={credentials.firstName}
            onChange={(e) => {
              const { value } = e.target;
              setCredentials({
                ...credentials,
                firstName: value.charAt(0).toUpperCase() + value.slice(1),
              });
            }}
            onKeyDown={handelKeyPress}
            className="p-3 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000] capitalize"
          />
        </div>
        {signupErrors.firstName && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm sm:text-base mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{signupErrors.firstName}</p>
          </div>
        )}
        <div className="flex flex-col space-y-2">
          <label htmlFor="lastName" className="text-sm font-medium">
            Last Name
          </label>
          <input
            id="lastName"
            name="lastName"
            placeholder="Doe"
            value={credentials.lastName}
            onChange={(e) => {
              const { value } = e.target;
              setCredentials({
                ...credentials,
                lastName: value.charAt(0).toUpperCase() + value.slice(1),
              });
            }}
            onKeyDown={handelKeyPress}
            className="p-3 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000] capitalize"
          />
        </div>
        {signupErrors.lastName && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm sm:text-base mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{signupErrors.lastName}</p>
          </div>
        )}
        <div className="flex flex-col space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="you@example.com"
            value={credentials.email}
            onChange={handleChange}
            onKeyDown={handelKeyPress}
            className="p-3 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
          />
        </div>
        {signupErrors.email && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm sm:text-base mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{signupErrors.email}</p>
          </div>
        )}
        <div className="flex flex-col space-y-2 relative">
          <label htmlFor="password" className="text-sm font-medium">
            Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={passwordShown ? "text" : "password"}
              name="password"
              placeholder="••••••••"
              value={credentials.password}
              onChange={handleChange}
              onKeyDown={handelKeyPress}
              className="w-full p-3 pr-10 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
            />
            <button onClick={() => setPasswordShown(!passwordShown)}>
              {" "}
              <i
                className={`fa-solid ${
                  passwordShown ? "fa-eye-slash" : "fa-eye"
                } absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-[#D2691E] dark:hover:text-[#C04000]`}
              ></i>
            </button>
          </div>
        </div>
        {signupErrors.password && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm sm:text-base mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{signupErrors.password}</p>
          </div>
        )}
        <div className="flex flex-col space-y-2 relative">
          <label
            htmlFor="password_confirmation"
            className="text-sm font-medium"
          >
            Confirm Password
          </label>
          <input
            id="password_confirmation"
            type="password"
            name="password_confirmation"
            placeholder="••••••••"
            value={credentials.password_confirmation}
            onChange={handleChange}
            onKeyDown={handelKeyPress}
            className="w-full p-3 pr-10 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label htmlFor="birthdate" className="text-sm font-medium">
            Birthdate
          </label>
          <input
            id="birthdate"
            type="date"
            name="birthDate"
            value={credentials.birthDate}
            onChange={handleChange}
            onKeyDown={handelKeyPress}
            className="p-3 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
          />
        </div>
        {signupErrors.birthDate && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm sm:text-base mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{signupErrors.birthDate}</p>
          </div>
        )}
        <div className="flex flex-col space-y-2">
          <label className="text-sm font-medium">Gender</label>
          <div className="flex gap-4">
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="male"
                onChange={hanldeRadios}
                onKeyDown={handelKeyPress}
                className="accent-[#D2691E] dark:accent-[#C04000]"
              />
              Male
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="female"
                onChange={hanldeRadios}
                onKeyDown={handelKeyPress}
                className="accent-[#D2691E] dark:accent-[#C04000]"
              />
              Female
            </label>
          </div>
        </div>
        {signupErrors.gender && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm sm:text-base mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{signupErrors.gender}</p>
          </div>
        )}
        <button
          ref={submit}
          onClick={handleClick}
          className="w-full py-3 bg-[#D2691E] dark:bg-[#C04000] text-white font-semibold rounded-md hover:opacity-90 transition cursor-pointer"
        >
          Signup
        </button>
        <div className="flex justify-center">
          {signupLoading && (
            <l-cardio
              size="40"
              stroke="4"
              speed="1.5"
              color={themeToggle ? "white" : "black"}
            />
          )}
        </div>
        <p className="text-center text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-[#D2691E] dark:text-[#C04000] font-medium hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
