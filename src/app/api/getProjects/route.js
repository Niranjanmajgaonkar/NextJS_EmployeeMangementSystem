import pool from "../../../../config/db";

export async function GET() {
  const [rows] = await pool.execute("SELECT * FROM projects");

  return Response.json({ data: rows });  // ✅ Correct
}
