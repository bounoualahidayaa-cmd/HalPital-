import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Patient from "./layouts/Patient";
import Home from "./components/Home";
function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Patient />}>
            <Route index element={<Home />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
}

export default App;
