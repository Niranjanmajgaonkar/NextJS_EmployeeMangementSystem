import pool from "../../../../config/db.js";

export async function POST(req) {
  try {
    const data = await req.json();
    console.log("Received Data:", data);

    // ---------------------------
    // ✅ SERVER-SIDE VALIDATION
    // ---------------------------
    const errors = {};

    if (!data.name || !data.name.trim()) {
      errors.name = "Employee name is required";
    }

    if (!data.email || !data.email.trim()) {
      errors.email = "Employee email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errors.email = "Enter a valid email";
    }

    if (!data.role || !data.role.trim()) {
      errors.role = "Employee role is required";
    }

    if (!data.salary || isNaN(data.salary)) {
      errors.salary = "Salary must be a valid number";
    }

    if (!data.imageUrl || !data.imageUrl.trim()) {
      errors.imageUrl = "Image upload failed — imageUrl missing";
    }

    // ❌ If any validation errors -> return error
    if (Object.keys(errors).length > 0) {
      return Response.json(
        { message: "Validation Failed", errors },
        { status: 400 }
      );
    }

    // ---------------------------
    // VALIDATION PASSED → INSERT  
    // ---------------------------
    const status = data.employeeActive ? 1 : 0;

    const query = `
      INSERT INTO employees (name, role, image_url, status, salary, email)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
      data.name,
      data.role,
      data.imageUrl,
      status,
      data.salary,
      data.email
    ];

    const [response] = await pool.execute(query, values);
    const lastInsertedId = response.insertId;

    const query2 = `
      INSERT INTO project_employees (employee_id)
      VALUES (?)
    `;

    await pool.execute(query2, [lastInsertedId]);

    return Response.json({
      message: "Data inserted successfully",
      lastInsertedId: lastInsertedId
    });

  } catch (err) {
    console.error("Server Error:", err);
    return Response.json(
      { message: "Internal Server Error", error: err.message },
      { status: 500 }
    );
  }
}
