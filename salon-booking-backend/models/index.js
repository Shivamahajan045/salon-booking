import sequelize from "../config/db.js";
import User from "./user.js";
import Staff from "./staff.js";
import Service from "./service.js";
import Appointment from "./appointment.js";
import Review from "./review.js";

// Relationships
User.hasMany(Appointment);
Appointment.belongsTo(User);

Staff.hasMany(Appointment);
Appointment.belongsTo(Staff);

Service.hasMany(Appointment);
Appointment.belongsTo(Service);

User.hasMany(Review);
Review.belongsTo(User);

Service.hasMany(Review);
Review.belongsTo(Service);

export { sequelize, User, Staff, Service, Appointment, Review };
