"use client";
import React, { useState, useEffect } from "react";
import AssignBenchBtn from '../../components/form/form-elements/AssignBenchBtn';
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

import Badge from "../ui/badge/Badge";
import Image from "next/image";
import Link from "next/link";
import TerminateBtn from "../form/form-elements/TerminateBtn";
import ModalForEdit from '/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/modal/ModalForEdit.jsx';
import { useRouter } from "next/router";
import LeaveModal from "../modal/leaveModal";




export default function BasicTableOne() {
  const [data, setData] = useState([]);


const loadEmployees = async () => {
  try {
    const response = await fetch("/api/employees");
    const result = await response.json();
    setData(result);
  } catch (error) {
    console.error("Reload error:", error);
  }
};




  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/employees');
        const result = await response.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <h1>Hey This is the Practice-branch </h1>
          <Table>
            {/* Table Header */}
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  User
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Project Name
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Team
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Status
                </TableCell>
                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Salary
                </TableCell>

                <TableCell
                  isHeader
                  className="px-5 py-3 font-medium text-gray-500 text-theme-xs dark:text-gray-400 text-center"
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHeader>

            {/* Table Body */}
            <TableBody className="divide-y divide-gray-100 dark:divide-white/[0.05]">
              {data.map((order) => (
                <TableRow
                  key={order.employee_id}
                  className={order.status != 1 ? "bg-red-50 dark:bg-red-950/20 relative" : undefined}
                >
                  <TableCell className="px-5  py-4 sm:px-6 text-start">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 overflow-hidden rounded-full">
                        <Image
                          width={40}
                          height={40}
                          src={`/images/user/${order.image_url}`}
                          alt="hello"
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
                    {order.project_name}
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <div className="flex -space-x-2">
                      {data.map((index) => (
                        index.project_id == order.project_id &&
                        order.employee_id != index.employee_id &&
                        index.status == 1 &&
                        (
                          <div
                            key={index.employee_id}
                            className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900"
                          >
                            <Image
                              width={24}
                              height={24}
                              src={`/images/user/${index.image_url}`}
                              alt={`Team member ${index + 1}`}
                              className="w-full"
                            />
                          </div>
                        )
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
                    <Badge
                      size="sm"
                      color={
                        order.status === 1
                          ? "success"
                          : order.status === 0
                            ? "warning"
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
                    {order.salary ? order.salary : 'Not Available'}
                  </TableCell>
                  {order.status === 1 ? (
                    <TableCell className="text-center text-gray-500 text-theme-sm dark:text-gray-400">
<ModalForEdit   onUpdated={loadEmployees}    employeeId={order.employee_id} emmployeeRole={order.role} employeeName={order.employee_name} ProjectName={order.project_name} salary={order.salary} />

                      <AssignBenchBtn  id={order.employee_id}/>
                        <LeaveModal employeeId={order.employee_id} employeeName={order.employee_name} color={"red"}/>
                      
                    </TableCell>
                  ) : (
                    <TableCell className="text-center text-gray-500 text-theme-sm dark:text-gray-400">
                      <Link
                        href={`/makeOffer/` + order.employee_id}
                        className="px-4 py-3 ms-3 bg-green-600 text-white rounded-md text-sm hover:bg-red-700"
                      >
                        Make an Offer
                      </Link>
                    </TableCell>
                  )}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}