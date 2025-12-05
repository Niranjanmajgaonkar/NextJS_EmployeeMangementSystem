import pool from "../../../../config/db.js";

export async function POST(req) {
  const data = await req.json();
  console.log("Received Data:", data);

  const status = data.employeeActive ? 1 : 0;

  const query = `
    INSERT INTO employees (name, role, image_url, status, salary , email)
    VALUES (?, ?, ?, ?, ? ,?)
  `;

  const values = [data.name, data.role, data.imageUrl, status, data.salary , data.email];

  const [response] = await pool.execute(query, values);

  // Get last inserted ID
  const lastInsertedId = await response.insertId;

  const query2 = `
    INSERT INTO project_employees (employee_id)
    VALUES (?)
  `;

  const [response2] = await pool.execute(query2, [lastInsertedId]);

  
  return Response.json({
    message: "Data inserted successfully ",
    lastInsertedId:lastInsertedId
  });
  
}
  