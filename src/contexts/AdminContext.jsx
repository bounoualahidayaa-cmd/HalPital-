import React, { useContext, useState } from "react";
import Cookies from "js-cookie";

const AdminContext = React.createContext();
import domain from "../backend/domain";
import { useAuthContext } from "./AuthApi";
import { AArrowDown, Cookie } from "lucide-react";
import { Navigate, useNavigate } from "react-router-dom";
import { showToast } from "../ui/Toast";
import { t } from "i18next";
function AdminApi({ children }) {
  const { getCsrfToken } = useAuthContext();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(null);
  const [requests, setRequests] = useState(null);
  const [stats, setStats] = useState("");
  const [labels, setLabels] = useState(null);
  const [data, setData] = useState(null);
  const [statLoading, setStatLoading] = useState(true);
  const [doctorsCount, setDoctorsCount] = useState(null);
  const [patientsCount, setPatientsCount] = useState(null);
  const [todayAppointments, setTodayAppointments] = useState(null);
  const [todayInscriptions, setTodayInscriptions] = useState(null);
  const [allAppointments, setAllAppointments] = useState(null);
  const [pendingRequests, setPendingRequests] = useState(null);
  const [approveLoading, setApproveLoading] = useState(null);
  const [canceledAppointments, setCanceledAppointments] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [scheduledAppointments, setScheduledAppointments] = useState(null);
  const [allDoctors, setAllDoctors] = useState(null);
  const [doctors, setDoctors] = useState(null);
  const [isAdding, setIsAdding] = useState(null);
  const [specialties, setSpecialties] = useState(null);
  const [allPatients, setAllPatients] = useState(null);
  const [patients, setPatients] = useState(null);
  const [fetchDepend, setFetchDepend] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(null);
  const base = {
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    specialty_id: "",
    licenseNumber: "",
    yearsExperience: "",
    bio: null,
    phoneNumber: "",
    address: "",
    profilePicture: null,
  };
  const [addingErrors, setAddingErrors] = useState(base);
  const [editingErrors, setEditingErrors] = useState(base);

  const getRequests = async () => {
    setLoading(true);
    try {
      const response = await fetch(`http://${domain}:8000/requests`);
      if (!response.ok) {
        throw new Error("Problem ~");
      }
      const answer = await response.json();
      setRequests(answer.requests);
      console.log(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const getStats = async () => {
    try {
      const response = await fetch(`http://${domain}:8000/charts`);
      if (!response.ok) {
        throw new Error("Problem getting stats ~");
      }
      const answer = await response.json();
      setStats(answer.stats);
      setLabels(answer.stats.map((stat) => stat.month));
      setData(answer.stats.map((stat) => stat.total));
      setDoctorsCount(answer.doctorsCount);
      setPatientsCount(answer.patientsCount);
      setTodayAppointments(answer.todayAppointments);
      setTodayInscriptions(answer.todayInscriptions);
      setAllAppointments(answer.allAppointments);
      setPendingRequests(answer.pendingRequests);
      setCanceledAppointments(answer.canceledAppointments);
      setScheduledAppointments(answer.scheduledAppointments);
      setAllDoctors(answer.doctors);
      setDoctors(answer.doctors);
      setSpecialties(answer.specialties);
      setAllPatients(answer.patients);
      setPatients(answer.patients);
      console.log(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setStatLoading(false);
    }
  };
  const handleApproveRequest = async (patientId, doctorId, appointmentDate) => {
    setApproveLoading(true);
    try {
      getCsrfToken();
      const response = await fetch(`http://${domain}:8000/requests/approve`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify({ patientId, doctorId, appointmentDate }),
      });
      if (response.status === 200) {
        setPendingRequests(
          pendingRequests.filter(
            (request) =>
              request.patientInfos.patient.id !== patientId &&
              request.doctorInfos.doctor.id !== doctorId
          )
        );
        setFetchDepend(!fetchDepend);
        setScheduledAppointments(scheduledAppointments);
        setErrorMessage(null);
      }
      if (response.status === 422) {
        const answer = await response.json();
        showToast(
          "info",
          t("admin.appointments.notifications.label"),
          t("admin.appointments.notifications.exists")
        );
      }

      const answer = await response.json();
      console.log(answer);
    } catch (err) {
      console.error(err);
    } finally {
      setApproveLoading(false);
    }
  };

  const handleRejectRequest = async (patientId, doctorId, id) => {
    if (!confirm("This action will delete request permantly!")) {
      return;
    }
    setPendingRequests(pendingRequests.filter((request) => request.id !== id));
    try {
      const response = await fetch(`http://${domain}:8000/requests`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify({ patientId, doctorId }),
      });
      if (!response.ok) {
        throw new Error("Deleting Problem occured ~");
      }
      const answer = await response.json();
      console.log(answer);
    } catch (err) {
      console.error(err);
    }
  };

  const handleCompleteAppointment = async (patientId, doctorId) => {
    try {
      const response = await fetch(
        `http://${domain}:8000/appointments/complete`,
        {
          method: "PATCH",
          credentials: "include",
          headers: {
            "Content-Type": "applications/json",
            Accept: "applications/json",
            "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
          },
          body: JSON.stringify({ patientId: patientId, doctorId: doctorId }),
        }
      );
      if (!response.ok) {
        throw new Error("Confirming Error");
      }
    } catch (err) {
      console.error(err);
    }
  };
  const removeUser = async (userID) => {
    if (!confirm("This action will delete the doctor permantly.")) {
      return;
    }
    setDoctors(doctors.filter((user) => user.id != userID));
    try {
      const response = await fetch(`http://${domain}:8000/doctors/${userID}`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
      });
      if (!response.ok) {
        throw new Error("Failed attempt to delete.");
      }
      if (response.status === 200) {
        navigate("/admin/doctors");
      }
      const answer = response.json();
      console.log(answer);
    } catch (err) {
      console.error(err);
    }
  };
  const updateDoctor = async (id, credentials) => {
    try {
      setUpdateLoading(true);
      await getCsrfToken();
      const response = await fetch(`http://${domain}:8000/api/users/${id}`, {
        method: "PUT",
        credentials: "include",
        headers: {
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: credentials,
      });
      if (!response.ok) {
        throw new Error("Updating problem occured ~");
      }
      const answer = await response.json();
      console.log(answer);
    } catch (err) {
      console.log(err);
    } finally {
      setUpdateLoading(true);
    }
  };

  const handleCancelAppointments = async (patientId, doctorId) => {
    try {
      const response = await fetch(`http://${domain}:8000/appointments`, {
        method: "DELETE",
        credentials: "include",
        headers: {
          "X-XSRF-TOKEN": Cookies.get("XSRF-TOKEN"),
        },
        body: JSON.stringify({ patientId: patientId, doctorId: doctorId }),
      });
      if (!response.ok) {
        throw new Error("Something wrong");
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <AdminContext.Provider
      value={{
        getRequests,
        loading,
        requests,
        getStats,
        stats,
        doctorsCount,
        patientsCount,
        statLoading,
        labels,
        data,
        todayAppointments,
        todayInscriptions,
        allAppointments,
        pendingRequests,
        handleApproveRequest,
        handleCancelAppointments,
        approveLoading,
        handleRejectRequest,
        canceledAppointments,
        errorMessage,
        setErrorMessage,
        scheduledAppointments,
        handleCompleteAppointment,
        allDoctors,
        doctors,
        setDoctors,
        base,
        isAdding,
        setIsAdding,
        addingErrors,
        setAddingErrors,
        specialties,
        removeUser,
        allPatients,
        patients,
        setPatients,
        setAllDoctors,
        fetchDepend,
        setFetchDepend,
        editingErrors,
        setEditingErrors,
        updateDoctor,
        updateLoading,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
}
export const useAdminContext = () => useContext(AdminContext);

export default AdminApi;
