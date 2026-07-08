// import { resendClient, sender } from "../utils/resend.js";
import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmailTemplate } from "./emailTemplate.js";

export const sendWelcomeEmail = async (name, email, clientUrl) => {
  const { data, error } = await resendClient.emails.send({
    from: `${sender.name} <${sender.email}>`,
    to: email,
    subject: "Welcomt to Chat-App",
    html: createWelcomeEmailTemplate(name, clientUrl),
  });

  if (error) {
    console.error("Error Sending Welcome Email:", error);
    throw new Error("Failed to send Welcome Email ");
  }
  console.log(" Welcome Email Sent Successfully", data);
};
