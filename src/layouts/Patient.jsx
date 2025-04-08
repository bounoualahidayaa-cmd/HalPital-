import { Outlet, useLocation } from "react-router-dom";
import Theme from "../ui/ThemeToggle";
import NavBars from "../ui/NavBars";
import { Link, NavLink } from "react-router-dom";
import { cardio } from "ldrs";
import { useAppContext } from "../contexts/AppApi";
import { useEffect } from "react";
import { useAuthContext } from "../contexts/AuthApi";
cardio.register();
import { ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Patient({ children }) {
  const location = useLocation();
  const { user, isLogged } = useAuthContext();
  useEffect(() => {
    user();
  }, [location]);
  const { isNavOpen, setIsNavOpen, themeToggle } = useAppContext();

  return (
    <div className="flex flex-col min-h-screen bg-[#FAF0E6] text-black dark:bg-[#010B13] dark:text-white transition-colors duration-300 overflow-x-hidden">
      <header className="bg-[#D2691E] dark:bg-[#C04000] text-white  shadow p-1">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <Link to="/">
            <h1 className="text-2xl font-bold hover:text-blue-200">
              <span className="fontClicker text-5xl">W</span>alpital
            </h1>
          </Link>
          <nav className="hidden md:flex space-x-4">
            <NavLink
              to="/booking"
              className={({ isActive }) =>
                `text-white hover:bg-[#C04000] dark:hover:bg-[#800000]  py-2 px-4 rounded transition ${
                  isActive && "bg-[#C04000] dark:bg-[#800000]"
                }`
              }
            >
              Booking
            </NavLink>
            <NavLink
              to="/doctors"
              className={({ isActive }) =>
                `text-white hover:bg-[#C04000] dark:hover:bg-[#800000]  py-2 px-4 rounded transition ${
                  isActive && "bg-[#C04000] dark:bg-[#800000]"
                }`
              }
            >
              Doctors
            </NavLink>
          </nav>
          {isLogged ? (
            <div className="hidden md:flex md:items-center">
              <NavLink
                to="/profile"
                className={({ isActive }) =>
                  `text-white hover:bg-[#C04000] dark:hover:bg-[#800000]  py-1 px-2 rounded transition ${
                    isActive && "bg-[#C04000] dark:bg-[#800000]"
                  }`
                }
              >
                <i class="fa-solid fa-user text-lg"></i>
              </NavLink>
            </div>
          ) : (
            <div className="hidden md:flex space-x-4">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `text-white hover:bg-[#C04000] dark:hover:bg-[#800000]  py-2 px-4 rounded transition ${
                    isActive && "bg-[#C04000] dark:bg-[#800000]"
                  }`
                }
              >
                Login
              </NavLink>
              <NavLink
                to="/signup"
                className={({ isActive }) =>
                  `text-white hover:bg-[#C04000] dark:hover:bg-[#800000]  py-2 px-4 rounded transition ${
                    isActive && "bg-[#C04000] dark:bg-[#800000]"
                  }`
                }
              >
                Signup
              </NavLink>
            </div>
          )}
          <div className="flex justify-end mt-1 me-1 hidden md:block">
            <Theme />
          </div>
          <div className="md:hidden flex items-center gap-4">
            <Theme />
            <button className="focus:outline-none">
              <NavBars handler={() => setIsNavOpen(!isNavOpen)} />
            </button>
          </div>
        </div>
      </header>
      <div
        className={`md:hidden transition-all duration-200 ${
          isNavOpen ? "max-h-[300px] py-4" : "max-h-0 py-0"
        } overflow-hidden bg-[#D2691E] dark:bg-[#C04000] text-white`}
      >
        <div className="flex flex-col items-center space-y-4">
          <Link to="/booking " className="hover:underline">
            <div className="flex items-center">
              {location.pathname == "/booking" && (
                <i className="fa-solid fa-circle text-[#800000] dark:text-[#59260B] text-[9pt] me-2"></i>
              )}
              <span>Booking</span>
            </div>
          </Link>
          <Link to="/doctors " className="hover:underline">
            {location.pathname == "/doctors" && (
              <i className="fa-solid fa-circle text-[#800000] dark:text-[#59260B] text-[9pt] me-2"></i>
            )}
            <span>Doctors</span>
          </Link>
          {isLogged ? (
            <Link to="/profile">
              <i className="fa-solid fa-user text-lg "></i>
            </Link>
          ) : (
            <>
              <Link to="/login" className="hover:underline">
                {location.pathname == "/login" && (
                  <i className="fa-solid fa-circle text-[#800000] dark:text-[#59260B] text-[9pt] me-2"></i>
                )}
                <span>Login</span>
              </Link>
              <Link to="/signup" className="hover:underline">
                {location.pathname == "/signup" && (
                  <i className="fa-solid fa-circle text-[#800000] dark:text-[#59260B] text-[9pt] me-2"></i>
                )}
                <span>Signup</span>
              </Link>
            </>
          )}
        </div>
      </div>
      <main className="flex-grow max-w-6xl mx-auto px-4 py-8">
        <Outlet />
      </main>
      <footer className="bg-[#D2691E] dark:bg-[#C04000] text-white text-center p-4 mt-auto">
        &copy; Walpital — All rights reserved
      </footer>
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme={themeToggle ? "light" : "dark"}
        transition={Bounce}
      />
    </div>
  );
}

export default Patient;
