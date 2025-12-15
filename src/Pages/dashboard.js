import { useNavigate } from "react-router-dom";
import CustomerDetails from "./customerdetails"; // import your customer module
function Dashboard() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/";
  };
  return (
    <div className="container mt-5 text-center">
      <h2>Dashboard</h2>
      <div className="mb-4">
        <button className="btn btn-warning mt-3 me-2" onClick={() => navigate("/reset-password")}>Reset Password</button>
        <button className="btn btn-danger mt-3" onClick={logout}>Logout</button>
      </div>
      {/* Render Customer Module */}
      <CustomerDetails />
    </div>
  );
}
export default Dashboard;
