const User = require("../models/auth.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const comparePassword = require("../utils/compare.password");
const generateToken = require("../utils/generate.token");

const handleRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let errors = [];

    if (!name) errors.push({ field: "name", message: "Name is required" });
    if (!email) errors.push({ field: "email", message: "Email is required" });
    if (!password)
      errors.push({ field: "password", message: "Password is required" });

    if (errors.length > 0) return res.status(400).json(errors);

    const isEmailExist = await User.ifEmailExists(email);

    if (isEmailExist)
      return res.status(400).json({ message: "Email already registered" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    try {
      await User.createUser(name, email, hashedPassword);
    } catch (error) {
      console.log(error);
    }

    res.status(200).json({
      message: "User has been created successfully.",
    });
  } catch (error) {
    console.log(error);
  }
};

const handleLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    let errors = [];

    if (!email) errors.push({ field: "email", message: "Email is required" });
    if (!password)
      errors.push({ field: "password", message: "Password is required" });

    if (errors.length > 0) return res.status(400).json(errors);

    const isUserRegistered = await User.ifEmailExists(email);

    if (!isUserRegistered)
      return res.status(401).json({ message: "User not registered or found" });

    // console.log(isUserRegistered)

    const isPasswordValid = await comparePassword(
      password,
      isUserRegistered.password
    );

    if (!isPasswordValid)
      return res.status(400).json({ message: "Incorrect password" });

    const token = await generateToken(isUserRegistered);

    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 12,
      secure: false,
      sameSite: "None",
    });

    return res.status(200).json({ message: "login success" });
  } catch (error) {
    console.log(error);
  }
};

module.exports = { handleRegister, handleLogin };
