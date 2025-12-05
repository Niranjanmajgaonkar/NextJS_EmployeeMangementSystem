"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function ModalForEdit({ employeeId, employeeName, ProjectName, salary }) {
  const [open, setOpen] = useState(false);
  const [projects, setProjects] = useState([]);
  const [projectID, setProjectID] = useState(""); 
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  // 🔥 Load projects & pre-select current project
  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/getProjects");
        const result = await res.json();
        setProjects(result.data);

        // 👉 auto-set current selected project
        const currentProject = result.data.find(
          (p) => p.name.toLowerCase() === ProjectName?.toLowerCase()
        );

        if (currentProject) {
          setProjectID(currentProject.id.toString());
        }
      } catch (error) {
        toast.error("Failed to load projects");
      }
    }

    fetchProjects();
  }, [ProjectName]);

  // 🔥 Assign project function
  async function Assignproject() {
    if (!projectID) {
      toast.error("Please select a project");
      return;
    }

    setIsPending(true);

    const data = {
      userID: employeeId,
      projectID: projectID,
    };

    try {
      const res = await fetch("/api/assignProject", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (result.success) {
        toast.success("Project Assigned Successfully!");

        setOpen(false);

        // smooth refresh
        setTimeout(() => {
          router.refresh();
        }, 800);
      } else {
        toast.error(result.message || "Failed to assign project");
      }
    } catch (err) {
      toast.error("Server Error");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <>
      {/* Edit Button */}
      <button
        onClick={() => setOpen(true)}
        className="px-5 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
      >
        Edit
      </button>

      {/* Modal */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 w-[90%] max-w-sm p-5 rounded-2xl shadow-xl transition-all"
          >
            {/* Header */}
            <div className="flex justify-between items-center border-b pb-2">
              <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                Edit Employee
              </h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-red-600 text-xl"
              >
                &times;
              </button>
            </div>

            {/* Body */}
            <div className="py-4 text-gray-600 dark:text-gray-300 space-y-2">

              <p>ID: <span className="font-semibold">{employeeId}</span></p>
              <p>Name: <span className="font-semibold">{employeeName}</span></p>
              <p>Current Project: <span className="font-semibold">{ProjectName || "—"}</span></p>
              <p>Salary: <span className="font-semibold">₹ {salary}</span></p>

              <div className="mt-3">
                <label className="font-semibold">Assign New Project:</label>
                <select
                  className="ml-2 px-3 py-2 mt-1 border border-gray-300 rounded-lg
                  bg-white dark:bg-gray-900 dark:border-gray-700 
                  text-gray-700 dark:text-white w-full"
                  onChange={(e) => setProjectID(e.target.value)}
                  value={projectID}
                >
                  <option value="">Select Project</option>
                  {projects.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Footer */}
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
