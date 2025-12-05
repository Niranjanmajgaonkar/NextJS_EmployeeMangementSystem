"use client";
import { ApexOptions } from "apexcharts";
import dynamic from "next/dynamic";
import { useState } from "react";

const ReactApexChart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

export default function MonthlySalesChart({ data, EmployeeNames }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState("Select Employee");
  const [leavedata, setleavedata] = useState(data);
  const [selectEmployeeName, setSelecteEmployeeName] = useState("Select Employee");

  function toggleDropdown() {
    setIsOpen(!isOpen);
  }

  function closeDropdown() {
    setIsOpen(false);
  }

  async function fetchChartData(employeeId) {
    const res = await fetch("/api/getEmployeeLeaveBarSelected", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ employee_id: employeeId }),
    });

    const dataFromSpecificEmployee = await res.json();
    setleavedata(dataFromSpecificEmployee.MonthsCount);
  }

  function handleEmployeeSelect(id) {
    setSelectedEmployee(id);
    closeDropdown();
  }

  const options = {
    colors: ["#465fff"],
    chart: {
      fontFamily: "Outfit, sans-serif",
      type: "bar",
      height: 180,
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: "39%",
        borderRadius: 5,
        borderRadiusApplication: "end",
      },
    },
    dataLabels: { enabled: false },
    stroke: { show: true, width: 4, colors: ["transparent"] },
    xaxis: {
      categories: [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ],
      axisBorder: { show: false },
      axisTicks: { show: false },
    },
    legend: {
      show: true,
      position: "top",
      horizontalAlign: "left",
      fontFamily: "Outfit",
    },
    yaxis: { title: { text: undefined } },
    grid: { yaxis: { lines: { show: true } } },
    fill: { opacity: 1 },
    tooltip: {
      x: { show: false },
      y: { formatter: (val) => `${val}` },
    },
  };

  const series = [
    {
      name: "Leaves",
      data: leavedata ?? [],
    },
  ];

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white px-5 pt-5 dark:border-gray-800 dark:bg-white/[0.03] sm:px-6 sm:pt-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Monthly Leaves Taken
        </h3>

        {/* 🔽 EMPLOYEE DROPDOWN */}
        <select
          className="ml-2 px-3 py-2 border border-gray-300 rounded-lg
                     bg-white dark:bg-gray-900 dark:border-gray-700 
                     text-gray-700 dark:text-white"
          value={selectEmployeeName}
          onChange={(e) => {
            const obj = JSON.parse(e.target.value);
            fetchChartData(obj.itemid);
            setSelecteEmployeeName(obj.name);
          }}
        >
          <option>{selectEmployeeName}</option>

          {EmployeeNames.map((item) => (
            <option
              key={item.id}
              value={JSON.stringify({ itemid: item.id, name: item.name })}
            >
              {item.name}
            </option>
          ))}
        </select>
        {/* 🔼 EMPLOYEE DROPDOWN */}
      </div>

      <div className="max-w-full overflow-x-auto custom-scrollbar">
        <div className="-ml-5 min-w-[650px] xl:min-w-full pl-2">
          <ReactApexChart
            options={options}
            series={series}
            type="bar"
            height={180}
          />
        </div>
      </div>
    </div>
  );
}
