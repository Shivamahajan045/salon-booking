import Service from "../models/service.js";

// ✅ Add a new service
export const addService = async (req, res) => {
  try {
    const { name, description, price, duration } = req.body;

    const service = await Service.create({
      name,
      description,
      price,
      duration,
    });

    res.status(201).json({
      success: true,
      message: "Service added successfully",
      data: service,
    });
  } catch (error) {
    console.error("Error adding service:", error);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Get all services
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.findAll();
    res.json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Get single service
export const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findByPk(id);

    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });

    res.json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Update a service
export const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, duration } = req.body;

    const service = await Service.findByPk(id);
    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });

    await service.update({ name, description, price, duration });

    res.json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

// ✅ Delete a service
export const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findByPk(id);
    if (!service)
      return res
        .status(404)
        .json({ success: false, message: "Service not found" });

    await service.destroy();
    res.json({ success: true, message: "Service deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
