"use client";

import { useState } from "react";   // <-- REQUIRED
import { sendMail } from "/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/mail/mailSending.js";

export default function MakeOfferModal({to}) {
  const [open, setOpen] = useState(false);
  const [isPending, setIsPending] = useState(false);
  const [body , setBody ]= useState();


    async function handleSend() {
    await sendMail({body , to});
        console.log(to);
    alert("Email Sent!");
  }

  
  async function Assignproject() {
    setIsPending(true);

    try {
      // Your API logic here
      // const res = await fetch(...)

      // Example success
      // showToast.success("Project Assigned");

      setOpen(false);
    } catch (err) {
      alert("Server Error");
    } finally {
      setIsPending(false); 
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-3 ms-3 bg-yellow-600 text-white rounded-md text-sm hover:bg-red-700"
      >
        Assign Project
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 w-[90%] max-w-sm p-5 rounded-2xl shadow-xl transition-all"
          >
            <div className="flex justify-between items-center border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                Assign Project
              </h2>

<label for="message" class="block mb-2.5 text-sm font-medium text-heading">Your message</label>
<textarea id="message" rows="4" class="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body" placeholder="Write your thoughts here..."></textarea>

              <button
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-red-600 text-xl"
              >
                &times;
              </button>
            </div>

            <div className="flex justify-end gap-2 border-t pt-3">
              <button
                onClick={() => setOpen(false)}
                className="px-3 py-1 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
              >
                Close
              </button>

              <button
                disabled={isPending}
                onClick={handleSend}
                className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center min-w-[110px]"
              >
                {isPending ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  "Assign Now"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
