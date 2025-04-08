import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { useAppContext } from "../contexts/AppApi";
import { useAuthContext } from "../contexts/AuthApi";
function Password() {
  const submit = React.createRef();
  const { token } = useParams();
  const [searchQueries] = useSearchParams();
  const email = searchQueries.get("email");
  const { themeToggle } = useAppContext();
  const { baseReset, reset, resetErrors, setResetErrors, resetLoading } =
    useAuthContext();

  const [passwordShown, setPasswordShown] = useState(false);
  const [credentials, setCredentials] = useState(baseReset);
  const handelChange = (e) => {
    const { name, value } = e.target;
    setCredentials({ ...credentials, [name]: value });
  };
  useEffect(() => {
    return () => {
      setCredentials(baseReset);
      setResetErrors(baseReset);
    };
  }, []);
  const handelKeyPress = (e) => {
    if (e.key == "Enter") {
      submit.current.click();
    }
  };

  const handelClick = () => {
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
    if (credentials.password.trim() == "") {
      newReset.password = "The password field is required.";
    }
    if (Object.keys(newReset).length > 0) {
      setResetErrors(newReset);
      return;
    }
    setPasswordShown(false);
    const payload = { ...credentials, token: token, email: email };
    // console.log(payload);
    reset(payload);
  };
  return (
    <div className="flex items-center justify-center text-black dark:text-white px-4 py-10">
      <div className="w-full sm:min-w-md bg-white dark:bg-[#343434] rounded-2xl shadow-lg p-6 md:p-10 space-y-6">
        <h1 className="text-3xl font-bold text-center text-[#D2691E] dark:text-[#C04000]">
          Reset Password
        </h1>

        <div className="flex flex-col space-y-2 relative">
          <label htmlFor="password" className="text-sm font-medium">
            New Password
          </label>
          <div className="relative">
            <input
              id="password"
              type={passwordShown ? "text" : "password"}
              name="password"
              onChange={handelChange}
              onKeyDown={handelKeyPress}
              className="w-full p-3 pr-10 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
              placeholder="••••••••"
            />
            <button
              type="button"
              onClick={() => setPasswordShown(!passwordShown)}
            >
              <i
                className={`fa-solid ${
                  passwordShown ? "fa-eye-slash" : "fa-eye"
                } absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 cursor-pointer hover:text-[#D2691E] dark:hover:text-[#C04000]`}
              ></i>
            </button>
          </div>
        </div>

        {resetErrors.password && (
          <div
            role="alert"
            className="flex items-start gap-2 text-sm text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{resetErrors.password}</p>
          </div>
        )}

        <div className="flex flex-col space-y-2">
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
            onChange={handelChange}
            onKeyDown={handelKeyPress}
            className="p-3 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
            placeholder="••••••••"
          />
        </div>

        <button
          ref={submit}
          onClick={handelClick}
          className="w-full py-3 bg-[#d2691e] dark:bg-[#C04000] text-white font-semibold rounded-md hover:opacity-90 transition cursor-pointer"
        >
          Reset Password
        </button>

        <div className="flex justify-center">
          {resetLoading && (
            <l-cardio
              size="40"
              stroke="4"
              speed="1.5"
              color={themeToggle ? "white" : "black"}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Password;
