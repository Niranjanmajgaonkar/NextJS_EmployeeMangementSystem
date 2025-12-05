"use server";

import { Resend } from "resend";

const resend = new Resend('re_SmiuZqa2_H3uRXmVR25Y9Po427ZGbARE1');

export async function sendMail({body , to}) {

    console.log(to);
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: to,
    subject: "Re-Joinning Offer",
    html: `<p>${body}<strong>Thank You ... </strong>!</p>`,
  });

  return { success: true };
}
