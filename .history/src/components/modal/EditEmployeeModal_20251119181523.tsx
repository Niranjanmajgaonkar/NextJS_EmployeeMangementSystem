"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function EditEmployeeModal({ employee, isOpen, onClose, onUpdate }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (employee) {
      setName(employee.employee_name || "");
      setRole(employee.role || "");
      setSalary(employee.salary || "");
    }
  }, [employee]);

  async function handleUpdate() {
    setIsPending(true);
    // TODO: Implement API call to update employee data
    console.log("Updating employee:", { id: employee.employee_id, name, role, salary });

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    setIsPending(false);
    onUpdate(); // To refresh the table data
    onClose(); // Close the modal
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-900 w-[90%] max-w-sm p-5 rounded-2xl shadow-xl transition-all"
      >
        <div className="flex justify-between items-center border-b pb-2">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
            Edit Employee
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-600 text-xl"
          >
            &times;
          </button>
        </div>

        <div className="py-4 text-gray-600 dark:text-gray-300">
          <div className="mb-4">
            <label className="block mb-1">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Role</label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
          <div className="mb-4">
            <label className="block mb-1">Salary</label>
            <input
              type="text"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 border-t pt-3">
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
          >
            Close
          </button>
          <button
            disabled={isPending}
            onClick={handleUpdate}
            className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center justify-center min-w-[110px]"
          >
            {isPending ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            ) : (
              "Update"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
