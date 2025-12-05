"use server";

import { Resend } from "resend";

const resend = new Resend('re_SmiuZqa2_H3uRXmVR25Y9Po427ZGbARE1');

export async function sendMail({body , to}) {
    
  await resend.emails.send({
    from: "onboarding@resend.dev",
    to: "niranjanmajgaonkar8181@gmail.com",
    subject: "Re-Joinning Offer",
    html: `<p>${body?body:'Hey Please contact we so we can discuse the ferther offer of the re-Joining of the Campany '}
    <strong>Thank You ... </strong>!</p>`,
  });

  return { success: true };
}

