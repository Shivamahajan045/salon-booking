import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function Dashboard() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      const { data } = await API.get("/services");
      setServices(data.data);
    };
    fetchServices();
  }, []);

  return (
    <div>
      <h2>Services</h2>
      <div className="service-list">
        {services.map((service) => (
          <div key={service.id} className="service-card">
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <p>Price: ₹{service.price}</p>
            <p>Duration: {service.duration} mins</p>
          </div>
        ))}
      </div>
    </div>
  );
}
