"use client";
import React from "react";
import { sendMail } from "../actions/sendMail";

export default function MailSending() {
  async function handleSend() {
    await sendMail();
    alert("Email Sent!");
  }

  return <button onClick={handleSend}>Make offer</button>;
}
