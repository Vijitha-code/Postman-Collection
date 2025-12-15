import { useState } from "react";
import { resetPasswordApi } from "../services/api";
import { Link } from "react-router-dom";
const ResetPassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const handleReset = async (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }
    try {
      const res = await resetPasswordApi({
        old_password: oldPassword,
        new_password: newPassword,
        new_password_confirmation: confirmPassword,
      });
      setMessage(res.message || "Password reset successful");
    } catch {
      setMessage("Reset failed");
    }
  };
  return (
    <div className="container mt-5">
      <form onSubmit={handleReset}>
        <div className="card col-xl-4 mx-auto">
          <div className="card-header">Reset Password  <Link to="/login" className="float-end">Back to Login</Link></div>
          <div className="card-body">
            {message && <p className="text-danger">{message}</p>}
            <input type="password" className="form-control mb-2" placeholder="Old Password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)}required/>
            <input type="password" className="form-control mb-2" placeholder="New Password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}required/>
            <input type="password" className="form-control" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}required/>
          </div>
          <div className="card-footer text-center">
            <button className="btn btn-primary" type="submit">Reset Password</button>
          </div>
        </div>
      </form>
    </div>
  );
};
export default ResetPassword;
