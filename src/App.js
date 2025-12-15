import { BrowserRouter, Routes, Route } from "react-router-dom";
import TopHeader from "./Pages/header";
import Login from "./Pages/login";
import Register from "./Pages/register";
import ResetPassword from "./Pages/resetpassword";
import Dashboard from "./Pages/dashboard";
import CustomerDetails from "./Pages/customerdetails";

function App() {
  return (
    <BrowserRouter>
      <TopHeader/>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/customer" element={<CustomerDetails/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
