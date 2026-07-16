import asyncHandler from "express-async-handler";
import generateToken from "../utils/generateToken.js";
// import { sendWelcomeEmail } from "../emails/emailHandler.js";
import Users from "../models/usersModel.js";
import { Env } from "../utils/env.js";
import { sendWelcomeEmail } from "../email/emailHandler.js";
import cloudinary from "../lib/cloudinary.js";

const registerUser = asyncHandler(async (req, res) => {
  // console.log("=== registerUser called ===");
  // console.log(req.body);
  const { name, email, password } = req.body;

  // find User is Exists or not Exists

  const existUser = await Users.findOne({ email });
  if (existUser) {
    res.status(400);
    throw new Error("User already Exists");
  }

  // if not exists user create new user

  const user = await Users.create({
    name,
    email,
    password,
  });

  // if create new user send this message
  if (user) {
    try {
      await sendWelcomeEmail(user.name, user.email, Env.CLIENT_URL);
      // console.log("");
    } catch (error) {
      console.error("failed sending email:", error);
    }
    generateToken(res, user._id);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  } else {
    res.status(401);
    throw new Error("Invalid User data");
  }
});

// User auth Login

const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await Users.findOne({ email });

  // if user Account Exist Send me message to login
  if (user && (await user.matchPassword(password))) {
    generateToken(res, user._id);
    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
    });
  } else {
    res.status(401);
    throw new Error("Invalid email or password");
  }
});

// User logout

const logoutUser = asyncHandler(async (req, res) => {
  // const { email, password } = req.body;
  res.cookie("jwt", "", {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: "User Logout Successfully" });
});

// Get Profile User
const getProfileUser = asyncHandler(async (req, res) => {
  // console.log(req.user);
  const user = {
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
  };
  res.status(200).json(user);
});

// Update User Profile
const updateUserProfile = asyncHandler(async (req, res) => {
  // console.log(req.body);
  const { profilePic } = req.body;
  const user = await Users.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;

    if (req.body.password) {
      user.password = req.body.password || user.password;
    }
    if (req.body.profilePic) {
      const uploadResponse = await cloudinary.uploader.upload(
        req.body.profilePic,
      );
      // console.log("1, upload done");

      user.profilePic = uploadResponse.secure_url;
      // console.log("user profile:", uploadResponse.secure_url);
      // console.log("2, profile updated");
    }

    // just to handle error cuz next function in usermodel its ancient
    // try {
    //   const updateUser = await user.save();
    //   console.log("3. user saved");

    //   res.status(200).json({
    //     _id: updateUser._id,
    //     name: updateUser.name,
    //     email: updateUser.email,
    //     profilePic: updateUser.profilePic,
    //   });

    //   console.log("4. response sent");
    // } catch (err) {
    //   console.log(err);
    // }
    // update data of user
    const updateUser = await user.save();
    // console.log("saved profile:", updateUser.profilePic);

    res.status(200).json({
      _id: updateUser._id,
      name: updateUser.name,
      email: updateUser.email,
      password: updateUser.password,
      profilePic: updateUser.profilePic,
    });
    console.log("4. Response sent");
  } else {
    res.status(400);
    throw new Error("User Not Found");
  }
});

export {
  registerUser,
  authUser,
  logoutUser,
  getProfileUser,
  updateUserProfile,
};
