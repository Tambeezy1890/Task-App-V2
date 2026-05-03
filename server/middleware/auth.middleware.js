import {
  generateToken,
  verifyRefreshToken,
  verifyToken,
} from "../services/jwt.js";

export const protect = (req, res, next) => {
  try {
    const header = req.headers.authorization;
    let token;

    if (header?.startsWith("Bearer ")) {
      token = header.split(" ")[1];
    }
    if (!token && req.cookies?.accessToken) {
      token = req.cookies.accessToken;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Unauthorised access",
      });
    }

    const decoded = verifyToken(token);

    if (!decoded) {
      return res.status(403).json({
        success: false,
        message: "Invalid or expired access token",
      });
    }

    req.user = decoded.id;
    next();
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: "Forbidden access",
    });
  }
};

export const refreshToken = (req, res) => {
  try {
    const token = req.cookies.refreshToken;

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Refresh token missing",
      });
    }

    const decoded = verifyRefreshToken(token);

    const newAccessToken = generateToken(decoded.id);

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 15 * 60 * 1000,
    });

    return res.status(200).json({
      success: true,
      message: "New access token generated",
    });
  } catch (err) {
    return res.status(403).json({
      success: false,
      message: "Refresh token expired or invalid",
    });
  }
};
