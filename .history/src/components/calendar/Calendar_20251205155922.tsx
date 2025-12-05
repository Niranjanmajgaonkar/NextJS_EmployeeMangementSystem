"use client";
import React, { useState, useRef, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { EventContentArg } from "@fullcalendar/core";

const Calendar: React.FC = ({ data }) => {
  const [events, setEvents] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all"); // ⭐ default = ALL
  const [employeeFilter, setEmployeeFilter] = useState("");

  const calendarRef = useRef(null);

  // -----------------------------------
  // Helper: Convert DB event → Calendar event
  // -----------------------------------
  const formatEvents = (arr) =>
    arr.map((event) => ({
      id: event.id,
      title: event.employee_name,
      start: event.leave_date,
      extendedProps: {
        calendar: event.status !== "Aproved" ? "danger" : "success",
      },
    }));

  // -----------------------------------
  // APPLY ALL FILTERS (MAIN LOGIC)
  // -----------------------------------
  const applyFilters = () => {
    let filtered = [...data];

    // ⭐ STATUS FILTER
    if (statusFilter === "danger") {
      filtered = filtered.filter((e) => e.status !== "Aproved");
    } else if (statusFilter === "success") {
      filtered = filtered.filter((e) => e.status === "Aproved");
    }
    // statusFilter === "all" → DO NOT FILTER BY STATUS

    // ⭐ EMPLOYEE FILTER
    if (employeeFilter) {
      filtered = filtered.filter((e) => e.employee_name === employeeFilter);
    }

    setEvents(formatEvents(filtered));
  };

  useEffect(() => {
    applyFilters();
  }, [statusFilter, employeeFilter, data]);

  // -----------------------------------
  // STATUS DROPDOWN
  // -----------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-statusFilter-button");

    if (btn) {
      btn.innerHTML = `
        <select id="fcStatusSelect"
          class="px-2 py-1 border rounded text-sm">
          <option value="all">All</option>
          <option value="danger">Pending</option>
          <option value="success">Approved</option>
        </select>
      `;

      const select = document.getElementById("fcStatusSelect");
      if (select) {
        select.value = statusFilter;
        select.onchange = (e) => setStatusFilter(e.target.value);
      }
    }
  }, [statusFilter, data]);

  // -----------------------------------
  // EMPLOYEE DROPDOWN
  // -----------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-employeeFilter-button");

    if (btn) {
      const employees = [...new Set(data.map((e) => e.employee_name))];

      btn.innerHTML = `
        <select id="fcEmployeeSelect"
          class="px-2 py-1 border rounded text-sm">
          <option value="">All Employees</option>
          ${employees.map((emp) => `<option value="${emp}">${emp}</option>`).join("")}
        </select>
      `;

      const select = document.getElementById("fcEmployeeSelect");
      if (select) {
        select.value = employeeFilter;
        select.onchange = (e) => setEmployeeFilter(e.target.value);
      }
    }
  }, [employeeFilter, data]);

  // -----------------------------------
  // EVENT UI
  // -----------------------------------
  const renderEventContent = (info: EventContentArg) => {
    const color = info.event.extendedProps.calendar;
    return (
      <div className={`flex p-1 rounded-sm fc-bg-${color}`}>
        <div className="fc-event-title">{info.event.title}</div>
      </div>
    );
  };

  return (
    <div className="rounded-xl border p-2">
      <FullCalendar
        ref={calendarRef}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{
          left: "prev,next",
          center: "title",
          right: "statusFilter,employeeFilter",
        }}
        customButtons={{
          statusFilter: { text: "Status" },
          employeeFilter: { text: "Employee" },
        }}
        events={events}
        eventContent={renderEventContent}
      />
    </div>
  );
};

export default Calendar;
