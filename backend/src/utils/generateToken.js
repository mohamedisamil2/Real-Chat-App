import jwt from "jsonwebtoken";
import { Env } from "./env.js";

const generateToken = (res, userId) => {
  const token = jwt.sign({ userId }, Env.TOKEN_NODE, {
    expiresIn: "30d",
  });

  // cookies
  res.cookie("jwt", token, {
    httpOnly: true,
    secure: Env.NODE_ENV !== "development",
    sameSite: "lax",
    maxAge: 30 * 24 * 60 * 60 * 1000,
  });
};

export default generateToken;
