import React, { useState, useEffect } from "react";
import API from "../api/api.js";

export default function ManageStaff() {
  const [staff, setStaff] = useState([]);
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");

  useEffect(() => {
    const fetchStaff = async () => {
      const { data } = await API.get("/admin/staff");
      setStaff(data.data);
    };
    fetchStaff();
  }, []);

  const addStaff = async () => {
    const { data } = await API.post("/admin/staff", { name, specialization });
    setStaff([...staff, data.staff]);
    setName("");
    setSpecialization("");
  };

  const deleteStaff = async (id) => {
    await API.delete(`/admin/staff/${id}`);
    setStaff(staff.filter((s) => s.id !== id));
  };

  return (
    <div>
      <h2>Manage Staff</h2>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Specialization"
        value={specialization}
        onChange={(e) => setSpecialization(e.target.value)}
      />
      <button onClick={addStaff}>Add Staff</button>

      <ul>
        {staff.map((s) => (
          <li key={s.id}>
            {s.name} - {s.specialization}{" "}
            <button onClick={() => deleteStaff(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
