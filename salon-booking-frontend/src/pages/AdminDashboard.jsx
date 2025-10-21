import React from "react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <ul>
        <li>
          <Link to="/admin/users">Manage Users</Link>
        </li>
        <li>
          <Link to="/admin/appointments">Manage Appointments</Link>
        </li>
        <li>
          <Link to="/admin/services">Manage Services</Link>
        </li>
        <li>
          <Link to="/admin/staff">Manage Staff</Link>
        </li>
        <li>
          <Link to="/admin/reviews">Manage Reviews</Link>
        </li>
      </ul>
    </div>
  );
}
