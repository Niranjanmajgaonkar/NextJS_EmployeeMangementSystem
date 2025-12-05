"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";

export default function AssignBenchBtn({ id }) {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleAssign = async () => {
    try {
      setIsPending(true);

      toast.loading("Assigning to bench...");

      const res = await fetch(`/api/bench/${id}`, {
        method: "POST",
      });

      if (!res.ok) throw new Error("Failed");

      toast.dismiss();
      toast.success("Employee moved to bench!");

      // 🔥 Refresh the table after success
      router.push("/benchEmployee"); 

    } catch (err) {
      toast.dismiss();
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
