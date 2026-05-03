import mongoose from "mongoose";
import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import { generateToken, signRefreshToken } from "../services/jwt.js";

const formatDate = (value = new Date()) => {
  const date = new Date(value);
  const pad = (n) => String(n).padStart(2, "0");

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
};

export const signup = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const validFields = ["email", "username", "password"];

    for (const field of validFields) {
      if (!req.body[field]) {
        if (session.inTransaction()) {
          await session.abortTransaction();
        }
        await session.endSession();

        return res
          .status(400)
          .json({ success: false, message: `Missing the ${field} field` });
      }
    }
    const { email, username, password } = req.body;

    const userValid = await User.findOne({ email }).session(session);
    if (userValid) {
      if (session.inTransaction()) {
        await session.abortTransaction();
      }
      await session.endSession();
      return res
        .status(400)
        .json({ success: false, message: "User already exists" });
    }
    const hashedPass = await bcrypt.hash(password, 12);
    const newUser = await User.create(
      [{ email, username, password: hashedPass }],
      { session },
    );

    if (session.inTransaction()) {
      await session.commitTransaction();
    }
    await session.endSession();

    const user = {
      id: newUser[0].id,
      email: newUser[0].email,
      username: newUser[0].username,
      created: newUser[0].createdAt,
    };
    const token = generateToken(newUser[0].id);
    const refreshToken = signRefreshToken(newUser[0].id); // long expiry

    res.cookie("accessToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res
      .status(201)
      .json({ success: true, message: "User created", user, token });
  } catch (err) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    await session.endSession();
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const validFields = ["email", "password"];
    for (const field of validFields) {
      if (!req.body[field]) {
        return res
          .status(400)
          .json({ success: false, message: `Missing the ${field} field` });
      }
    }
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(400)
        .json({ success: false, message: `Invalid credentials` });
    }
    const validatePass = await bcrypt.compare(password, user.password);
    if (!validatePass) {
      return res
        .status(400)
        .json({ success: false, message: `Invalid credentials` });
    }
    const token = generateToken(user.id);
    const refreshToken = signRefreshToken(user.id); // long expiry

    res.cookie("accessToken", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 15 * 60 * 1000,
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const newUser = {
      id: user.id,
      email: user.email,
      username: user.username,
      created: user.createdAt,
      loginTime: formatDate(),
    };
    return res.status(201).json({
      success: true,
      message: "Logged in successfully",
      newUser,
      token,
    });
  } catch (err) {
    next(err);
  }
};
export const getUser = async (req, res, next) => {
  try {
    const token = req.user;
    const user = await User.findById({ _id: token }).select("-password");
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }
    return res
      .status(200)
      .json({ success: true, message: "User retrieved", user });
  } catch (err) {
    next(err);
  }
};
export const updateUserDetails = async (req, res, next) => {
  try {
    const validFields = ["email", "username", "password"];
    const update = {};
    for (const field of validFields) {
      if (req.body[field]) {
        update[field] = req.body[field];
      }
    }
    if (Object.keys(update).length === 0) {
      return res.status(400).json({
        success: false,
        message: "No valid fields provided for update",
      });
    }
    if (update.password) {
      update.password = await bcrypt.hash(update.password, 12);
    }
    const newUser = await User.findOneAndUpdate(
      { _id: req.user },
      { $set: update },
      {
        returnDocument: "after",
        runValidators: true,
      },
    ).select("-password");
    if (!newUser) {
      return res
        .status(400)
        .json({ success: false, message: "Failed to update user" });
    }

    const user = {
      id: newUser.id,
      email: newUser.email,
      username: newUser.username,
      created: newUser.createdAt,
      updatedAt: formatDate(),
    };
    return res.status(200).json({
      success: true,
      message: "User details updated successfully",
      user,
    });
  } catch (err) {
    next(err);
  }
};
