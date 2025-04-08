import React, { useEffect, useState } from "react";
import { useAuthContext } from "../contexts/AuthApi";
import { useAppContext } from "../contexts/AppApi";

function Email() {
  const submit = React.createRef();
  const { themeToggle } = useAppContext();
  const {
    baseEmail,
    email,
    emailErrors,
    emailSuccess,
    emailLoading,
    setEmailErrors,
    setEmailSuccess,  
  } = useAuthContext();
  const [credentials, setCredentials] = useState(baseEmail);
  useEffect(() => {
    setCredentials(baseEmail);
    setEmailErrors(baseEmail);
    setEmailSuccess("");
  }, []);
  const handelKeyPress = (e) => {
    if (e.key == "Enter") {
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
    if (credentials.email.trim() == "") {
      newEmail.email = "The email field is required.";
    }
    if (Object.keys(newEmail).length > 0) {
      setEmailErrors(newEmail);
      return;
    }
    email(credentials);
  };
  return (
    <div className="flex items-center justify-center text-black dark:text-white px-4 py-10">
      <div className="w-full sm:min-w-md bg-white dark:bg-[#343434] rounded-2xl shadow-lg p-6 md:p-10 space-y-6">
        <h1 className="text-3xl font-bold text-center text-[#D2691E] dark:text-[#C04000]">
          Verify Email
        </h1>

        <div className="flex flex-col space-y-2">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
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
            className="p-3 rounded-md bg-gray-100 dark:bg-[#1f1f1f] border border-gray-300 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-[#D2691E] dark:focus:ring-[#C04000]"
            placeholder="you@example.com"
          />
        </div>

        {emailErrors.email && (
          <div
            role="alert"
            aria-live="polite"
            className="flex items-start gap-2 text-sm mt-1 text-red-600 dark:text-red-500"
          >
            <i className="fa-solid fa-circle-exclamation mt-1"></i>
            <p className="font-medium">{emailErrors.email}</p>
          </div>
        )}
        {emailSuccess && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-start gap-2 text-sm mt-1 text-green-600 dark:text-green-400"
          >
            <i className="fa-solid fa-circle-check mt-1"></i>
            <p className="font-medium">{emailSuccess}</p>
          </div>
        )}

        <button
          ref={submit}
          onClick={handleClick}
          className="w-full py-3 bg-[#d2691e] dark:bg-[#C04000] text-white font-semibold rounded-md hover:opacity-90 transition cursor-pointer"
        >
          Verify Email
        </button>

        <div className="flex justify-center">
          {emailLoading && (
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

export default Email;
