import jwt from "jsonwebtoken";
import Users from "../models/usersModel.js";
import { Env } from "../utils/env.js";

export const socketMiddleware = async (socket, next) => {
  try {
    // extract token from http-only cookies
    const token = socket.handshake.headers.cookie
      ?.split("; ")
      .find((row) => row.startsWith("jwt="))
      ?.split("=")[1];

    if (!token) {
      console.log("socket connection rejected: No token provided");
      return next(new Error("Unauthorized - No Token Provided"));
    }

    // verfiy token
    const decoded = jwt.verify(token, Env.TOKEN_NODE);
    if (!decoded) {
      console.log("socket connection rejected: Invalid Token ");
      return next(new Error("Unauthorized - Invalid Token "));
    }

    // find the user from db
    const user = await Users.findById(decoded.userId).select("-password");
    if (!user) {
      console.log("socket connection rejected: User Not found ");
      return next(new Error("user not found "));
    }

    // instead of writing socket.user, I wrote socket.user = user
    socket.user = user;
    socket.userId = user._id.toString();

    console.log(`socket Authenticated for user : ${user.name} ${user._id}`);

    next();
  } catch (error) {
    console.log("Error in socket Authentication: ", error.message);
    return next(new Error("Unauthorized -Authentication failed "));
  }
};
