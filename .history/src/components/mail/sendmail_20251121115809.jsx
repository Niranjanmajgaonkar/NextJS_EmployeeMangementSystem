"use client";
import React from "react";
import { sendMail } from "/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/mail/mailSending.js";

export default function Sendmail() {
  async function handleSend() {
    await sendMail();
    alert("Email Sent!");
  }

  return <button onClick={handleSend}>Make offer</button>;
}
