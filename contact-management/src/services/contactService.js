import axios from "axios";

const API_URL = "http://localhost:5000/api";

// Get all contacts
export const getContacts = () => {
  return axios.get(`${API_URL}/contacts`);
};

// Add contact
export const createContact = (contactData) => {
  return axios.post(`${API_URL}/contacts`, contactData);
};

// Upload CSV/Excel file
export const uploadFile = (formData) => {
  return axios.post(`${API_URL}/upload`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Update contact
export const updateContact = (id, data) => {
  return axios.put(`${API_URL}/contacts/${id}`, data);
};

// Delete contact
export const deleteContact = (id) => {
  return axios.delete(`${API_URL}/contacts/${id}`);
};

// Export contacts CSV
export const exportContacts = () => {
  window.open(`${API_URL}/contacts/export`, "_blank");
};

// Contact Statistics
export const getStatistics = () => {
  return axios.get(`${API_URL}/contacts/stats`);
};