"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function LeaveModal({ employeeId, employeeName, onRefresh, color }) {
  const [open, setOpen] = useState(false);
  const [leaveBalance, setLeaveBalance] = useState([]);
  const [leaveType, setLeaveType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [totalDays, setTotalDays] = useState(0);
  const [isPending, setIsPending] = useState(false);
  const [countOfDays, setcountOfDays] = useState(false);
  const router = useRouter();

  const [availableLeaves, setAvailableLeaves] = useState({
    sick: 12,
    casual: 6,
    emergency: 3,
    birthday: 1,
  });

  function resetForm() {
    setLeaveType("");
    setStartDate("");
    setEndDate("");
    setReason("");
    setTotalDays(0);
  }

  useEffect(() => {
    if (!leaveBalance?.groupedCounts) return;

    const updatedLeaves = { ...availableLeaves };

    leaveBalance.groupedCounts.forEach((e) => {
      if (e.leave_type === "sick") updatedLeaves.sick = 12 - e.count;
      if (e.leave_type === "casual") updatedLeaves.casual = 6 - e.count;
      if (e.leave_type === "emergency") updatedLeaves.emergency = 3 - e.count;
      if (e.leave_type === "birthday") updatedLeaves.birthday = 1 - e.count;
    });

    setAvailableLeaves(updatedLeaves);
  }, [leaveBalance, endDate]);

  useEffect(() => {
    Object.entries(availableLeaves).forEach(([key, value]) => {
      if (key == leaveType) {
        if (value < totalDays) setcountOfDays(true);
        else setcountOfDays(false);
      }
    });
  }, [availableLeaves, leaveType, totalDays]);

  useEffect(() => {
    async function fetchLeaveBalance() {
      if (!employeeId) return;
      try {
        const res = await fetch("/api/leaves", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ employeeId }),
        });

        const result = await res.json();
        setLeaveBalance(result);
      } catch (err) {
        console.error("Error fetching leave balance:", err);
      }
    }

    if (open) fetchLeaveBalance();
  }, [open, employeeId]);

  useEffect(() => {
    if (startDate && endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      if (end >= start) {
        const timeDiff = end.getTime() - start.getTime();
        const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
        setTotalDays(dayDiff);
      } else setTotalDays(0);
    } else setTotalDays(0);
  }, [startDate, endDate]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!leaveType || !startDate || !endDate || !reason) {
      alert("Please fill in all fields.");
      return;
    }

    setIsPending(true);

    try {
      const res = await fetch("/api/createLeave", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          employee_id: employeeId,
          leave_type: leaveType,
          start_date: startDate,
          end_date: endDate,
          total_days: totalDays,
          reason: reason,
        }),
      });

      const result = await res.json();

      if (result.success) {
        showToast.success("Leave request submitted", { duration: 4000 });
        setOpen(false);
        resetForm();
        router.refresh();
        if (onRefresh) onRefresh();
      } else {
        alert("❌ Failed: " + result.message);
      }
    } catch (err) {
      alert("Server Error");
    } finally {
      setIsPending(false);
    }
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`px-4 py-2 bg-${color}-600 ms-3 text-white rounded-md hover:bg-${color}-700 transition`}
      >
        Apply for Leave
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex justify-center items-center z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white dark:bg-gray-900 w-[90%] max-w-lg p-5 rounded-2xl shadow-xl transition-all relative"
          >
            {/* 🔹 TOP-RIGHT Available Leave Summary (No Background) */}
            <div style={{marginTop:'60px'}} className="absolute right-4 top-4 text-sm text-gray-700 dark:text-gray-300">
              {Object.keys(availableLeaves).map((type, i) => (
                <div key={i} className="flex items-center gap-2 justify-end">
                  <span className="capitalize font-medium">{type}:</span>
                  <span className="font-semibold">{availableLeaves[type]}</span>

                  {/* 🔴 Blinking red dot when 0 leaves */}
                  {availableLeaves[type] === 0 && (
                    <span 
  style={{ animationDuration: "0.8s", backgroundColor: "red" }} 
  className="w-2 h-2 rounded-full animate-ping"
/>

                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} style={{marginTop:'10px'}}>
              <div className="flex justify-between items-center border-b pb-2">
                <h2 className="text-lg font-semibold text-gray-800 dark:text-white">
                  Leave Application
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="text-gray-500 hover:text-red-600 text-xl"
                >
                  &times;
                </button>
              </div>

              <div className="py-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600 dark:text-gray-300">
                <div>
                  <p>
                    Employee ID: <span className="font-semibold">{employeeId}</span>
                  </p>
                  <p>
                    Employee Name:{" "}
                    <span className="font-semibold">{employeeName}</span>
                  </p>
                </div>

                {/* --- FORM FIELDS BELOW --- */}
                <div style={{marginTop:'20px'}} className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium">Leave Type</label>

                    <select
                      value={leaveType}
                      onChange={(e) => setLeaveType(e.target.value)}
                      className="mt-1 block w-full p-2 border-gray-300 rounded-md dark:bg-gray-800"
                    >
                      <option value="">Select a type</option>

                      {Object.keys(availableLeaves).map((type, index) => (
                        <option key={index} value={type} disabled={availableLeaves[type] <= 0}>
                          {type} — {availableLeaves[type]}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium">Total Days</label>
                    <input
                      readOnly
                      value={totalDays}
                      className="mt-1 block w-full p-2 border border-gray-300 rounded-md bg-gray-100 dark:bg-gray-700"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium">Start Date</label>
                    <DatePicker
                      selected={startDate ? new Date(startDate) : null}
                      onChange={(date) =>
                        setStartDate(date.toISOString().split("T")[0])
                      }
                      dateFormat="yyyy-MM-dd"
                      className="mt-1 block w-full p-2 border-gray-300 rounded-md dark:bg-gray-800"
                      minDate={new Date()}
                      showMonthDropdown
                      showYearDropdown
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium">End Date</label>
                    <DatePicker
                      selected={endDate ? new Date(endDate) : null}
                      onChange={(date) =>
                        setEndDate(date.toISOString().split("T")[0])
                      }
                      dateFormat="yyyy-MM-dd"
                      className="mt-1 block w-full p-2 border-gray-300 rounded-md dark:bg-gray-800"
                      minDate={startDate ? new Date(startDate) : new Date()}
                      showMonthDropdown
                      showYearDropdown
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium">Reason</label>
                  <textarea
                    rows="3"
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="mt-1 block w-full p-2 border-gray-300 rounded-md dark:bg-gray-800"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 border-t pt-3">
                <button
                  type="button"
                  onClick={() => {
                    resetForm();
                    setOpen(false);
                  }}
                  className="px-3 py-1 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300"
                >
                  Close
                </button>

                <button
                  type="submit"
                  disabled={isPending || countOfDays}
                  className="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700 min-w-[120px] disabled:bg-gray-400"
                >
                  {isPending ? (
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin inline-block"></span>
                  ) : (
                    "Submit Request"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
