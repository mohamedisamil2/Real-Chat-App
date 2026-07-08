import { isSpoofedBot } from "@arcjet/inspect";
import asyncHandler from "express-async-handler";
import aj from "../lib/arcjet.js";

export const arcjetProtection = asyncHandler(async (req, res, next) => {
  try {
    const decision = await aj.protect(req);
    // console.log("Denied:", decision.isDenied());   // just check
    // console.log("Reason:", decision.reason);   // just check
    // console.log(decision);   // just check
    if (decision.isDenied()) {
      if (decision.reason.isRateLimit()) {
        // console.log("Rate Limit axceeded, Please try again later");  // just check
        return res
          .status(429)
          .json({ message: "Rate Limit axceeded, Please try again later" });
      } else if (decision.reason.isBot()) {
        return res.status(403).json({ message: "Bot access denied" });
      } else {
        res.status(403);
        throw new Error("Access denied by security");
      }
    }

    // check for spoofed bots
    if (decision.results.some(isSpoofedBot)) {
      return res.status(403).json({
        error: "spoofed bot detected",
        message: "Malicious bot activity detected",
      });
    }

    next();
  } catch (error) {
    res.status(403);
    throw new Error("Arcjet Protection Error", error);
    next();
  }
});
