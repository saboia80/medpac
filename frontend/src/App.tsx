import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import DoctorForm from "./pages/Doctor/DoctorForm";
import DoctorProfile from "./pages/Doctor/DoctorProfile";
import PatientForm from "./pages/Patient/PatientForm";
import PatientProfile from "./pages/Patient/PatientProfile";
import Register from "./pages/Register/Register";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register-doctor" element={<DoctorForm />} />
        <Route path="/doctor" element={<DoctorProfile />} />
        <Route path="/register-patient" element={<PatientForm />} />
        <Route path="/patient" element={<PatientProfile />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;
