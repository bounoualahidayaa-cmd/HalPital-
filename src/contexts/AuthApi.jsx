import React, { useContext, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const AuthContext = React.createContext();
function AuthApi({ children }) {
  const navigate = useNavigate();
  const [isLogged, setIsLogged] = useState(true);
  const [userInfos, setUserInfos] = useState(null);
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
    await fetch("http://192.168.1.7:8000/sanctum/csrf-cookie", {
      method: "GET",
      credentials: "include",
    });
  };
  const user = async () => {
    try {
      await getCsrfToken();
      const response = await fetch("http://192.168.1.7:8000/api/user", {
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
      } else if (response.status == 200) {
        const answer = await response.json();
        setIsLogged(true);
        setUserInfos(answer);
      }
    } catch (err) {
      console.error(err);
    }
  };
  const login = async (credentials) => {
    setLoginLoading(true);
    try {
      await getCsrfToken();
      const response = await fetch("http://192.168.1.7:8000/login", {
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
      if (response.status == 200) {
        const answer = await response.json();
        setIsLogged(true);
        setUserInfos(answer);
        navigate("/");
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
      const response = await fetch("http://192.168.1.7:8000/logout", {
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
      const response = await fetch("http://192.168.1.7:8000/register", {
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
        navigate("/booking");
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
      const response = await fetch("http://192.168.1.7:8000/forgot-password", {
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
      const response = await fetch("http://192.168.1.7:8000/reset-password", {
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
          toast.warning(answer.message);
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
        toast.success(answer.status);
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
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export const useAuthContext = () => useContext(AuthContext);
export default AuthApi;
