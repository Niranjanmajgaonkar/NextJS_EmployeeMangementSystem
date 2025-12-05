import pool from '../../../../../../../config/db.js'
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

export default async function page({ params }) {

  // Update DB
  await pool.execute(
    `UPDATE project_employees
     SET project_id = NULL
     WHERE employee_id = ?`,
    [params.id]
  );

  // Get previous page URL
  const referer = headers().get('referer') || '/';

  // Redirect back
  redirect(referer);
}
