import express from "express";
import dotenv from "dotenv";
import usersRoute from "./routes/usersRoute.js";

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;

app.use("/api/user", usersRoute);

app.listen(port, () => {
  console.log(`server running in Port:${port} `);
});
