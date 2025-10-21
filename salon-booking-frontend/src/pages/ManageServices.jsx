import React, { useState, useEffect } from "react";
import API from "../api/api.js";

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await API.get("/admin/services");
      setServices(data.data);
    };
    fetchServices();
  }, []);

  const addService = async () => {
    const { data } = await API.post("/admin/services", {
      name,
      description,
      price,
      duration,
    });
    setServices([...services, data.service]);
    setName("");
    setDescription("");
    setPrice("");
    setDuration("");
  };

  const deleteService = async (id) => {
    await API.delete(`/admin/services/${id}`);
    setServices(services.filter((s) => s.id !== id));
  };

  return (
    <div>
      <h2>Manage Services</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        placeholder="Duration (mins)"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <button onClick={addService}>Add Service</button>

      <ul>
        {services.map((s) => (
          <li key={s.id}>
            {s.name} - ₹{s.price} ({s.duration} mins)
            <button onClick={() => deleteService(s.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
