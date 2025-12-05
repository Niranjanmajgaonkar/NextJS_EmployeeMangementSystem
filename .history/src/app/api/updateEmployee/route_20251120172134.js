import { NextResponse } from "next/server";
import pool from "../../../../config/db.js"; // ✅ your existing MySQL pool

export async function POST(req) {
  try {
    const body = await req.json();
    const { id, name, role, salary, projectID } = body;

    if (!id) {
      return NextResponse.json({ success: false, message: "Employee ID missing" });
    }

    // -------------------------------
    // 1️⃣ UPDATE EMPLOYEE TABLE
    // -------------------------------
    await pool.query(
      "UPDATE employees SET name = ?, role = ?, salary = ? WHERE id = ?",
      [name, role, salary, id]
    );

    // -------------------------------
    // 2️⃣ UPDATE / INSERT PROJECT ASSIGNMENT
    // -------------------------------
    if (projectID) {
      const [rows] = await pool.query(
        "SELECT * FROM project_employees WHERE employee_id = ?",
        [id]
      );

      if (rows.length > 0) {
        // Update existing assignment
        await pool.query(
          "UPDATE project_employees SET project_id = ? WHERE employee_id = ?",
          [projectID, id]
        );
      } else {
        // Insert new assignment
        await pool.query(
          "INSERT INTO project_employees (project_id, employee_id) VALUES (?, ?)",
          [projectID, id]
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: "Employee updated successfully!",
    });
  } catch (error) {
    console.error("UPDATE EMPLOYEE ERROR:", error);
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}
