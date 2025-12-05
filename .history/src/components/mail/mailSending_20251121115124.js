"use client"
import { Resend } from 'resend';

import React from 'react'

export default function MailSending() {

    
    const resend = new Resend('re_SmiuZqa2_H3uRXmVR25Y9Po427ZGbARE1');
    
    function sendMail(){

        resend.emails.send({
            from: 'onboarding@resend.dev',
            to: 'niranjanmajgaonkar8181@gmail.com',
            subject: 'Hello World',
            html: '<p>Congrats on sending your <strong>first email</strong>!</p>'
        });
    }

    return(
        <>
        <button onClick={sendMail}>Make offer</button>
        </>
    )
}