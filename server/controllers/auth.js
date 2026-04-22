const express = require("express");
const userSchema = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();
const SECRET_KEY = process.env.SECRET_KEY;

const Register = async (req, res) => {
  try {
    const { name, email, phone, password, role, status } = req.body;
    const checkUser = await userSchema.findOne({ email });
    if (checkUser) {
      res.json({ success: false, message: "Email already exists!" });
    } else {
      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = await new userSchema({
        name,
        email,
        phone,
        password: hashedPassword,
        role,
        addedBy: req.user ? req.user : null,
      }).save();
      res.json({ success: true, message: "Account created!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};
const Login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const checkUser = await userSchema.findOne({ email });
    if (!checkUser) {
      res.json({ success: false, message: "Invalid credential" });
    } else {
      const checkPassword = await bcrypt.compare(password, checkUser?.password);
      if (!checkPassword) {
        res.json({ success: false, message: "Invalid credential" });
      } else {
        const token = await jwt.sign(
          {
            id: checkUser.id, // Include user ID
            role: checkUser.uType, // Include user role
          },
          SECRET_KEY // Secret key
          // { expiresIn: "1h" } // Optional: Set token expiration time
        );
        res.json({
          success: true,
          message: "Login successful",
          token,
          user: checkUser,
        });
      }
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};

const GetProfile = async (req, res) => {
  try {
    const user = await userSchema.findById(req.user);
    if (user) {
      res.json({ success: true, user });
    } else {
      res.json({ success: false, message: "User not found!" });
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Some internal error occurred!" });
  }
};

const UpdateUserProfile = async (req, res) => {
  try {
    const userId = req.user; // You must have auth middleware that sets req.user

    const { name, email, phone, password } = req.body;
    const profile = req?.file?.filename;
    const updateFields = {};

    if (name) updateFields.name = name;
    if (profile) updateFields.profile = profile;
    if (email) updateFields.email = email;
    if (phone) updateFields.phone = phone;
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      updateFields.password = hashedPassword;
    }

    if (Object.keys(updateFields).length === 0) {
      return res.json({
        success: false,
        message: "No fields provided to update.",
      });
    }

    const updatedUser = await userSchema.findByIdAndUpdate(
      userId,
      { $set: updateFields },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.json({
        success: false,
        message: "User not found.",
      });
    }

    res.json({
      success: true,
      message: "Profile updated successfully.",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.json({
      success: false,
      message: "Internal server error.",
    });
  }
};

module.exports = { Register, Login, GetProfile, UpdateUserProfile };
