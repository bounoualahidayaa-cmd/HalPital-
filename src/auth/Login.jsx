import React, { useEffect, useState } from "react";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";
import { Link } from "react-router-dom";
function Login() {
  const submit = React.createRef();
  const { baseLogin, loginErrors, setLoginErrors, loginLoading, login } =
    useAuthContext();
  const { themeToggle } = useAppContext();
  const [passwordShown, setPasswordShown] = useState(false);
  const [credentials, setCredentials] = useState(baseLogin);
  useEffect(() => {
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
    if (e.key == "Enter") {
      submit.current.click();
    }
  };

  const handleClick = () => {
    setLoginErrors(baseLogin);
    const newLogin = {};
    if (!/^[\w.%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(credentials.email)) {
      newLogin.email = "The email field must be a valid email address.";
    }
    if (credentials.email.trim() == "") {
      newLogin.email = "Email field is required.";
    }
    if (credentials.password.trim() == "") {
      newLogin.password = "Password field is required.";
    }
    if (Object.keys(newLogin).length > 0) {
      setLoginErrors(newLogin);
      return;
    }
    setPasswordShown(false);
    login(credentials);
  };
  return (
    <div className="flex items-center justify-center  text-black dark:text-white px-4 py-10">
      <div className="w-full sm:min-w-md bg-white dark:bg-[#343434] rounded-2xl shadow-lg p-6 md:p-10 space-y-6">
        <h1 className="text-3xl font-bold text-center text-[#D2691E] dark:text-[#C04000]">
          Login
        </h1>

        <div className="flex flex-col space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            onChange={handleChange}
            onKeyDown={handelKeyPress}
            value={credentials.email}
            className="p-3 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
            placeholder="you@example.com"
          />
        </div>
        {loginErrors.email && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm sm:text-base mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{loginErrors.email}</p>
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
              className="w-full p-3 pr-10 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              onKeyDown={handelKeyPress}
              placeholder="••••••••"
            />

            <button onClick={() => setPasswordShown(!passwordShown)}>
              <i
                className={`fa-solid ${
                  passwordShown ? "fa-eye-slash" : "fa-eye"
                } absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-[#D2691E] dark:hover:text-[#C04000]`}
              ></i>
            </button>
          </div>
        </div>
        {loginErrors.password && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{loginErrors.password}</p>
          </div>
        )}

        <div className="text-right text-sm text-[#D2691E] dark:text-[#C04000] hover:underline cursor-pointer">
          <Link to="/email">Forgot password?</Link>
        </div>

        <button
          ref={submit}
          onClick={handleClick}
          className="w-full py-3 bg-[#d2691e] dark:bg-[#C04000] text-white font-semibold rounded-md hover:opacity-90 transition cursor-pointer"
        >
          Login
        </button>
        <div className="flex justify-center">
          {loginLoading && (
            <l-cardio
              size="40"
              stroke="4"
              speed="1.5"
              color={themeToggle ? "white" : "black"}
            />
          )}
        </div>

        <p className="text-center text-sm">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-[#D2691E] dark:text-[#C04000] font-medium hover:underline"
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
