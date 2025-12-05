"use client";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ModalForEdit({
  employeeId,
  employeeName,
  ProjectName,
  salary,
  emmployeeRole,
  onUpdated,
}) {
  const [open, setOpen] = useState(false);

  const [editName, setEditName] = useState(employeeName);
  const [editSalary, setEditSalary] = useState(salary);
  const [editRole, setEditRole] = useState(emmployeeRole);
  const [projectID, setProjectID] = useState("");

  const [projects, setProjects] = useState([]);
  const [isPending, setIsPending] = useState(false);

  const [errors, setErrors] = useState({
    name: "",
    role: "",
    salary: "",
    project: "",
  });

  useEffect(() => {
    async function fetchProjects() {
      try {
        const res = await fetch("/api/getProjects");
        const result = await res.json();
        setProjects(result.data);

        const currentProject = result.data.find(
          (p) => p.name.toLowerCase() === ProjectName?.toLowerCase()
        );

        if (currentProject) {
          setProjectID(currentProject.id.toString());
        }
      } catch {
        toast.error("Failed to load projects");
      }
    }
    fetchProjects();
  }, [ProjectName]);

  function validate() {
    let newErrors = { name: "", role: "", salary: "", project: "" };
    let isValid = true;

    if (!editName || editName.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
      isValid = false;
    }

    if (!editRole || editRole.trim().length < 2) {
      newErrors.role = "Role must be at least 2 characters";
      isValid = false;
    }

    if (!editSalary || isNaN(editSalary) || Number(editSalary) <= 0) {
      newErrors.salary = "Enter a valid positive salary";
      isValid = false;
    }

    if (!projectID) {
      newErrors.project = "Please select a project";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }

  async function updateEmployee() {
    if (!validate()) return;

    setIsPending(true);

    const payload = {
      id: employeeId,
      name: editName,
      salary: editSalary,
      role: editRole,
      projectID,
    };

    try {
      const res = await fetch("/api/updateEmployee", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();

      if (result.success) {
      toast.success("Employee Updated", {
    duration: 4000,
    progress: true,
    position: "top-right",
    transition: "bounceIn",
    icon: "",
    sound: true,
  });
        setOpen(false);
        onUpdated();
      } else {
        toast.error(result.message || "Failed updating employee");
      }
    } catch {
      toast.error("Server Error");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-5 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
      >
        Edit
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
              <h2 className="text-lg font-semibold">Edit Employee Details</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-500 hover:text-red-600 text-xl"
              >
                ×
              </button>
            </div>

            <div className="py-4 space-y-4">
              {/* Name */}
              <div>
                <label className="font-semibold">Employee Name:</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border"
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              {/* Role */}
              <div>
                <label className="font-semibold">Role:</label>
                <input
                  type="text"
                  value={editRole}
                  onChange={(e) => setEditRole(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border"
                />
                {errors.role && (
                  <p className="text-red-500 text-sm mt-1">{errors.role}</p>
                )}
              </div>

              {/* Salary */}
              <div>
                <label className="font-semibold">Salary:</label>
                <input
                  type="number"
                  value={editSalary}
                  onChange={(e) => setEditSalary(e.target.value)}
                  className="mt-1 w-full px-3 py-2 rounded-lg border"
                />
                {errors.salary && (
                  <p className="text-red-500 text-sm mt-1">{errors.salary}</p>
                )}
              </div>

              {/* Project */}
              <div>
                <label className="font-semibold">Assign Project:</label>
                <select
                  className="mt-1 w-full px-3 py-2 rounded-lg border"
                  value={projectID}
                  onChange={(e) => setProjectID(e.target.value)}
                >
                  <option value="">Select Project</option>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                {errors.project && (
                  <p className="text-red-500 text-sm mt-1">{errors.project}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t pt-3">
              <button
                onClick={() => setOpen(false)}
                className="px-3 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
              >
                Close
              </button>

              <button
                disabled={isPending}
                onClick={updateEmployee}
                className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 min-w-[110px]"
              >
                {isPending ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                ) : (
                  "Save"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
