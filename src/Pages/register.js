import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerApi } from "../services/api";
function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });
  const [message, setMessage] = useState("");
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await registerApi(form);

      if (res.success || res.message === "Registered Successfully") {
        navigate("/login");
      } else {
        setMessage(res.message || "Registration failed");
      }
    } catch (err) {
      setMessage("Server error");
    }
  };
  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-xl-4"></div>
        <div className="col-xl-4">
          <form onSubmit={handleRegister}>
            <div className="card">
              <div className="card-header">
                <i className="fa fa-user-plus"></i> Register<Link to="/login" className="float-end">Already registered?</Link>
              </div>
              <div className="card-body">
                {message && <p className="text-danger">{message}</p>}
                <input type="text" name="name" placeholder="Name" className="form-control mb-2" onChange={handleChange}required/>
                <input type="email" name="email" placeholder="Email" className="form-control mb-2" onChange={handleChange}required/>
                <input type="password" name="password" placeholder="Password" className="form-control mb-2" onChange={handleChange}required/>
                <input type="password" name="password_confirmation" placeholder="Confirm Password" className="form-control" onChange={handleChange}required/>
              </div>
              <div className="card-footer text-center">
                <button className="btn btn-danger me-2" type="submit">Register</button>
                <button className="btn btn-warning" type="reset" onClick={() => setForm({})}>Clear</button>
              </div>
            </div>
          </form>
        </div>
        <div className="col-xl-4"></div>
      </div>
    </div>
  );
}
export default Register;