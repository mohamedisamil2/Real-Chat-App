import express from "express";
import dotenv from "dotenv";
import usersRoute from "./routes/usersRoute.js";
import { errorHandler, notFound } from "./middleware/errorMiddlerware.js";
import { Env } from "./utils/env.js";
import { db } from "./config/db.js";

dotenv.config();
db();
const app = express();

const port = Env.PORT || 3000;

// MiddleWare
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/user", usersRoute);

app.use(errorHandler);
app.use(notFound);

app.listen(port, () => {
  console.log(`server running in Port:${port} `);
});
