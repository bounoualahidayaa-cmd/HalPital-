import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChartLine,
  faCalendarCheck,
  faUserMd,
  faUsers,
  faClipboardList,
  faCog,
  faSignOutAlt,
  faTimes,
  faChevronDown,
  faChevronRight,
  faChevronLeft,
  faBell,
} from "@fortawesome/free-solid-svg-icons";
import Theme from "../ui/ThemeToggle";
import NavBars from "../ui/NavBars";
import CustomToastContainer from "../ui/Toast";
import { useAppContext } from "../contexts/AppApi";
import { useAdminContext } from "../contexts/AdminContext";
import { useAuthContext } from "../contexts/AuthApi";

const AdminLayout = ({ children }) => {
  const { logout } = useAuthContext();
  const location = useLocation();
  const navigate = useNavigate();
  const { isNavOpen, setIsNavOpen } = useAppContext();
  const [scrolled, setScrolled] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [submenuOpen, setSubmenuOpen] = useState({});
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { getStats, fetchDepend } = useAdminContext();

  useEffect(() => {
    getStats();
  }, [fetchDepend]);

  // Mock data for admin
  const adminUser = {
    name: "Dr. Sarah Miller",
    role: "Hospital Administrator",
    avatar: "/assets/avatar.jpg", // Path to avatar image
  };

  // Mock notifications
  const notifications = [
    {
      id: 1,
      text: "New appointment request",
      time: "5 minutes ago",
      unread: true,
    },
    {
      id: 2,
      text: "Staff meeting at 3:00 PM",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      text: "System update completed",
      time: "Yesterday",
      unread: false,
    },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsMobile(true);
        setSidebarOpen(false);
      } else {
        setIsMobile(false);
        setSidebarOpen(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    handleResize(); // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Navigation items with submenu support
  const navItems = [
    {
      name: "Dashboard",
      icon: faChartLine,
      path: "/admin",
      exact: true,
    },
    {
      name: "Appointments",
      icon: faCalendarCheck,
      path: "/admin/appointments",
      submenu: [
        { name: "Scheduled", path: "/admin/appointments/scheduled" },
        { name: "Pending Approval", path: "/admin/appointments/pending" },
        { name: "Canceled", path: "/admin/appointments/canceled" },
      ],
    },
    {
      name: "Doctors",
      icon: faUserMd,
      path: "/admin/doctors",
      submenu: [
        { name: "Manage Doctors", path: "/admin/doctors" },
        { name: "Add Doctor", path: "/admin/doctors/add" },
      ],
    },
    {
      name: "Patients",
      icon: faUsers,
      path: "/admin/patients",
    },
    {
      name: "Reports",
      icon: faClipboardList,
      path: "/admin/reports",
      submenu: [
        { name: "Analytics", path: "/admin/reports/analytics" },
        { name: "Financial", path: "/admin/reports/financial" },
        { name: "Patient Statistics", path: "/admin/reports/statistics" },
      ],
    },
    {
      name: "Settings",
      icon: faCog,
      path: "/admin/settings",
    },
  ];

  // Find current page title from navItems
  const getCurrentPageInfo = () => {
    // Check if we're on the main path
    for (const item of navItems) {
      if (location.pathname === item.path) {
        return { title: item.name, icon: item.icon };
      }

      // Check submenus
      if (item.submenu) {
        for (const subItem of item.submenu) {
          if (location.pathname === subItem.path) {
            return {
              title: subItem.name,
              parentTitle: item.name,
              icon: item.icon,
            };
          }
        }
      }
    }

    // Default fallback
    return {
      title: location.pathname
        .split("/")
        .pop()
        .replace(/-/g, " ")
        .replace(/\b\w/g, (l) => l.toUpperCase()),
      icon: faChartLine,
    };
  };

  const pageInfo = getCurrentPageInfo();

  const toggleSubmenu = (name) => {
    setSubmenuOpen((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationsOpen &&
        !event.target.closest("#notifications-dropdown")
      ) {
        setNotificationsOpen(false);
      }
      if (profileOpen && !event.target.closest("#profile-dropdown")) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notificationsOpen, profileOpen]);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50 dark:bg-slate-900 transition-all duration-300">
      {/* Sidebar */}
      <aside
        className={`${
          isNavOpen || (!isMobile && sidebarOpen)
            ? "translate-x-0 w-64"
            : isMobile
            ? "-translate-x-full w-64"
            : "w-20"
        } fixed inset-y-0 left-0 z-50 bg-gradient-to-br from-teal-600 via-teal-700 to-teal-800 shadow-2xl transition-all duration-300 ease-in-out flex flex-col border-r border-teal-500/20`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-teal-500/30 bg-teal-800/50 backdrop-blur-sm">
          <div
            className="flex items-center gap-2 cursor-pointer overflow-hidden"
            onClick={() => navigate("/admin")}
            data-aos="fade-right"
            data-aos-duration="800"
          >
            {sidebarOpen || isMobile ? (
              <div className="flex flex-col">
                <h1 className="font-bold text-2xl text-white tracking-tight truncate">
                  <span className="fontClicker text-4xl text-teal-200 drop-shadow-lg">
                    W
                  </span>
                  <span className="font-medium text-white">alPital</span>
                </h1>
                <span className="text-xs text-teal-200 font-medium tracking-wider -mt-1 truncate opacity-90">
                  ADMIN DASHBOARD
                </span>
              </div>
            ) : (
              <div className="flex justify-center w-full">
                <span className="fontClicker text-4xl text-teal-200 drop-shadow-lg">
                  W
                </span>
              </div>
            )}
          </div>
          {!isMobile && (
            <button
              onClick={toggleSidebar}
              className="p-1.5 rounded-lg text-teal-200 hover:bg-teal-700/50 hover:text-white transition-all duration-300 backdrop-blur-sm"
            >
              <FontAwesomeIcon
                icon={sidebarOpen ? faChevronLeft : faChevronRight}
              />
            </button>
          )}
          {isMobile && isNavOpen && (
            <button
              onClick={() => setIsNavOpen(false)}
              className="p-1.5 rounded-lg text-teal-200 hover:bg-teal-700/50 hover:text-white transition-all duration-300"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 overflow-y-auto scrollbar-thin scrollbar-track-teal-800 scrollbar-thumb-teal-600">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.name} className="mb-2">
                {item.submenu ? (
                  <div
                    data-aos="fade-right"
                    data-aos-duration="800"
                    data-aos-delay="100"
                  >
                    <button
                      className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all duration-300 group hover:shadow-lg ${
                        location.pathname.startsWith(item.path)
                          ? "bg-white/15 text-white shadow-lg backdrop-blur-sm border border-white/20"
                          : "text-teal-100 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm"
                      }`}
                      onClick={() => toggleSubmenu(item.name)}
                    >
                      <div className="flex items-center min-w-0">
                        <FontAwesomeIcon
                          icon={item.icon}
                          className={`flex-shrink-0 w-5 h-5 transition-all duration-300 ${
                            location.pathname.startsWith(item.path)
                              ? "text-teal-200 drop-shadow-md"
                              : "text-teal-300 group-hover:text-teal-100"
                          } ${!sidebarOpen && !isMobile && "mx-auto"}`}
                        />
                        {(sidebarOpen || isMobile) && (
                          <span className="ml-3 truncate font-medium tracking-wide">
                            {item.name}
                          </span>
                        )}
                      </div>
                      {(sidebarOpen || isMobile) && (
                        <FontAwesomeIcon
                          icon={
                            submenuOpen[item.name]
                              ? faChevronDown
                              : faChevronRight
                          }
                          className="flex-shrink-0 w-4 h-4 text-teal-300 group-hover:text-teal-100 transition-all duration-300"
                        />
                      )}
                    </button>
                    {(sidebarOpen || isMobile) && submenuOpen[item.name] && (
                      <div className="pl-6 mt-3 space-y-2 border-l-2 border-teal-500/30 ml-6">
                        {item.submenu.map((subitem) => (
                          <NavLink
                            key={subitem.path}
                            to={subitem.path}
                            className={({ isActive }) =>
                              `block py-2.5 px-4 rounded-lg text-sm transition-all duration-300 truncate font-medium tracking-wide ${
                                isActive
                                  ? "bg-white/20 text-white shadow-md backdrop-blur-sm border border-white/20"
                                  : "text-teal-200 hover:bg-white/10 hover:text-white hover:pl-6"
                              }`
                            }
                          >
                            {subitem.name}
                          </NavLink>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    to={item.path}
                    exact={item.exact ? "true" : "false"}
                    data-aos="fade-right"
                    data-aos-duration="800"
                    data-aos-delay="100"
                    className={({ isActive }) =>
                      `flex items-center p-3 rounded-xl transition-all duration-300 group hover:shadow-lg ${
                        isActive
                          ? "bg-white/15 text-white shadow-lg backdrop-blur-sm border border-white/20"
                          : "text-teal-100 hover:bg-white/10 hover:text-white hover:backdrop-blur-sm"
                      }`
                    }
                  >
                    <FontAwesomeIcon
                      icon={item.icon}
                      className={`flex-shrink-0 w-5 h-5 transition-all duration-300 ${
                        location.pathname === item.path
                          ? "text-teal-200 drop-shadow-md"
                          : "text-teal-300 group-hover:text-teal-100"
                      } ${!sidebarOpen && !isMobile && "mx-auto"}`}
                    />
                    {(sidebarOpen || isMobile) && (
                      <span className="ml-3 truncate font-medium tracking-wide">
                        {item.name}
                      </span>
                    )}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Sidebar Footer */}
        {(sidebarOpen || isMobile) && (
          <div
            className="p-4 border-t border-teal-500/30 bg-teal-800/30 backdrop-blur-sm"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <button
              className="w-full flex items-center justify-center gap-3 p-3 rounded-xl bg-red-500/20 text-red-200 hover:bg-red-500/30 hover:text-white transition-all duration-300 border border-red-400/20 hover:border-red-300/30 backdrop-blur-sm hover:shadow-lg font-medium tracking-wide"
              onClick={logout}
            >
              <FontAwesomeIcon icon={faSignOutAlt} />
              <span>Logout hmed</span>
            </button>
          </div>
        )}
        {!sidebarOpen && !isMobile && (
          <div
            className="p-4 border-t border-teal-500/30 flex justify-center bg-teal-800/30 backdrop-blur-sm"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            <button
              className="p-3 rounded-xl bg-red-500/20 text-red-200 hover:bg-red-500/30 hover:text-white transition-all duration-300 border border-red-400/20 hover:border-red-300/30 backdrop-blur-sm hover:shadow-lg"
              onClick={() => navigate("/login")}
            >
              <FontAwesomeIcon icon={faSignOutAlt} />
            </button>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <div
        className={`flex-1 flex flex-col min-w-0 ${
          sidebarOpen ? "lg:ml-64" : "lg:ml-20"
        } transition-all duration-300`}
      >
        {/* Top Navigation */}
        <header
          className={`sticky top-0 z-30 transition-all duration-300 w-full ${
            scrolled
              ? "bg-white/95 dark:bg-slate-800/95 backdrop-blur-md shadow-lg border-b border-teal-100 dark:border-teal-800/30"
              : "bg-white dark:bg-slate-800 border-b border-teal-50 dark:border-teal-900/20"
          }`}
        >
          <div className="flex items-center justify-between h-16 px-3 sm:px-4 lg:px-6">
            {/* Left side */}
            <div className="flex items-center">
              {/* Mobile menu button - replaced with NavBars component */}
              <div className="lg:hidden mr-2">
                <NavBars />
              </div>

              {/* Breadcrumb - can be dynamic based on current path */}
              <div className="hidden md:flex items-center text-sm">
                <span className="text-teal-600 dark:text-teal-400 font-medium">
                  Admin
                </span>
                <span className="mx-2 text-teal-400 dark:text-teal-500">/</span>
                {pageInfo.parentTitle && (
                  <>
                    <span className="text-teal-600 dark:text-teal-400 font-medium">
                      {pageInfo.parentTitle}
                    </span>
                    <span className="mx-2 text-teal-400 dark:text-teal-500">
                      /
                    </span>
                  </>
                )}
                <span className="font-semibold text-teal-800 dark:text-teal-200 capitalize truncate max-w-[150px]">
                  {pageInfo.title}
                </span>
              </div>
            </div>

            {/* Right side */}
            <div className="flex items-center space-x-1 sm:space-x-3">
              {/* Notifications */}
              <div id="notifications-dropdown" className="relative">
                <button
                  className="p-2.5 rounded-xl hover:bg-teal-50 dark:hover:bg-teal-900/30 text-teal-600 dark:text-teal-400 relative transition-all duration-300 hover:shadow-md"
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                >
                  <FontAwesomeIcon icon={faBell} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full shadow-lg"></span>
                </button>
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-teal-100 dark:border-teal-800/50 overflow-hidden z-20 backdrop-blur-md">
                    <div className="p-4 border-b border-teal-100 dark:border-teal-800/50 flex justify-between items-center bg-gradient-to-r from-teal-50 to-teal-100/50 dark:from-teal-900/20 dark:to-teal-800/20">
                      <h3 className="font-semibold text-teal-800 dark:text-teal-200">
                        Notifications
                      </h3>
                      <span className="text-xs text-teal-600 dark:text-teal-400 hover:underline cursor-pointer font-medium">
                        Mark all as read
                      </span>
                    </div>
                    <div className="max-h-72 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b border-teal-50 dark:border-teal-800/30 hover:bg-teal-25 dark:hover:bg-teal-900/20 cursor-pointer transition-all duration-300 ${
                            notification.unread
                              ? "bg-teal-50/50 dark:bg-teal-900/10 border-l-4 border-l-teal-500"
                              : ""
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-slate-700 dark:text-slate-300 break-words">
                                {notification.text}
                              </p>
                              <p className="text-xs text-teal-500 dark:text-teal-400 mt-1 font-medium">
                                {notification.time}
                              </p>
                            </div>
                            {notification.unread && (
                              <span className="flex-shrink-0 w-2 h-2 bg-teal-500 rounded-full mt-1.5 ml-2 shadow-md"></span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 text-center border-t border-teal-100 dark:border-teal-800/50 bg-gradient-to-r from-teal-50/50 to-teal-100/30 dark:from-teal-900/10 dark:to-teal-800/20">
                      <button className="text-sm text-teal-600 dark:text-teal-400 hover:underline font-medium hover:text-teal-700 dark:hover:text-teal-300 transition-colors duration-300">
                        View all notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Theme Toggle */}
              <button className="p-2.5 rounded-xl hover:bg-teal-50 dark:hover:bg-teal-900/30 text-teal-600 dark:text-teal-400 transition-all duration-300 hover:shadow-md">
                <Theme />
              </button>

              {/* Profile Dropdown */}
              <div id="profile-dropdown" className="relative">
                <button
                  className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-teal-50 dark:hover:bg-teal-900/30 transition-all duration-300 hover:shadow-md"
                  onClick={() => setProfileOpen(!profileOpen)}
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white overflow-hidden shadow-md">
                    {adminUser.avatar ? (
                      <img
                        src={adminUser.avatar}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FontAwesomeIcon icon={faUserMd} />
                    )}
                  </div>
                  <div className="hidden md:block text-left">
                    <p className="text-sm font-semibold text-teal-800 dark:text-teal-200 truncate max-w-[120px]">
                      {adminUser.name}
                    </p>
                    <p className="text-xs text-teal-600 dark:text-teal-400 truncate max-w-[120px] font-medium">
                      {adminUser.role}
                    </p>
                  </div>
                </button>
                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-white dark:bg-slate-800 rounded-xl shadow-2xl border border-teal-100 dark:border-teal-800/50 overflow-hidden z-20 backdrop-blur-md">
                    <div className="p-5 border-b border-teal-100 dark:border-teal-800/50 text-center bg-gradient-to-br from-teal-50 to-teal-100/50 dark:from-teal-900/20 dark:to-teal-800/20">
                      <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center text-white overflow-hidden mb-3 shadow-lg">
                        {adminUser.avatar ? (
                          <img
                            src={adminUser.avatar}
                            alt="Profile"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <FontAwesomeIcon icon={faUserMd} size="xl" />
                        )}
                      </div>
                      <h4 className="font-semibold text-teal-800 dark:text-teal-200 truncate text-lg">
                        {adminUser.name}
                      </h4>
                      <p className="text-sm text-teal-600 dark:text-teal-400 truncate font-medium">
                        {adminUser.role}
                      </p>
                    </div>
                    <div className="py-2">
                      <a
                        href="#"
                        className="block px-4 py-3 text-sm text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300 font-medium"
                      >
                        My Profile
                      </a>
                      <a
                        href="#"
                        className="block px-4 py-3 text-sm text-teal-700 dark:text-teal-300 hover:bg-teal-50 dark:hover:bg-teal-900/20 transition-all duration-300 font-medium"
                      >
                        Account Settings
                      </a>
                      <div className="border-t border-teal-100 dark:border-teal-800/50 my-1"></div>
                      <button
                        onClick={logout}
                        className="block w-full text-left px-4 py-3 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 font-medium"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden   transition-all duration-300">
          {/* Page Header with Component Title - Well-styled and centered */}
          <div
            className="w-full py-8 mb-2 bg-gradient-to-r from-teal-500/10 via-teal-600/10 to-teal-500/10 backdrop-blur-sm border-b border-teal-100/50 dark:border-teal-800/30"
            data-aos="fade-down"
            data-aos-duration="800"
          >
            <div className="text-center px-4">
              <h1 className="text-3xl md:text-4xl font-bold text-teal-800 dark:text-teal-200 mb-3 tracking-tight">
                {pageInfo.title}
              </h1>
              <p className="text-teal-600 dark:text-teal-400 text-lg max-w-2xl mx-auto font-medium">
                {pageInfo.parentTitle
                  ? `Manage ${pageInfo.title.toLowerCase()} within the ${pageInfo.parentTitle.toLowerCase()} section`
                  : location.pathname === "/admin"
                  ? "Welcome to your hospital management dashboard"
                  : `Manage ${pageInfo.title.toLowerCase()} and related operations`}
              </p>
            </div>
          </div>

          <div className="p-4 sm:p-5 md:p-8 lg:p-10 pt-0 md:pt-0">
            {/* Main Content with Animation */}
            <div
              key={location.pathname}
              data-aos="fade-in"
              data-aos-duration="300"
              className="w-full"
            >
              <Outlet />
              {children}
            </div>
          </div>
        </div>
      </div>

      {/* Sidebar Overlay - only visible on mobile when sidebar is open */}
      {isMobile && isNavOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40"
          onClick={() => setIsNavOpen(false)}
        ></div>
      )}

      <CustomToastContainer />
    </div>
  );
};

export default AdminLayout;
