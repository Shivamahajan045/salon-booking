import React, { useEffect, useState } from "react";
import API from "../api/api.js";

export default function ManageAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const { data } = await API.get("/admin/appointments");
      setAppointments(data.data);
    };
    fetchAppointments();
  }, []);

  const cancelAppointment = async (id) => {
    if (window.confirm("Cancel this appointment?")) {
      await API.delete(`/admin/appointments/${id}`);
      setAppointments(appointments.filter((a) => a.id !== id));
    }
  };

  return (
    <div>
      <h2>Manage Appointments</h2>
      <table>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Service</th>
            <th>Date</th>
            <th>Time</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a) => (
            <tr key={a.id}>
              <td>{a.user.name}</td>
              <td>{a.service.name}</td>
              <td>{a.date}</td>
              <td>{a.time}</td>
              <td>{a.status}</td>
              <td>
                <button onClick={() => cancelAppointment(a.id)}>Cancel</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
