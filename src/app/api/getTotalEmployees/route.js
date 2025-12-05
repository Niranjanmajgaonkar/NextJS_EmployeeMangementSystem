import pool from "../../../../config/db";

export async function GET() {
  
    
    const [data] = await pool.execute('SELECT COUNT(employee_id) as count FROM `project_employees` INNER JOIN projects on project_employees.project_id = projects.id INNER JOIN employees ON employees.id = project_employees.employee_id where employees.status = 1')
    const [data2] = await pool.execute('SELECT COUNT(employee_id) as benchEmployee FROM `project_employees` INNER JOIN employees ON employees.id = project_employees.employee_id WHERE project_employees.project_id IS NULL AND employees.status = 1')
    const [data3] = await pool.execute(`SELECT count
(
  employees.status
) as terminateEmployees
FROM employees
LEFT JOIN project_employees 
  ON employees.id = project_employees.employee_id
LEFT JOIN projects
  ON project_employees.project_id = projects.id
  WHERE employees.status = 0 ;`)

    return Response.json({data, data2 , data3});

}
