import http from "http";
import express from "express";
import { Server } from "socket.io";
import { Env } from "../utils/env.js";
import { socketMiddleware } from "../middleware/socketMiddleware.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [Env.CLIENT_URL],
    credentials: true,
  },
});

// apply authentication middelware to all socket connection
io.use(socketMiddleware);

// we will use this function to check if user online or not
export function getReciverSocketId(userId) {
  return userSocketMap[userId];
}

// this is storing online users
const userSocketMap = {}; // userId socketId

io.on("connection", (socket) => {
  console.log("A user Connected", socket.user.name);

  const userId = socket.userId;
  userSocketMap[userId] = socket.id;

  // console.log(userSocketMap);
  // io.emit() : is used to send events to all connected clients
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  // with socket.on we listen for events from clients
  socket.on("disconnect", () => {
    console.log("A user disConnected", socket.user.name);
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { io, server, app };
