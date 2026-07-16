import asyncHandler from "express-async-handler";
import Users from "../models/usersModel.js";
import Messages from "../models/messagesModel.js";
import cloudinary from "../lib/cloudinary.js";
import { getReciverSocketId, io } from "../lib/socket.js";

// Get All Contact
const getAllContact = asyncHandler(async (req, res) => {
  // console.log("req.user=", req.user);
  const users = await Users.find({
    _id: {
      $ne: req.user._id,
    },
  }).select("-password");
  res.status(200).json(users);
});

// get Message By User Id
const getMessageByUserId = asyncHandler(async (req, res) => {
  const reciverId = req.params.id;

  const message = await Messages.find({
    $or: [
      {
        senderId: req.user._id,
        reciverId,
      },
      {
        senderId: reciverId,
        reciverId: req.user._id,
      },
    ],
  }).sort({ createdAt: 1 });
  res.status(200).json(message);
});

// send message to my friend
const sendMessage = asyncHandler(async (req, res) => {
  const { text, image } = req.body;
  const reciverId = req.params.id;
  const senderId = req.user._id;

  let imageUrl;

  if (image) {
    const uploadImg = await cloudinary.uploader.upload(image);
    imageUrl = uploadImg.secure_url;
  }

  const message = await Messages.create({
    senderId,
    reciverId,
    text,
    image: imageUrl,
  });

  // send message in real time if user online socket.io
  const reciverSocketId = getReciverSocketId(reciverId);
  if (reciverSocketId) {
    io.to(reciverSocketId).emit("message", message);
    console.log(message);
  }

  res.status(201).json(message);
});

// Get chat partner
const getChatPartner = asyncHandler(async (req, res) => {
  // console.log("1- Controller started");

  const myId = req.user._id;

  const message = await Messages.find({
    $or: [{ senderId: myId }, { reciverId: myId }],
  });

  const partnerIds = [
    ...new Set(
      message.map((msg) =>
        msg.senderId.toString() === myId.toString()
          ? msg.reciverId.toString()
          : msg.senderId.toString(),
      ),
    ),
  ];
  const chatPartners = await Users.find({
    _id: { $in: partnerIds },
  }).select("name profilePic email");
  res.status(200).json(chatPartners);
});

export { getAllContact, sendMessage, getMessageByUserId, getChatPartner };
