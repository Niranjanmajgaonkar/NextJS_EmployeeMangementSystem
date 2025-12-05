import { NextResponse } from 'next/server';
import pool from '../../../../config/db';

export async function GET() {
  try {
    const [data] = await pool.execute('SELECT salary,  status,  image_url, projects.id as project_id , employee_id , projects.name as project_name , employees.name as employee_name  , role  FROM `project_employees` INNER JOIN projects on project_employees.project_id = projects.id INNER JOIN employees ON employees.id = project_employees.employee_id where employees.status = 1');
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
