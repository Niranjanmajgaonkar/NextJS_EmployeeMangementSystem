import pool from '../../../../../../../config/db.js'
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

export default async function page({ params }) {

  // Update DB
  await pool.execute(
    `UPDATE employees
     SET status = 0
     WHERE id = ?`,
    [params.id]
  );

  // Get previous page URL
  const referer = headers().get('referer') || '/';

  // Redirect back
redirect(`${referer}?terminated=1`);
}
