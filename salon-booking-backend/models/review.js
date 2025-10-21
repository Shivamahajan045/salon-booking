import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const Review = sequelize.define("Review", {
  rating: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 1, max: 5 },
  },
  comment: { type: DataTypes.TEXT, allowNull: true },
  reply: { type: DataTypes.TEXT, allowNull: true }, // staff/admin response
});

export default Review;
