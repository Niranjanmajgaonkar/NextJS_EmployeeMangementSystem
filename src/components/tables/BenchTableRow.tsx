"use client";

import React, { useState } from "react";
import Image from "next/image";
import Badge from "../ui/badge/Badge";
import {
  TableCell,
  TableRow,
} from "../ui/table";
import TerminateBtn from '/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/form/form-elements/TerminateBtn.jsx';

// Define the props interface for BenchTableRow
interface EmployeeData {
  employee_id: number;
  employee_name: string;
  role: string;
  status: number;
  salary: string;
  image_url: string;
}

interface BenchTableRowProps {
  order: EmployeeData;
}

const BenchTableRow: React.FC<BenchTableRowProps> = ({ order }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [employeeData, setEmployeeData] = useState<EmployeeData>(order);

  const handleEditClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setEmployeeData({ ...employeeData, [name]: value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically make an API call to update the data
    console.log("Updating data:", employeeData);

    // For demonstration, we'll just close the modal and show a toast
    handleCloseModal();
    // You can add a toast notification here, e.g., toast.success("Employee updated successfully!");
    alert("Employee updated successfully!");
  };

  return (
    <>
      <TableRow
        key={order.employee_id}
        className={order.status !== 1 ? "bg-red-50 dark:bg-red-950/20" : ""}
      >
        <TableCell className="px-5 py-4 sm:px-6 text-start">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 overflow-hidden rounded-full">
              <Image
                width={40}
                height={40}
                src={`/images/user/${order.image_url}`}
                alt={order.employee_name}
              />
            </div>
            <div>
              <span className="block font-medium text-gray-800 text-theme-sm dark:text-white/90">
                {order.employee_name}
              </span>
              <span className="block text-gray-500 text-theme-xs dark:text-gray-400">
                {order.role}
              </span>
            </div>
          </div>
        </TableCell>
        <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
          <Badge
            size="sm"
            color={
              order.status === 1
                ? "success"
                : "error"
            }
          >
            {order.status === 1 ? (
              <span className="text-green-600 font-semibold">Active</span>
            ) : (
              <span className="text-red-600 font-semibold">Not Active</span>
            )}
          </Badge>
        </TableCell>
        <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
          {order.salary}
        </TableCell>
        <TableCell className="px-4 py-3">
          <button
            onClick={handleEditClick}
            className="px-4 py-3 ms-3 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700"
          >
            Edit
          </button>
          <TerminateBtn id={order.employee_id} />
        </TableCell>
      </TableRow>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4">Edit Employee</h2>
            <form onSubmit={handleFormSubmit}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                <input
                  type="text"
                  name="employee_name"
                  value={employeeData.employee_name}
                  onChange={handleInputChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Role</label>
                <input
                  type="text"
                  name="role"
                  value={employeeData.role}
                  onChange={handleInputChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Salary</label>
                <input
                  type="text"
                  name="salary"
                  value={employeeData.salary}
                  onChange={handleInputChange}
                  className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                />
              </div>
              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default BenchTableRow;
