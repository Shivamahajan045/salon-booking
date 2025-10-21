import { User, Appointment, Service, Staff, Review } from "../models/index.js";

// ✅ Users
export const getAllUsers = async (req, res) => {
  const users = await User.findAll({ attributes: { exclude: ["password"] } });
  res.json({ success: true, data: users });
};

export const deleteUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  await user.destroy();
  res.json({ success: true, message: "User deleted" });
};

// ✅ Appointments
export const getAllAppointments = async (req, res) => {
  const appointments = await Appointment.findAll({
    include: [User, Staff, Service],
  });
  res.json({ success: true, data: appointments });
};

export const updateAppointmentStatus = async (req, res) => {
  const appointment = await Appointment.findByPk(req.params.id);
  if (!appointment)
    return res.status(404).json({ message: "Appointment not found" });
  const { status } = req.body;
  appointment.status = status;
  await appointment.save();
  res.json({ success: true, data: appointment });
};

// ✅ Services
export const getAllServices = async (req, res) => {
  const services = await Service.findAll();
  res.json({ success: true, data: services });
};

export const addService = async (req, res) => {
  const { name, description, duration, price } = req.body;
  const service = await Service.create({ name, description, duration, price });
  res.status(201).json({ success: true, data: service });
};

export const updateService = async (req, res) => {
  const service = await Service.findByPk(req.params.id);
  if (!service) return res.status(404).json({ message: "Service not found" });
  await service.update(req.body);
  res.json({ success: true, data: service });
};

export const deleteService = async (req, res) => {
  const service = await Service.findByPk(req.params.id);
  if (!service) return res.status(404).json({ message: "Service not found" });
  await service.destroy();
  res.json({ success: true, message: "Service deleted" });
};

// ✅ Staff
export const getAllStaff = async (req, res) => {
  const staff = await Staff.findAll();
  res.json({ success: true, data: staff });
};

export const addStaff = async (req, res) => {
  const staff = await Staff.create(req.body);
  res.status(201).json({ success: true, data: staff });
};

export const updateStaff = async (req, res) => {
  const staff = await Staff.findByPk(req.params.id);
  if (!staff) return res.status(404).json({ message: "Staff not found" });
  await staff.update(req.body);
  res.json({ success: true, data: staff });
};

export const deleteStaff = async (req, res) => {
  const staff = await Staff.findByPk(req.params.id);
  if (!staff) return res.status(404).json({ message: "Staff not found" });
  await staff.destroy();
  res.json({ success: true, message: "Staff deleted" });
};

// ✅ Reviews
export const getAllReviews = async (req, res) => {
  const reviews = await Review.findAll({ include: [User, Service, Staff] });
  res.json({ success: true, data: reviews });
};
