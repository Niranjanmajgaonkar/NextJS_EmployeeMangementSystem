import pool from "../../../../config/db";

export async function POST(req) {
  try {
    const { userID, projectID } = await req.json();

    if (!userID || !projectID) {
      return Response.json(
        { success: false, message: "Missing userID or projectID" },
        { status: 400 }
      );
    }

    const query = `
    UPDATE project_employees 
    SET project_id = (?) 
    WHERE employee_id = (?);
    `;

    const [result] = await pool.execute(query, [projectID, userID]);

    return Response.json({
      success: true,
      message: "Project assigned successfully ✅",
      insertedId: result.insertId,
    });
  } catch (error) {
    console.error("DB Error:", error);
    return Response.json(
      { success: false, message: "Server error while assigning project" },
      { status: 500 }
    );
  }
}


