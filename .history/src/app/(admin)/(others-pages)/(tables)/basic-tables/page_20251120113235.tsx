import ComponentCard from "@/components/common/ComponentCard";
import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import BasicTableOne from "@/components/tables/BasicTableOne";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Next.js Basic Table | TailAdmin - Next.js Dashboard Template",
  description:
    "This is Next.js Basic Table  page for TailAdmin  Tailwind CSS Admin Dashboard Template",
  // other metadata
};

async function getEmployees() {
  const response = await fetch(`/api/employees`, {
    cache: "no-store", // Ensure data is always fresh
  });
  if (!response.ok) {
    throw new Error('Failed to fetch employees');
  }
  return response.json();
}

export default async function BasicTables() {
  const employees = await getEmployees();

  return (
    <div>
      <PageBreadcrumb pageTitle="Basic Table" />
      <div className="space-y-6">
        <ComponentCard title="Basic Table 1">
          <BasicTableOne data={employees} />
        </ComponentCard>
      </div>
    </div>
  );
}
