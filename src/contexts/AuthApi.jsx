import React, { useContext, useEffect, useState } from "react";
import Cookies from "js-cookie";
import domain from "../backend/domain";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { showToast } from "../ui/Toast";
import { Loader } from "lucide-react";
import { useAppContext } from "./AppApi";
import { useTranslation } from "react-i18next";
const AuthContext = React.createContext();
function AuthApi({ children }) {
  const { themeToggle } = useAppContext();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [isLogged, setIsLogged] = useState(false);
  const [userInfos, setUserInfos] = useState(null);
  const [loading, setLoading] = useState(true);
  const baseLogin = {
    email: "",
    password: "",
  };

  const baseSignup = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    password_confirmation: "",
    birthDate: "",
    gender: "",
  };
  const baseEmail = {
    email: "",
  };
  const baseReset = {
    password: "",
    password_confirmation: "",
  };

  const [loginErrors, setLoginErrors] = useState(baseLogin);
  const [loginLoading, setLoginLoading] = useState(null);

  const [logoutLoading, setLogoutLoading] = useState(null);

  const [signupErrors, setSignupErrors] = useState(baseSignup);
  const [signupLoading, setSignupLoading] = useState(null);

  const [emailErrors, setEmailErrors] = useState(baseEmail);
  const [emailSuccess, setEmailSuccess] = useState("");
  const [emailLoading, setEmailLoading] = useState(null);

  const [resetErrors, setResetErrors] = useState(baseReset);
  const [resetLoading, setResetLoading] = useState(null);
  const getCsrfToken = async () => {
    await fetch(`http://${domain}:8000/sanctum/csrf-cookie`, {
      method: "GET",
      credentials: "include",
    });
  };
  const user = async () => {
    try {
      await getCsrfToken();
      const response = await fetch(`http://${domain}:8000/api/user`, {
        method: "GET",
        credentials: "include",
        headers: {
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
      });
      if (response.status == 401) {
        setIsLogged(false);
        setUserInfos(null);
        setLoading(false);
      } else if (response.status == 200) {
        const answer = await response.json();
        setIsLogged(true);
        setUserInfos(answer);
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
    } finally {
      setLoading(false);
    }
  };
  const location = useLocation();
  const from = location?.state?.from?.pathname || "/";
  useEffect(() => {
    user();
  }, []);
  const login = async (credentials) => {
    setLoginLoading(true);
    try {
      await getCsrfToken();
      const response = await fetch(`http://${domain}:8000/login`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify(credentials),
      });

      if (response.status === 422) {
        const answer = await response.json();
        setLoginErrors(answer.errors);
        setIsLogged(false);
        setUserInfos(null);
      }
      if (response.status === 200) {
        const answer = await response.json();
        setIsLogged(true);
        setUserInfos(answer.user);
        console.log(from);

        if (answer.user.role_id === 2) {
          navigate("/doctor");
          return;
        } else if (answer.user.role_id === 3) {
          navigate("/admin");
          return;
        } else if (answer.user.role_id === 1) {
          navigate(from, { replace: true });
          return;
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoginLoading(false);
    }
  };
  const logout = async () => {
    setLogoutLoading(true);
    try {
      await getCsrfToken();
      const response = await fetch(`http://${domain}:8000/logout`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
      });
      if (!response.ok) {
        throw new Error("Logout error occured ~");
      }
      setIsLogged(false);
      setUserInfos(null);
      navigate("/login");
    } catch (err) {
      console.error(err);
    } finally {
      setLogoutLoading(false);
    }
  };

  const signup = async (credentials) => {
    setSignupLoading(true);
    try {
      await getCsrfToken();
      const response = await fetch(`http://${domain}:8000/register`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify(credentials),
      });
      if (response.status == 422) {
        const answer = await response.json();
        setSignupErrors(answer.errors);
        setIsLogged(false);
        setUserInfos(null);
      }
      if (response.status == 200) {
        const answer = await response.json();
        setIsLogged(true);
        setUserInfos(answer.user);
        navigate("/appointments");
      } else {
        setIsLogged(false);
        setUserInfos(null);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSignupLoading(false);
    }
  };

  const email = async (credentials) => {
    setEmailLoading(true);
    try {
      getCsrfToken();
      const response = await fetch(`http://${domain}:8000/forgot-password`, {
        method: "POSt",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify(credentials),
      });
      if (response.status === 422) {
        const answer = await response.json();
        setEmailErrors(answer.errors);
      }
      if (response.status === 200) {
        const answer = await response.json();
        setEmailSuccess(answer.status);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setEmailLoading(false);
    }
  };

  const reset = async (credentials) => {
    setResetLoading(true);
    try {
      getCsrfToken();
      const response = await fetch(`http://${domain}:8000/reset-password`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify(credentials),
      });
      if (response.status == 422) {
        const answer = await response.json();
        if (answer.errors.email) {
          showToast(
            "warning",
            t("password.notifications.title"),
            t("password.notifications.email_error", { message: answer.message })
          );
          setTimeout(() => {
            navigate("/email");
          }, 2000);
        } else if (answer.errors.password) {
          setResetErrors({
            ...resetErrors,
            password: answer.errors.password[0],
          });
        }
      }
      if (response.status == 200) {
        const answer = await response.json();
        showToast(
          "success",
          t("password.notifications.title"),
          t("password.notifications.success", { message: answer.message })
        );
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
      const answer = await response.json();
      console.log(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setResetLoading(false);
    }
  };
  return (
    <AuthContext.Provider
      value={{
        isLogged,
        userInfos,
        baseLogin,
        loginErrors,
        setLoginErrors,
        loginLoading,
        login,
        user,
        logout,
        logoutLoading,
        baseSignup,
        signup,
        signupErrors,
        setSignupErrors,
        signupLoading,
        baseEmail,
        email,
        emailErrors,
        setEmailErrors,
        emailSuccess,
        setEmailSuccess,
        emailLoading,
        baseReset,
        reset,
        resetErrors,
        setResetErrors,
        resetLoading,
        getCsrfToken,
        loading,
      }}
    >
      {loading ? (
        <div className="min-h-screen flex items-center justify-center bg-[#e9e9e7] dark:bg-gradient-to-br dark:from-slate-900 dark:to-slate-950">
          <div className="flex flex-col items-center space-y-4">
            <p className="text-gray-700 dark:text-gray-300 text-sm font-medium animate-pulse">
              <l-cardio
                size="55"
                stroke="4"
                speed="1.5"
                color={themeToggle ? "white" : "black"}
              />
            </p>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
}
export const useAuthContext = () => useContext(AuthContext);
export default AuthApi;
