import { DataTypes } from "sequelize";
import { sequelize } from "../connection.db.js";

function checkNameLength(name) {
  if (!name || name.length <= 2) {
    throw new Error("Name must be more than 2 characters.");
  }
}

// Users using define
export const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: { msg: "Invalid email format." },
      },
    },
    password: {
      type: DataTypes.STRING,
      validate: {
        checkPasswordLength(value) {
          if (value.length <= 6) {
            throw new Error("Password must be more than 6 characters.");
          }
        },
      },
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      defaultValue: "user",
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeCreate: (user) => {
        checkNameLength(user.name);
      },
    },
  }
);
