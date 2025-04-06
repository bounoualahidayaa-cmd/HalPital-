import { Outlet } from "react-router-dom";
import Theme from "../ui/ThemeToggle";
import { useState } from "react";
import NavBars from "../ui/NavBars";
import { Link, NavLink } from "react-router-dom";
import "../index.css";
function Patient({ children }) {
  const token = false;
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="flex flex-col min-h-screen bg-[#F5F5F5] text-black dark:bg-[#010B13] dark:text-white transition-colors duration-300">
      <header className="bg-[#D2691E] dark:bg-[#C04000] text-white  shadow p-1">
        <div className="container mx-auto flex justify-between items-center py-4 px-6">
          <Link to="/">
            <h1 className="text-2xl font-bold hover:text-blue-200">
              <span className="fontClicker text-5xl">W</span>alpital
            </h1>
          </Link>
          <nav className="hidden md:flex space-x-4">
            <NavLink
              to="/gg"
              className={({ isActive }) =>
                `text-white hover:bg-[#C04000] dark:hover:bg-[#800000]  py-2 px-4 rounded transition ${
                  isActive && "bg-[#C04000] dark:bg-[#800000]"
                }`
              }
            >
              Booking
            </NavLink>
            <NavLink
              to="/gg"
              className={({ isActive }) =>
                `text-white hover:bg-[#C04000] dark:hover:bg-[#800000]  py-2 px-4 rounded transition ${
                  isActive && "bg-[#C04000] dark:bg-[#800000]"
                }`
              }
            >
              Doctors
            </NavLink>
          </nav>
          {token ? (
            <div className="hidden md:flex md:items-center">
              <button className="p-2 border-2 rounded-lg font-semibold border-red-600 hover:bg-red-600 transition">
                Logout
              </button>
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
              <NavBars handler={() => setMenuOpen(!menuOpen)} />
            </button>
          </div>
        </div>
      </header>
      <div
        className={`md:hidden transition-all duration-300 ${
          menuOpen ? "max-h-[300px] py-4" : "max-h-0 py-0"
        } overflow-hidden bg-[#D2691E] dark:bg-[#C04000] text-white`}
      >
        <div className="flex flex-col items-center space-y-4">
          <a href="#" className="hover:underline">
            Booking
          </a>
          <a href="#" className="hover:underline">
            Doctors
          </a>
          {token ? (
            <button className="hover:underline">Logout</button>
          ) : (
            <>
              <a href="#" className="hover:underline">
                Login
              </a>
              <a href="#" className="hover:underline">
                Signup
              </a>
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
    </div>
  );
}

export default Patient;
