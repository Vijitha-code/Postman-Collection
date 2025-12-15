import React, { useEffect, useState } from "react";
import { getCustomers, createCustomer, updateCustomer, deleteCustomer } from "../services/api";
const CustomerDetails = () => {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({
    ledger_name: "",
    company_name: "",
    primary_mobile_no: "",
    country: "India",
    address_line_1: "",
  });
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetchCustomers();
  }, []);
  const fetchCustomers = async () => {
    try {
      const data = await getCustomers();
      setCustomers(data);
    } catch (err) {
      setError(err.message);
    }
  };
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await updateCustomer(editId, form);
      } else {
        await createCustomer(form);
      }
      setForm({ ledger_name: "", company_name: "", primary_mobile_no: "", country: "India", address_line_1: "" });
      setEditId(null);
      fetchCustomers();
    } catch (err) {
      setError(err.message);
    }
  };
  const handleEdit = (customer) => {
    // Only keep fields we want in the form
    setForm({
      ledger_name: customer.ledger_name || "",
      company_name: customer.company_name || "",
      primary_mobile_no: customer.primary_mobile_no || "",
      country: customer.country || "India",
      address_line_1: customer.address_line_1 || "",
    });
    setEditId(customer.id_crypt);
  };
  const handleDelete = async (idCrypt) => {
    if (window.confirm("Are you sure to delete?")) {
      try {
        await deleteCustomer(idCrypt);
        fetchCustomers();
      } catch (err) {
        setError(err.message);
      }
    }
  };
  return (
    <div className="container mt-5">
      <h2>Customer Details</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} className="mb-4">
        <div className="row g-2">
          <div className="col">
            <input type="text" name="ledger_name" value={form.ledger_name} onChange={handleChange} placeholder="Ledger Name" className="form-control"required/>
          </div>
          <div className="col">
            <input type="text" name="company_name" value={form.company_name} onChange={handleChange} placeholder="Company Name" className="form-control"required/>
          </div>
          <div className="col">
            <input type="text" name="primary_mobile_no" value={form.primary_mobile_no} onChange={handleChange} placeholder="Mobile No" className="form-control"required/>
          </div>
          <div className="col">
            <input type="text" name="address_line_1" value={form.address_line_1} onChange={handleChange} placeholder="Address" className="form-control"required/>
          </div>
          <div className="col">
            <button className="btn btn-primary" type="submit">{editId ? "Update" : "Add"}</button>
          </div>
        </div>
      </form>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Ledger Name</th>
            <th>Company</th>
            <th>Mobile</th>
            <th>Country</th>
            <th>Address</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.id}>
              <td>{c.ledger_name}</td>
              <td>{c.company_name}</td>
              <td>{c.primary_mobile_no}</td>
              <td>{c.country}</td>
              <td>{c.address_line_1}</td>
              <td>
                <button className="btn btn-warning btn-sm me-2" onClick={() => handleEdit(c)}>Edit</button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(c.id_crypt)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default CustomerDetails;
