import express from "express";
// import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import cors from "cors";
import usersRoute from "./routes/usersRoute.js";
import messagesRoute from "./routes/messagesRoute.js";
import { errorHandler, notFound } from "./middleware/errorMiddlerware.js";
import { Env } from "../src/utils/env.js";
import { db } from "./config/db.js";
import { app, server } from "./lib/socket.js";

const port = Env.PORT || 5000;

// MiddleWare
app.use(express.json({limit: "20mb"}));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use(cookieParser());
app.use(cors({ origin: Env.CLIENT_URL, credentials: true }));

// app.get("/test", (req, res) => {
//   console.log("Test route reached");
//   res.json({ message: "Server is working" });
// });

// routes
app.use("/api/user", usersRoute);
app.use("/api/message", messagesRoute);

app.use(errorHandler);
app.use(notFound);

server.listen(port, () => {
  console.log(`server running in Port:${port} `);
  db();

});
