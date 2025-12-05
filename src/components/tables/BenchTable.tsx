import React from "react";
import TerminateBtn from '/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/form/form-elements/TerminateBtn.jsx'
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";
import Modal from "../modal/Modal";

import Badge from "../ui/badge/Badge";
import Image from "next/image";
import pool from "../../../config/db";
import Link from "next/link";
import MakeOfferModal from '/var/www/html/Niranjan/Next.js/admin-dashboard-templet/src/components/modal/ModalForMakeOffer.jsx';
import LeaveModal from "../modal/leaveModal";
  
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

export default async function BenchTable() {

   const [data] = await pool.execute('SELECT salary,  status,  image_url, employee_id , employees.name as employee_name  , role , project_employees.project_id  FROM `project_employees` INNER JOIN employees ON employees.id = project_employees.employee_id WHERE project_employees.project_id IS NULL AND employees.status = 1');
 console.log(data);


  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
      <div className="max-w-full overflow-x-auto">
        <div className="min-w-[1102px]">
          <Table>
            {/* Table Header */}
            <TableHeader className="border-b border-gray-100 dark:border-white/[0.05]">
              <TableRow >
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
                  className="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400"
                >
                  Actions
                </TableCell>
              </TableRow>
            </TableHeader>

            {/* Table Body */}


      <TableBody className="divide-y disable divide-gray-100 dark:divide-white/[0.05]">
              {data.map((order) => (
                <TableRow key={order.employee_id}
  className={
    order.status != 1 ? "bg-red-50 dark:bg-red-950/20" : undefined      // ✅ light red
  }>
                  <TableCell className="px-5 py-4 sm:px-6 text-start">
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
                    {order.salary}
                  </TableCell>
<TableCell className="px-4 py-3">

<Modal employeeId={order.employee_id} employeeName={order.employee_name}/>

  <TerminateBtn id={order.employee_id} />
  <LeaveModal employeeId={order.employee_id} employeeName={order.employee_name} color={"yellow"}/>
</TableCell>
                 </TableRow>
              ))}
            </TableBody>
          </Table>
  
        </div>
      </div>
    </div>
  
  );
}
