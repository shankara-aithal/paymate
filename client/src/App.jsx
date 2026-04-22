import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
// import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CustomerRoutes from "./Layout/Customer/CustomerRoutes";
import EmployeeRoutes from "./Layout/Employee/EmployeeRoutes";
import AdminRoutes from "./Layout/Admin/AdminRoutes";
import { ToastContainer } from "react-toastify";
function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/*" element={<CustomerRoutes />} />
          <Route path="/employee/*" element={<EmployeeRoutes />} />
          <Route path="/admin/*" element={<AdminRoutes />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
}

export default App;
