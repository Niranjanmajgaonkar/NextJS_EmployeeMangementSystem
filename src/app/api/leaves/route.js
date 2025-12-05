import { NextResponse } from "next/server";
import pool from "../../../../config/db";

export async function POST(request) {
  try {
    const { employeeId } = await request.json();

    // Fetch all records of that employee
    const query = `SELECT * FROM leaves WHERE employee_id = ?`;
    const [data] = await pool.execute(query, [employeeId]);

    // Group by leave_type and count
    const groupQuery = `
      SELECT leave_type, COUNT(*) AS count
      FROM leaves
      WHERE employee_id = ?
      GROUP BY leave_type
    `;
    const [groupData] = await pool.execute(groupQuery, [employeeId]);

    return NextResponse.json({
      success: true,
      records: data,         // all rows
      groupedCounts: groupData, // grouped count by leave type
    });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}
