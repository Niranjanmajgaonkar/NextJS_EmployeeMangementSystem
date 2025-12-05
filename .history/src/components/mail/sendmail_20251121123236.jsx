"use client";
import React, { useState } from "react";
import { sendMail } from "/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/mail/mailSending.js";

export default function Sendmail({to}) {

    const [body , setBody ]= useState('fdsf');
    const [tomail , setToMail]=useState(to);
  async function handleSend() {
    await sendMail(body ,     const [tomail , setToMail]=useState(to);
);
    alert("Email Sent!");
  }

  return <button className="px-4 py-3 ms-3 bg-yellow-600 text-white rounded-md text-sm hover:bg-red-700" onClick={handleSend}>Make offer</button>;
}

