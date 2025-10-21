import { Appointment, User, Staff, Service } from "../models/index.js";
import { sendEmail } from "../utils/email.js";

// ✅ Book a new appointment
export const bookAppointment = async (req, res) => {
  try {
    const { userId, staffId, serviceId, date, time } = req.body;

    // Get service price
    const service = await Service.findByPk(serviceId);
    if (!service) return res.status(404).json({ message: "Service not found" });

    const appointment = await Appointment.create({
      userId,
      staffId,
      serviceId,
      date,
      time,
      totalAmount: service.price,
    });

    await sendEmail(
      req.user.email,
      "Appointment Confirmation",
      `Hello ${req.user.name}, your appointment for ${service.name} is booked on ${date} at ${time}.`
    );

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      data: appointment,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Get all appointments
export const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      include: [User, Staff, Service],
    });
    res.json({ success: true, data: appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Get single appointment
export const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findByPk(id, {
      include: [User, Staff, Service],
    });
    if (!appointment)
      return res.status(404).json({ message: "Appointment not found" });

    res.json({ success: true, data: appointment });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Update appointment status (reschedule / cancel)
export const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, time, status } = req.body;

    const appointment = await Appointment.findByPk(id);
    if (!appointment)
      return res.status(404).json({ message: "Appointment not found" });

    await appointment.update({ date, time, status });
    res.json({
      success: true,
      message: "Appointment updated",
      data: appointment,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
