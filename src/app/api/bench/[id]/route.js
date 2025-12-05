import { NextResponse } from "next/server";
import pool from "../../../../../config/db";

export async function POST(req, { params }) {
  try {
    const { id } = params;

    const result = await pool.execute(
      `UPDATE project_employees 
       SET project_id = NULL 
       WHERE employee_id = ?`,
      [id]
    );

    return NextResponse.json({ message: "Employee assigned to bench successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error assigning employee to bench:", error);
    return NextResponse.json({ message: "Error assigning employee to bench" }, { status: 500 });
  }
}