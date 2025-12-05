"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AssignBenchBtn({ id }) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleAssign = async () => {
    let toastId;

    try {
      setIsPending(true);

      // Loading toast (store ID)
      toastId = toast.loading("Assigning to bench...");

      const res = await fetch(`/api/bench/${id}`, {
        method: "POST",
      });

      if (!res.ok) throw new Error("Failed");

      // Remove loading toast
      toast.dismiss(toastId);

           showToast.success("Moved To beanch ", {
        duration: 4000,
        progress: true,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      // 🟢 Perfect refresh after update
      
     setTimeout(() => {
  router.push("/benchEmployee");
}, 1000 ); // 2000ms = 2 seconds

    } catch (err) {
      toast.dismiss(toastId);
      toast.error("Something went wrong!");
    } finally {
      setIsPending(false);
    }
  };

  return (
    <button
      onClick={handleAssign}
      disabled={isPending}
      className={`px-4 py-3 ms-3 rounded-md text-sm text-white 
        ${isPending ? "bg-gray-400 cursor-not-allowed" : "bg-yellow-600 hover:bg-yellow-700"}`}
    >
      {isPending ? "Assigning..." : "Assign To Bench"}
    </button>
  );
}
