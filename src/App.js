import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import Navbar from "./components/Navbar";
import Handlooms from "./components/Handlooms";
import Designers from "./components/Designers";
import DesignerLogin from "./components/DesignerLogin";
import CustomerLogin from "./components/CustomerLogin";
import AdminLogin from "./components/AdminLogin";
import Home from "./components/Home";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/handlooms" element={<Handlooms />} />
        <Route path="/designers" element={<Designers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/designer/dashboard" element={<DesignerLogin />} />
        <Route path="/customer/dashboard" element={<CustomerLogin />} />
        <Route path="/admin/dashboard" element={<AdminLogin />} />
      </Routes>
    </Router>
  );
}

export default App;
