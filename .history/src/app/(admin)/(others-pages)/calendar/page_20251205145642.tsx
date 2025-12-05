import Calendar from "@/components/calendar/Calendar";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import pool from "@/lib/db";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Next.js Calender | TailAdmin - Next.js Dashboard Template",
  description:
    "This is Next.js Calender page for TailAdmin  Tailwind CSS Admin Dashboard Template",
  // other metadata
};
export default async function page() {

const [data] = await pool.execute('SELECT employees.id as employee_id , leaves.status , employees.name as employee_name , leaves.leave_date as leave_date FROM leaves INNER JOIN employees on employees.id = leaves.employee_id');

console.log(data);
  return (
    <div>
      <PageBreadcrumb pageTitle="Calendar" />
      <Calendar data ={data}/>
    </div>
  );
}
