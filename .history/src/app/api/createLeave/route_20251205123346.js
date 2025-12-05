
import { NextResponse } from "next/server";
import pool from "../../../../config/db";

export async function POST(request) {
  try {
    const {
      employee_id,
      leave_type,
      start_date,
      end_date,
      total_days,
      reason,
    } = await request.json();

    if (!employee_id || !leave_type || !start_date || !end_date || !total_days) {
      return NextResponse.json(
        { success: false, message: "All fields are required" },
        { status: 400 }
      );
    }

    // Leave limits
    const leaveLimits = {
      sick: 12,
      casual: 6,
      emergency: 3,
      birthday: 1,
    };

    // Get already used leave count
    const [rows] = await pool.execute(
      `SELECT COUNT(*) AS used FROM leaves 
       WHERE employee_id = ? AND leave_type = ?`,
      [employee_id, leave_type]
    );

    const usedLeaves = rows[0].used;
    const available = leaveLimits[leave_type] - usedLeaves;

    // ❌ Prevent exceeding leave limit
    if (total_days > available) {
      return NextResponse.json(
        {
          success: false,
          message: `You only have ${available} ${leave_type} leaves available.`,
        },
        { status: 400 }
      );
    }

    const sql = `
      INSERT INTO leaves 
      (employee_id, leave_type, start_date, end_date, leave_date, total_days, reason)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    let currentDate = new Date(start_date);
    const lastDate = new Date(end_date);

    let insertIds = [];

    while (currentDate <= lastDate) {
      const formattedDate = currentDate.toISOString().split("T")[0];

      const [result] = await pool.execute(sql, [
        employee_id,
        leave_type,
        start_date,
        end_date,
        formattedDate,
        total_days,
        reason || null,
      ]);

      insertIds.push(result.insertId);

      currentDate.setDate(currentDate.getDate() + 1);
    }

    return NextResponse.json({
      success: true,
      message: "Leave entries stored for each day",
      inserted_rows: insertIds.length,
      ids: insertIds,
    });

  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { success: false, message: "Server Error" },
      { status: 500 }
    );
  }
}
