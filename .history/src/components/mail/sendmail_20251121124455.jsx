"use client";

import React, { useState } from "react";
import { sendMail } from "@/actions/sendMail"; // ← proper import path

export default function Sendmail({ to }) {

  const [body, setBody] = useState("Your joining offer details");

  async function handleSend() {
    await sendMail({ body, to }); // ← correct structured object
    alert("Email Sent!");
  }

  return (
    <button
      className="px-4 py-3 ms-3 bg-yellow-600 text-white rounded-md text-sm hover:bg-red-700"
      onClick={handleSend}
    >
      Make offer
    </button>
  );
}
