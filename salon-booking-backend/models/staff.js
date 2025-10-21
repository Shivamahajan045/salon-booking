import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Staff = sequelize.define("Staff", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  specialization: { type: DataTypes.STRING, allowNull: true },
  availability: { type: DataTypes.JSON, allowNull: true }, // example: { mon: "9-5", tue: "off" }
});

export default Staff;
