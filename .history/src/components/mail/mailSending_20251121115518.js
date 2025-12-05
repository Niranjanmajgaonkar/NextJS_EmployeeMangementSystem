"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendMail() {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "niranjanmajgaonkar8181@gmail.com",
    subject: "Hello World",
    html: "<p>Congrats on sending your <strong>first email</strong>!</p>",
  });

  return { success: true };
}
