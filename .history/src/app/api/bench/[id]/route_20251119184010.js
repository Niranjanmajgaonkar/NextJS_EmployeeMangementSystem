import pool from "../../../../../config/db";

export async function POST({id}) {
    
   const result = await pool.execute(`UPDATE project_employees 
SET project_id = NULL 
WHERE employee_id = ${id}
`)
}