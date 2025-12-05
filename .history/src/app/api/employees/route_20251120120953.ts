import { NextResponse } from 'next/server';
import pool from '../../../../config/db';

export async function GET() {
  try {
    const [data] = await pool.execute(`
      SELECT 
        pe.salary,  
        pe.status,  
        e.image_url, 
        p.id as project_id, 
        e.id as employee_id, 
        COALESCE(p.name, 'On Bench') as project_name, 
        e.name as employee_name,  
        e.role  
      FROM project_employees pe
      LEFT JOIN projects p ON pe.project_id = p.id 
      INNER JOIN employees e ON e.id = pe.employee_id 
      WHERE e.status = 1
    `);
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
