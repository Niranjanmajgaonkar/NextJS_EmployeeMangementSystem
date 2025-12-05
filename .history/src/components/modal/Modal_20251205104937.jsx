"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
export default function Modal({ employeeId, employeeName ,onRefresh}) {
  const [open, setOpen] = useState(false);
  const [data, setData] = useState([]);
  const [projectID, setProjectID] = useState(""); // store selected project
  const [isPending , setIsPending]= useState(false);
  const router = useRouter();
  useEffect(() => {
    async function fetchProjects() {
      const res = await fetch("/api/getProjects");
      const result = await res.json();
      setData(result.data);
    }
    fetchProjects();
  }, []);

async function Assignproject() {
  setIsPending(true);

  const AsignProjectData = {
    userID: employeeId,
    projectID: projectID,
  };

  try {
    const res = await fetch("/api/assignProject", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(AsignProjectData),
    });

    const result = await res.json();

    if (result.success) {
      showToast.success("Project Assigned", {
        duration: 4000,
        progress: true,
        position: "top-right",
        transition: "bounceIn",
        icon: "",
        sound: true,
      });
      
      setOpen(false);
      router.refresh();
    } else {
      alert("❌ Failed: " + result.message);
    }
  } catch (err) {
    alert("Server Error");
  } finally {
    setIsPending(false); // <-- always off
  }
}


  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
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
              <button
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-red-600 text-xl"
              >
                &times;
              </button>
            </div>

            <div className="py-4 text-gray-600 dark:text-gray-300">
              Employee ID: <span className="font-semibold">{employeeId}</span><br />
              Employee Name: <span className="font-semibold">{employeeName}</span><br />

              Project:
              <select
                className="ml-2 px-3 py-2 border border-gray-300 rounded-lg
                bg-white dark:bg-gray-900 dark:border-gray-700 
                text-gray-700 dark:text-white"
                onChange={(e) => setProjectID(e.target.value)}  // ✅ store project ID
                value={projectID}
              >
                <option value="">Select Project</option>
                {data.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.name}
                  </option>
                ))}
              </select>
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
                    onClick={Assignproject}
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
