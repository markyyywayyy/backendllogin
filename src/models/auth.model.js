const db_conn = require("../config/db");
const generateUUID = require("../utils/generateUUID");

const createUserTable = async () => {
  try {
    const sql = `
        CREATE TABLE IF NOT EXISTS users(
            id VARCHAR(50) NOT NULL,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(100) NOT NULL
        )
    `;

    await db_conn.query(sql);
  } catch (error) {
    console.log(error);
  }
};

const createUser = async (name, email, password) => {
  try {
    const id = generateUUID();
    const user = await db_conn.query(
      `INSERT INTO users (id, name, email, password) VALUES (?,?,?,?)`,
      [id, name, email, password]
    );

    return user;
  } catch (error) {
    console.log(error);
  }
};

const ifEmailExists = async (email) => {
  const normalizedEmail = email.trim().toLowerCase();

  const user = await db_conn.query(`SELECT * FROM users WHERE email = ?`, [
    normalizedEmail,
  ]);

  return user[0];
};

module.exports = { createUserTable, createUser, ifEmailExists };
