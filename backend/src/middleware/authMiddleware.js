import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import Users from "../models/usersModel.js";
import { Env } from "../utils/env.js";

const protect = asyncHandler(async (req, res, next) => {
  // console.log("Cookies:", req.cookies)
  let token = req.cookies?.jwt;
     
  if (token) {
    try {
      const decoded = jwt.verify(token, Env.TOKEN_NODE);
      // console.log("Decoded:", decoded);
      req.user = await Users.findById(decoded.userId).select("-password");
      // console.log("User:", req.user);
      next();
    } catch (error) {
      res.status(401);
      throw new Error("Not Authorized, Invalid Token");
    }
  } else {
    res.status(401);
    throw new Error("Not Authorized, Invalid Token");
  }
});

export { protect };
