import { Sequelize } from "sequelize";
import mysql from "mysql2/promise";

// MAMP default info
const DB_NAME = "assignment5";
const DB_USER = "root";
const DB_PASSWORD = "root";
const DB_HOST = "localhost";
const DB_PORT = 3306;

export const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: "mysql",
  logging: false,
});

export const connectDB = async () => {
  try {
    // sequelize can't create the database itself so we create it first
    const connection = await mysql.createConnection({
      host: DB_HOST,
      port: DB_PORT,
      user: DB_USER,
      password: DB_PASSWORD,
    });
    await connection.query(`CREATE DATABASE IF NOT EXISTS ${DB_NAME}`);
    await connection.end();

    await sequelize.authenticate();

    await sequelize.sync({ alter: true });

    console.log("DB connected successfully");
  } catch (error) {
    console.log("Failed to connect to DB:", error.message);
  }
};
