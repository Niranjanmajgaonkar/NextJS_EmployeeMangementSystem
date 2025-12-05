import { NextResponse } from "next/server";
import pool from "../../../../config/db";

export async function POST(req) {
  try {
    const { employee_id } = await req.json();

    if (!employee_id) {
      return NextResponse.json(
        { error: "Employee ID is required" },
        { status: 400 }
      );
    }
    // Fetch Monthly Leave Count
    const [data] = await pool.execute(
      `SELECT MONTH(start_date) AS leaveMonth,
              COUNT(*) AS leavesMonthCount
       FROM leaves
       WHERE employee_id = ?
       GROUP BY MONTH(start_date)`,
      [employee_id]
    );

    // Prepare array for 12 months
    let MonthsCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    data.forEach((e) => {
      MonthsCount[e.leaveMonth - 1] = e.leavesMonthCount;
    });

    return NextResponse.json({ MonthsCount: MonthsCount });
  } catch (error) {
    console.error("Error fetching monthly leaves:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
