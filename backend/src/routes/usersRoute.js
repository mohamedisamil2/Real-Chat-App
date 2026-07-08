import express from "express";

const router = express.Router();

router.get("/login", (req, res) => {
  res.send("login user successfully");
});
router.get("/register", (req, res) => {
  res.send("register user successfully");
});
router.get("/logout", (req, res) => {
  res.send("logout user successfully");
});

export default router;
