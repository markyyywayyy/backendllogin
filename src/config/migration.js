const { createUserTable } = require("../models/auth.model");

async function Migrate() {
  try {
    await createUserTable();
  } catch (error) {
    console.log(error);
  }
}

Migrate();
