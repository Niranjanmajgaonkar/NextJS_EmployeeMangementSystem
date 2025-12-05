"use server";

import { Resend } from "resend";

const resend = new Resend('re_SmiuZqa2_H3uRXmVR25Y9Po427ZGbARE1');

export async function sendMail({body}) {
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "niranjanmajgaonkar8181@gmail.com",
    subject: "Hello World",
    html: "<p>Congrats on sending your <strong>first email</strong>!</p>",
  });

  return { success: true };
}
