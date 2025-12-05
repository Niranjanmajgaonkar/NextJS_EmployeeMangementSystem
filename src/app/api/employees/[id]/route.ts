import { NextRequest, NextResponse } from 'next/server';
import pool from '../../../../../config/db';

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params;
    const { employee_name, role, project_name, salary } = await req.json();

    if (!employee_name || !role || !project_name || !salary) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const [result] = await pool.execute(
      'UPDATE employees SET name = ?, role = ? WHERE id = ?',
      [employee_name, role, id]
    );

    const [projectResult] = await pool.execute(
      'UPDATE projects SET name = ? WHERE id = (SELECT project_id FROM project_employees WHERE employee_id = ?)',
      [project_name, id]
    );

    const [salaryResult] = await pool.execute(
        'UPDATE project_employees SET salary = ? WHERE employee_id = ?',
        [salary, id]
      );


    return NextResponse.json({ message: 'Employee updated successfully' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
