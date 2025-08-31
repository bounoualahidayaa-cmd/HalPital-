import React, { useEffect } from "react";
import { useDoctorContext } from "../contexts/DoctorApi";

function DoctorDashboard() {
  const { getStats, statsLoadin, stats } = useDoctorContext();
  useEffect(() => {
    if (!stats) getStats();
  }, []);
  return <>{statsLoadin ? <></> : stats ? <></> : <></>}</>;
}

export default DoctorDashboard;
