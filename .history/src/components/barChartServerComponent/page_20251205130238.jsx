import MonthlySalesChart from "/var/www/html/Niranjan/Next.js/admin-dashboard-templet (Copy)/src/components/ecommerce/MonthlySalesChart.tsx";
import pool from "/var/www/html/Niranjan/Next.js/admin-dashboard-templet (Copy)/config/db.js";





export default async function SalesDataServerComponent() {
  const salesData = [3,1,2,3,4,0,5,2,0,3,0,1];

  const [employeeNames] = await pool.execute("SELECT id , name FROM `employees`WHERE status = 1");
  return (
    <div className="p-5">
      <MonthlySalesChart data={salesData} EmployeeNames={employeeNames}  />
    </div>
  );
}

