import React, { useContext, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAuthContext } from "./AuthApi";
import Cookies from "js-cookie";
import { showToast } from "../ui/Toast";
import domain from "../backend/domain";
import { useLocation, useNavigate } from "react-router-dom";
const BookingContext = React.createContext();
function BookingApi({ children }) {
  const { userInfos, getCsrfToken, isLogged } = useAuthContext();
  const [appointments, setAppointments] = useState(null);
  const { t } = useTranslation();
  const [loading, setLoading] = useState(null);
  const [requestLoading, setRequestLoading] = useState(null);
  const [requests, setRequests] = useState(null);
  const [last, setLast] = useState(null);
  const [gettingRequests, setGettingRequests] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const getAppointments = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://${domain}:8000/appointments/${userInfos.id}`
      );

      if (!response.ok) {
        throw new Error("");
      }
      const answer = await response.json();
      console.log(answer);
      setAppointments(answer.appointments);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const makeAppointment = async (doctorId) => {
    if (!isLogged) {
      navigate("/login", { replace: true, state: { from: location } });
      return;
    }
    setRequestLoading(true);
    try {
      getCsrfToken();
      const response = await fetch(`http://${domain}:8000/requests`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify({ doctorId: doctorId }),
      });
      if (response.status === 422) {
        showToast(
          "info",
          t("bookingF.notifications.title"),
          t("bookingF.notifications.exists")
        );
        return;
      }
      showToast(
        "success",
        t("bookingF.notifications.title"),
        t("bookingF.notifications.success")
      );
      navigate("/doctors");
    } catch (err) {
      console.error(err);
    } finally {
      setRequestLoading(false);
    }
  };
  const getDoctorRequests = async (doctorId) => {
    setGettingRequests(true);
    try {
      const response = await fetch(
        `http://${domain}:8000/requests/${doctorId}`
      );
      if (!response.ok) {
        throw new Error("Resolving requests Problem ~");
      }
      const answer = await response.json();
      setRequests(answer.requests);

      setLast(answer.requests);
      console.log(answer);
      console.log("Last => ", last);
    } catch (err) {
      console.error(err);
    } finally {
      setGettingRequests(false);
    }
  };
  return (
    <BookingContext.Provider
      value={{
        getAppointments,
        appointments,
        loading,
        makeAppointment,
        requestLoading,
        getDoctorRequests,
        requests,
        gettingRequests,
        last,
        setLast,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}
export const useBookingContext = () => useContext(BookingContext);
export default BookingApi;
