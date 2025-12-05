import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

import Badge from "../ui/badge/Badge";
import Image from "next/image";
import pool from "../../../config/db";
import Link from "next/link";
import Sendmail from '/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/mail/sendmail.jsx';
import MakeOfferModal from "../modal/ModalForMakeOffer";
interface Order {
  id: number;
  user: {
    image: string;
    name: string;
    role: string;
  };
  projectName: string;
  team: {
    images: string[];
  };
  status: string;
  budget: string;
}

// Define the table data using the interface
const tableData: Order[] = [
  {
    id: 1,
    user: {
      image: "/images/user/user-17.jpg",
      name: "Lindsey Curtis",
      role: "Web Designer",
    },
    projectName: "Agency Website",
    team: {
      images: [
        "/images/user/user-22.jpg",
        "/images/user/user-23.jpg",
        "/images/user/user-24.jpg",
      ],
    },
    budget: "3.9K",
    status: "Active",
  },
  {
    id: 2,
    user: {
      image: "/images/user/user-18.jpg",
      name: "Kaiya George",
      role: "Project Manager",
    },
    projectName: "Technology",
    team: {
      images: ["/images/user/user-25.jpg", "/images/user/user-26.jpg"],
    },
    budget: "24.9K",
    status: "Pending",
  },
  {
    id: 3,
    user: {
      image: "/images/user/user-17.jpg",
      name: "Zain Geidt",
      role: "Content Writing",
    },
    projectName: "Blog Writing",
    team: {
      images: ["/images/user/user-27.jpg"],
    },
    budget: "12.7K",
    status: "Active",
  },
  {
    id: 4,
    user: {
      image: "/images/user/user-20.jpg",
      name: "Abram Schleifer",
      role: "Digital Marketer",
    },
    projectName: "Social Media",
    team: {
      images: [
        "/images/user/user-28.jpg",
        "/images/user/user-29.jpg",
        "/images/user/user-30.jpg",
      ],
    },
    budget: "2.8K",
    status: "Cancel",
  },
  {
    id: 5,
    user: {
      image: "/images/user/user-21.jpg",
      name: "Carla George",
      role: "Front-end Developer",
    },
    projectName: "Website",
    team: {
      images: [
        "/images/user/user-31.jpg",
        "/images/user/user-32.jpg",
        "/images/user/user-33.jpg",
      ],
    },
    budget: "4.5K",
    status: "Active",
  },
];

export default async function BasicTableOne() {

   const [data] = await pool.execute(`SELECT 
  employees.email as email,    
  employees.salary,
  employees.status,
  employees.image_url,
  project_employees.project_id,
  projects.name AS project_name,
  employees.id AS employee_id,
  employees.name AS employee_name,
  employees.role
FROM employees
LEFT JOIN project_employees 
  ON employees.id = project_employees.employee_id
LEFT JOIN projects
  ON project_employees.project_id = projects.id;
`);
 console.log(data);


  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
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
           {data
  .filter((order) => !order.status) // status true असलेलेच
  .map((order) => (
    <TableRow
      key={order.employee_id}
      className={
        order.status == 0
          ? "bg-red-50 dark:bg-red-950/20 relative"
          : undefined
      }
    >
      {/* Employee Info */}
      <TableCell className="px-5 py-4 sm:px-6 text-start">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 overflow-hidden rounded-full">
            <Image
              width={40}
              height={40}
              src={`/images/user/${order.image_url}`}
              alt="Employee"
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

      {/* Project Name */}
      <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
        {order.project_name}
      </TableCell>

      {/* Team Members Avatars */}
      <TableCell className="px-4 py-3 text-gray-500 text-start text-theme-sm dark:text-gray-400">
        <div className="flex -space-x-2">
          {data
            .filter(
              (member) =>
                member.project_id === order.project_id &&
                member.employee_id !== order.employee_id 

            )
            .map((member) => (
              <div
                key={member.employee_id}
                className="w-6 h-6 overflow-hidden border-2 border-white rounded-full dark:border-gray-900"
              >
                <Image
                  width={24}
                  height={24}
                  src={`/images/user/${member.image_url}`}
                  alt="Team member"
                />
              </div>
            ))}
        </div>
      </TableCell>

      {/* Status */}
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

      {/* Salary */}
      <TableCell className="px-4 py-3 text-gray-500 text-theme-sm dark:text-gray-400">
        {order.salary ? order.salary : "Not Available"}
      </TableCell>

      {/* Actions */}
      {order.status === 1 ? (
        <TableCell className="text-center text-gray-500 text-theme-sm dark:text-gray-400">
          <Link
            href="/edit"
            className="px-4 py-3 ms-3 bg-blue-600 text-white rounded-md text-sm hover:bg-red-700"
          >
            Edit
          </Link>

          <Link
            href={`/terminate/${order.employee_id}`}
            className="px-4 py-3 ms-3 bg-red-600 text-white rounded-md text-sm hover:bg-red-700"
          >
            Terminate
          </Link>

          <Link
            href={`/bench/${order.employee_id}`}
            className="px-4 py-3 ms-3 bg-yellow-600 text-white rounded-md text-sm hover:bg-red-700"
          >
            Assign To Bench
          </Link>
        </TableCell>
      ) : (
        <TableCell className="text-center text-gray-500 text-theme-sm dark:text-gray-400">
          <MakeOfferModal to={order.email}/>
{order.email}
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