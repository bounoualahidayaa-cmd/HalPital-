import React, { useContext, useState } from "react";
import domain from "../backend/domain";
import { useAuthContext } from "./AuthApi";
import { faL } from "@fortawesome/free-solid-svg-icons";
const DoctorContext = React.createContext();
function DoctorApi({ children }) {
  const { userInfos } = useAuthContext();
  const [origin, setOrigin] = useState();
  const [users, setUsers] = useState();
  const [loading, setLoading] = useState(true);
  const [specialties, setSpecialties] = useState(null);
  const [appointments, setAppointments] = useState(null);
  const [getLoading, setGetLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [statsLoading, setStatsLoading] = useState(true);

  const getSpecialties = async () => {
    try {
      const response = await fetch(`http://${domain}:8000/specialties`);
      if (!response.ok) {
        throw new Error("Bad answer from server ~");
      }
      const answer = await response.json();
      console.log(answer);
      setSpecialties(answer.specialties);
    } catch (err) {
      console.error(err);
    }
  };
  const getDoctors = async () => {
    try {
      const response = await fetch(`http://${domain}:8000/doctors`);
      if (!response.ok) {
        throw new Error("Error while fetching doctors ~");
      }
      const answer = await response.json();
      setUsers(answer.users);
      setOrigin(answer.users);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const getDoctorsAppointments = async () => {
    try {
      const response = await fetch(
        `http://${domain}:8000/appointments/doctor/${userInfos.id}`
      );
      if (!response.ok) {
        throw new Error("Bad result");
      }
      const answer = await response.json();
      console.log(answer);
      setAppointments(answer.appointments);
    } catch (err) {
      console.log(err);
    } finally {
      setGetLoading(false);
    }
  };

  const getStats = async () => {
    try {
      const response = await fetch(
        `http://${domain}:8000/doctors/${userInfos.doctor.id}/stats`
      );
      if (!response.ok) {
        throw new Error("Some error !");
      }
      const answer = await response.json();
      console.log(answer);
    } catch (err) {
      console.error(err);
    } finally {
      statsLoading(false);
    }
  };

  return (
    <DoctorContext.Provider
      value={{
        getDoctors,
        origin,
        users,
        setUsers,
        loading,
        getSpecialties,
        specialties,
        getDoctorsAppointments,
        appointments,
        getLoading,
        setAppointments,
        getStats,
        statsLoading,
        stats,
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
}
export const useDoctorContext = () => useContext(DoctorContext);
export default DoctorApi;
