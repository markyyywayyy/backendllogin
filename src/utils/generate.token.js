const jwt = require("jsonwebtoken");

const generateToken = async (user) => {
  try {
    return jwt.sign({ user }, "secret-key-101", { expiresIn: "1d" });
  } catch (error) {
    console.log(error);
  }
};

module.exports = generateToken;
