import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [contacts, setContacts] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [group, setGroup] = useState("Friends");
  const [tags, setTags] = useState("");

  const [groups, setGroups] = useState([
  "Friends",
  "Office",
  "Clients",
]);

const [newGroup, setNewGroup] = useState(""); 
const [selectedFilter, setSelectedFilter] = useState("All Contacts");
  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/contacts"
      );

      setContacts(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const addContact = async () => {
  try {
    await axios.post(
      "http://localhost:5000/api/contacts",
      {
        name,
        email,
        phone,
        group,
        tags,
      }
    );

    alert("Contact Added Successfully!");

    setName("");
    setEmail("");
    setPhone("");
    setGroup("Friends");
    setTags("");

    fetchContacts();
  } catch (error) {
    if (
      error.response?.data?.message ===
      "Duplicate Contact Found"
    ) {
      alert("Duplicate Contact Found!");
    } else {
      alert("Failed to add contact");
    }
  }
};

const deleteContact = async (id) => {
  try {
    await axios.delete(
      `http://localhost:5000/api/contacts/${id}`
    );

    alert("Contact Deleted Successfully!");

    fetchContacts();
  } catch (error) {
    console.log(error);
    alert("Failed to delete contact");
  }
};
const editContact = async (contact) => {
  const newName = prompt(
    "Enter Name",
    contact.name
  );

  const newEmail = prompt(
    "Enter Email",
    contact.email
  );

  const newPhone = prompt(
    "Enter Phone",
    contact.phone
  );

  const newGroup = prompt(
    "Enter Group",
    contact.group
  );

  const newTags = prompt(
    "Enter Tags",
    contact.tags
  );

  try {
    await axios.put(
      `http://localhost:5000/api/contacts/${contact._id}`,
      {
        name: newName,
        email: newEmail,
        phone: newPhone,
        group: newGroup,
        tags: newTags,
      }
    );

    alert("Contact Updated Successfully!");
    fetchContacts();
  } catch (error) {
    console.log(error);
    alert("Failed to update contact");
  }
};
const exportCSV = () => {
  window.open(
    "http://localhost:5000/api/contacts/export",
    "_blank"
  );
};
  return (
    <div className="container">
      <h1 className="main-title">
        Contact Management System
      </h1>

      {/* CRUD */}
      <section className="section">
        <h2>CRUD Operations</h2>

        <div className="form-container">
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Phone"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
          />

          <select
            value={group}
            onChange={(e) =>
              setGroup(e.target.value)
            }
          >
            <option>Friends</option>
            <option>Office</option>
            <option>Clients</option>
          </select>

          <input
            type="text"
            placeholder="Tags (VIP, Customer)"
            value={tags}
            onChange={(e) =>
              setTags(e.target.value)
            }
          />

          <button onClick={addContact}>
            Add Contact
          </button>
        </div>
      </section>

      {/* Bulk Upload */}
      <section className="section">
        <h2>
          Bulk Contact Upload (CSV /
          Excel)
        </h2>

        <input
          className="file-upload"
          type="file"
        />
      </section>

      {/* Export */}
      <section className="section">
        <h2>
          Contact Export (CSV / Excel)
        </h2>

        <button onClick={exportCSV}>
  Export CSV
</button>
      </section>

      {/* Group Creation */}
      <section className="section">
        <h2>Contact Group Creation</h2>

        <div className="form-container">
          <input
            type="text"
            placeholder="Enter New Group Name"
          />

          <button>Add Group</button>
        </div>

        <br />

        <div className="group-list">
          <span className="group-item">
            Friends
          </span>
          <span className="group-item">
            Office
          </span>
          <span className="group-item">
            Clients
          </span>
        </div>
      </section>

      {/* Tags */}
      <section className="section">
        <h2>Tag Management</h2>

        <div className="tag-list">
          <span className="tag-item">
            VIP
          </span>
          <span className="tag-item">
            Customer
          </span>
          <span className="tag-item">
            Lead
          </span>
          <span className="tag-item">
            Important
          </span>
        </div>
      </section>

      {/* Statistics */}
      <section className="section">
        <h2>Contact Statistics</h2>

        <div className="stats-container">
          <div className="card">
            <h3>Total Contacts</h3>
            <p>{contacts.length}</p>
          </div>

          <div className="card">
            <h3>Total Groups</h3>
            <p>3</p>
          </div>

          <div className="card">
            <h3>VIP Contacts</h3>
            <p>0</p>
          </div>

          <div className="card">
            <h3>Friends Contacts</h3>
            <p>
              {
                contacts.filter(
                  (c) =>
                    c.group === "Friends"
                ).length
              }
            </p>
          </div>
        </div>
      </section>

      {/* Duplicate Detection */}
      <section className="section">
        <h2>
          Duplicate Contact Detection
        </h2>

        <p>
          System automatically checks
          duplicate email addresses and
          phone numbers before saving.
        </p>
      </section>

      {/* Audience Filter */}
      <section className="section">
        <h2>
          Audience Segmentation Filters
        </h2>

        <select
  className="filter-select"
  value={selectedFilter}
  onChange={(e) => setSelectedFilter(e.target.value)}
>
  <option>All Contacts</option>
  <option>Friends</option>
  <option>Office</option>
  <option>Clients</option>
  <option>VIP</option>
</select>
      </section>

      {/* Contact List */}
      <section className="section">
        <h2>Contact List</h2>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Group</th>
                <th>Tags</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {
  contacts
    .filter(
      (contact) =>
        selectedFilter === "All Contacts" ||
        contact.group === selectedFilter ||
        contact.tags === selectedFilter
    )
    .map(
                (contact) => (
                  <tr
                    key={contact._id}
                  >
                    <td>
                      {contact.name}
                    </td>
                    <td>
                      {contact.email}
                    </td>
                    <td>
                      {contact.phone}
                    </td>
                    <td>
                      {contact.group}
                    </td>
                    <td>
                      {contact.tags}
                    </td>

                    <td>
  <button
  className="edit-btn"
  onClick={() =>
    editContact(contact)
  }
>
  Edit
</button>

  <button
    className="delete-btn"
    onClick={() =>
      deleteContact(contact._id)
    }
  >
    Delete
  </button>
</td>
                  </tr>
                )
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default App;