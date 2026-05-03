import { Router } from "express";
import {
  getUser,
  login,
  signup,
  updateUserDetails,
} from "../controllers/auth.controller.js";
import { protect, refreshToken } from "../middleware/auth.middleware.js";

const authRoute = Router();

authRoute.post("/signup", signup);
authRoute.post("/login", login);
authRoute.get("/get-user", protect, getUser);
authRoute.patch("/update/user", protect, updateUserDetails);
authRoute.delete("/delete/user/:id", protect);
authRoute.post("/refresh", refreshToken);

export default authRoute;
