import React, { useContext, useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
const AppContext = React.createContext();
function AppApi({ children }) {
  const [themeToggle, setThemeToggle] = useState(() => {
    const storedTheme = localStorage.getItem("themeToggle");
    return storedTheme ? JSON.parse(storedTheme) : true;
  });
  const [isNavOpen, setIsNavOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { 
    if (themeToggle) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("themeToggle", JSON.stringify(themeToggle));
  }, [themeToggle]);

  useEffect(() => {
    setIsNavOpen(false);
  }, [location]);
  useEffect(() => {
    setIsNavOpen(false);
  }, [themeToggle]);
  return (
    <AppContext.Provider
      value={{
        themeToggle,
        setThemeToggle,
        isNavOpen,
        setIsNavOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => useContext(AppContext);
export default AppApi;
