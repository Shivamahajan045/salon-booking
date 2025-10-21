import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Service = sequelize.define("Service", {
  name: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, allowNull: true },
  duration: { type: DataTypes.INTEGER, allowNull: false }, // in minutes
  price: { type: DataTypes.FLOAT, allowNull: false },
  isAvailable: { type: DataTypes.BOOLEAN, defaultValue: true },
});

export default Service;
