import { Resend } from "resend";
import { Env } from "../utils/env.js";

console.log("resend.js loaded");
console.log("API KEY:", Env.RESEND_API_KEY);

export const resendClient = new Resend(Env.RESEND_API_KEY);
export const sender = {
  email: Env.EMAIL_FROM,
  name: Env.EMAIL_FROM_NAME,
};
