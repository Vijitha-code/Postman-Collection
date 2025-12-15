const BASE_URL = "https://demo.sschitfunds.com/api/1/public";
// Register
export const registerApi = async (data) => {
  const response = await fetch(`${BASE_URL}/api/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};
// Login
export const loginApi = async (data) => {
  const response = await fetch(`${BASE_URL}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(data),
  });
  return response.json();
};
// Reset Password
export const resetPasswordApi = async (data) => {
  const token = localStorage.getItem("token");
  const response = await fetch(`${BASE_URL}/api/resetpassword`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });
  return response.json();
};
// Get all customers
export const getCustomers = async () => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/customers`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to fetch customers");
  return res.json();
};
// Create a customer
export const createCustomer = async (data) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/customers`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [data] }), // backend expects array
  });
  if (!res.ok) throw new Error("Failed to create customer");
  return res.json();
};
// Update a customer
export const updateCustomer = async (idCrypt, data) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/customers/${idCrypt}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update customer");
  return res.json();
};
// Delete a customer
export const deleteCustomer = async (idCrypt) => {
  const token = localStorage.getItem("token");
  const res = await fetch(`${BASE_URL}/api/customers/${idCrypt}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) throw new Error("Failed to delete customer");
  return res.json();
};
