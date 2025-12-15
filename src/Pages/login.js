import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginApi } from "../services/api";
const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginApi({
        email,
        password,
      });
      if (res?.token) {
        localStorage.setItem("token", res.token);
        navigate("/dashboard");
      } else {
        setMessage(res.message || "Invalid login");
      }
    } catch {
      setMessage("Server error. Please try again.");
    }
  };
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-xl-4"></div>
        <div className="col-xl-4">
          <form onSubmit={handleLogin}>
            <div className="card">
              <div className="card-header"><i className="fa fa-lock"></i> Login</div>
              <div className="card-body">
                {message && <p className="text-danger">{message}</p>}
                <label>Email Id</label>
                <input type="email" className="form-control mb-2" value={email} onChange={(e) => setEmail(e.target.value)}required/>
                <label>Password</label>
                <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)}required/>
              </div>
              <div className="card-footer text-center">
                <button type="submit" className="btn btn-primary">Login</button>
              </div>
            </div>
          </form>
        </div>
        <div className="col-xl-4"></div>
      </div>
    </div>
  );
};

export default Login;
