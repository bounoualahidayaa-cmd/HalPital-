import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Patient from "./layouts/Patient";
import Home from "./components/Home";
import Login from "./auth/Login";
import Signup from "./auth/Signup";
import Email from "./auth/Email";
import Password from "./auth/Password";
import AppApi from "./contexts/AppApi";
import AuthApi from "./contexts/AuthApi";
import Bookings from "./patient/Bookings";
import Doctors from "./patient/Doctors";
import Profile from "./components/Profile";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() {
  return (
    <>
      <Router>
        <AppApi>
          <AuthApi>
            <Routes>
              <Route path="/" element={<Patient />}>
                <Route index element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/email" element={<Email />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/password-reset/:token" element={<Password />} />
                <Route path="/booking" element={<Bookings />} />
                <Route path="/doctors" element={<Doctors />} />
              </Route>
            </Routes>
          </AuthApi>
        </AppApi>
     
      </Router>
    </>
  );
}

export default App;
