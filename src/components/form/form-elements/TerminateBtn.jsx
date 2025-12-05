"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useState } from "react";

export default function TerminateBtn({ id }) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleClick = async () => {
    try {
      setIsPending(true);                    // ⛔ Disable button
      toast.loading("Terminating employee...");

      const res = await fetch(`/terminate/${id}`, {
        method: "POST",
      });

      if (!res.ok) throw new Error("Failed");

      toast.dismiss();

      showToast.success("Terminated...", {
        duration: 4000,
        progress: true,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });

      router.refresh();
    } catch (err) {
      toast.dismiss();
      toast.error("Something went wrong!");
    } finally {
      setIsPending(false);                // ✅ Re-enable button
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isPending}                 // 🔒 Disable when pending
      className={`px-4 py-3 ms-3 rounded-md text-sm text-white 
        ${isPending ? "bg-gray-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"}`}
    >
      {isPending ? "Terminating..." : "Terminate"}  
    </button>
  );
}
