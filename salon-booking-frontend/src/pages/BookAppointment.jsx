import React, { useState, useEffect } from "react";
import API from "../api/api.js";

export default function BookAppointment() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  useEffect(() => {
    // Fetch all services from backend
    const fetchServices = async () => {
      try {
        const { data } = await API.get("/services");
        setServices(data.data);
      } catch (err) {
        console.error(err);
        alert("Failed to load services");
      }
    };
    fetchServices();
  }, []);

  const handleBooking = async () => {
    if (!selectedService || !date || !time) {
      alert("Please select service, date, and time");
      return;
    }

    try {
      // 1️⃣ Create Razorpay order on backend
      const { data: orderData } = await API.post("/appointments/create-order", {
        serviceId: selectedService,
        date,
        time,
      });

      // 2️⃣ Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY,
        amount: orderData.amount, // in paise
        currency: "INR",
        name: "Salon Booking",
        description: "Appointment Payment",
        order_id: orderData.id,
        handler: async function (response) {
          try {
            // 3️⃣ Verify payment and create appointment
            await API.post("/appointments/verify-payment", {
              ...response,
              serviceId: selectedService,
              date,
              time,
            });
            alert("Booking successful!");
          } catch (err) {
            console.error(err);
            alert("Payment verified but booking failed");
          }
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
        },
        theme: { color: "#3399cc" },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Failed to initiate payment");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "20px auto" }}>
      <h2>Book Appointment</h2>

      <label>Service:</label>
      <select
        value={selectedService}
        onChange={(e) => setSelectedService(e.target.value)}
      >
        <option value="">Select Service</option>
        {services.map((service) => (
          <option key={service.id} value={service.id}>
            {service.name} - ₹{service.price} ({service.duration} mins)
          </option>
        ))}
      </select>

      <label>Date:</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <label>Time:</label>
      <input
        type="time"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button
        onClick={handleBooking}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          background: "#3399cc",
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        Pay & Book
      </button>
    </div>
  );
}
