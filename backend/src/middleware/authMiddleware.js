import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import Users from "../models/usersModel.js";
import { Env } from "../utils/env.js";

const protect = asyncHandler(async (req, res, next) => {
  let token = req.cookies?.jwt;

  if (token) {
    try {
      // verfiy token
      const decoded = jwt.verify(token, Env.TOKEN_NODE);
      
      // find the user from db
      // instead of writing req.user = user, I wrote req.user
      req.user = await Users.findById(decoded.userId).select("-password");
      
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
