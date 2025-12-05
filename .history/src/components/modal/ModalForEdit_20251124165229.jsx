  "use client";
  import { useEffect, useState } from "react";
  import { useRouter } from "next/navigation";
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

    // Editable fields
    const [editName, setEditName] = useState(employeeName);
    const [editSalary, setEditSalary] = useState(salary);
    const [editRole, setEditRole] = useState(emmployeeRole);
    const [projectID, setProjectID] = useState("");

    const [projects, setProjects] = useState([]);
    const [isPending, setIsPending] = useState(false);



    function validate() {
  if (!editName || editName.trim().length < 3) {
    toast.error("Name must be at least 3 characters");
    return false;
  }

  if (!editRole || editRole.trim().length < 2) {
    toast.error("Role must be at least 2 characters");
    return false;
  }

  if (!editSalary || isNaN(editSalary) || editSalary <= 0) {
    toast.error("Salary must be a valid positive number");
    return false;
  }

  if (!projectID || projectID === "") {
    toast.error("Please select a project");
    return false;
  }

  return true;
}

    // Load projects & pre-select current project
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
        } catch (err) {
          toast.error("Failed to load projects");
        }
      }
      fetchProjects();
    }, [ProjectName]);

    // Update Employee
    async function updateEmployee() {

      async function updateEmployee() {

  if (!validate()) return;   // ⛔ stop if validation fails

  setIsPending(true);

  
      setIsPending(true);

      const payload = {
        id: employeeId,
        name: editName,
        salary: editSalary,
        role: editRole,
        projectID: projectID,
      };

      try {
        const res = await fetch("/api/updateEmployee", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const result = await res.json();

        if (result.success) {
              showToast.success("Employee Updated", {
          duration: 4000,
          progress: true,
          position: "top-right",
          transition: "bounceIn",
          icon: "",
          sound: true,
        }
      
      );
          setOpen(false);


            onUpdated()

        } else {
          toast.error(result.message || "Update failed");
        }
      } catch (err) {
        toast.error("Server Error");
      } finally {
        setIsPending(false);
      }
    }

    return (
      <>
        {/* Button to Open Modal */}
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
                  Edit Employee Details
                </h2>
                <button
                  onClick={() => setOpen(false)}
                  className="text-gray-500 hover:text-red-600 text-xl"
                >
                  &times;
                </button>
              </div>

              {/* Body */}
              <div className="py-4 space-y-4 text-gray-700 dark:text-gray-300">
                
                {/* Employee Name */}
                <div>
                  <label className="font-semibold">Employee Name:</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>

                {/* Role */}
                <div>
                  <label className="font-semibold">Role:</label>
                  <input
                    type="text"
                    value={editRole}
                    onChange={(e) => setEditRole(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>

                {/* Salary */}
                <div>
                  <label className="font-semibold">Salary:</label>
                  <input
                    type="number"
                    value={editSalary}
                    onChange={(e) => setEditSalary(e.target.value)}
                    className="mt-1 w-full px-3 py-2 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
                  />
                </div>

                {/* Project */}
                <div>
                  <label className="font-semibold">Assign Project:</label>
                  <select
                    className="mt-1 w-full px-3 py-2 rounded-lg border bg-white dark:bg-gray-800 dark:border-gray-700"
                    value={projectID}
                    onChange={(e) => setProjectID(e.target.value)}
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
