"use client";
import React, { useState, useRef, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import {
  EventInput,
  EventContentArg,
} from "@fullcalendar/core";

interface CalendarEvent extends EventInput {
  extendedProps: {
    calendar: string; // "danger" | "success"
  };
}

const Calendar: React.FC<{ data: any[] }> = ({ data }) => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);

  // ""  = no status selected (placeholder)
  // "all" = All (pending + approved)
  // "danger" = pending
  // "success" = approved
  const [statusFilterValue, setStatusFilterValue] = useState<string>("");
  const [employeeFilterValue, setEmployeeFilterValue] = useState<string>("");

  const calendarRef = useRef<FullCalendar>(null);

  // ----------------------------------------------
  // Helper: format events from raw data
  // ----------------------------------------------
  const formatEvents = (list: any[]): CalendarEvent[] =>
    list.map((event) => ({
      id: event.id,
      title: event.employee_name,
      start: event.leave_date,
      extendedProps: {
        // lowercase only for easy CSS + logic
        calendar: event.status !== "Aproved" ? "danger" : "success",
      },
    }));

  // ----------------------------------------------
  // Initial: set all events from data
  // ----------------------------------------------
  useEffect(() => {
    if (!Array.isArray(data)) return;
    setEvents(formatEvents(data));
  }, [data]);

  // ======================================================
  // ⭐ APPLY FILTERS (Status + Employee)
  // ======================================================
  const applyFilters = () => {
    if (!Array.isArray(data)) {
      setEvents([]);
      return;
    }

    let filtered = [...data];

    // ---------------- STATUS FILTER ----------------
    // Case 1: ""      → no status filter (like no selection)
    // Case 2: "all"   → no status filter (show both approved + pending)
    // Case 3: "danger" → only pending (status !== "Aproved")
    // Case 4: "success" → only approved (status === "Aproved")
    if (statusFilterValue === "danger") {
      filtered = filtered.filter((ev) => ev.status !== "Aproved");
    } else if (statusFilterValue === "success") {
      filtered = filtered.filter((ev) => ev.status === "Aproved");
    }
    // if "" OR "all" → DON'T filter by status at all

    // ---------------- EMPLOYEE FILTER ----------------
    if (employeeFilterValue) {
      filtered = filtered.filter(
        (ev) => ev.employee_name === employeeFilterValue
      );
    }

    // Final: update events for calendar
    setEvents(formatEvents(filtered));
  };

  // Reapply filters whenever filters OR data change
  useEffect(() => {
    applyFilters();
  }, [statusFilterValue, employeeFilterValue, data]);

  // ---------------------------------------------------
  // STATUS FILTER DROPDOWN (with "Status" + "All")
  // ---------------------------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-statusFilter-button");

    if (btn) {
      btn.innerHTML = `
        <select id="statusFilter"
          class="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white">
          <option value="">Status</option>
          <option value="all">All</option>
          <option value="danger">Pending</option>
          <option value="success">Approved</option>
        </select>
      `;

      const dropdown = document.getElementById("statusFilter");
      if (dropdown) {
        // set current value in UI also
        (dropdown as HTMLSelectElement).value = statusFilterValue || "";

        dropdown.onchange = (e: any) => {
          setStatusFilterValue(e.target.value);
        };
      }
    }
  }, [data, statusFilterValue]);

  // ---------------------------------------------------
  // EMPLOYEE FILTER DROPDOWN
  // ---------------------------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-employeeFilter-button");

    if (btn && Array.isArray(data)) {
      const employees = [...new Set(data.map((e) => e.employee_name))];

      const employeeOptions = employees
        .map((emp) => `<option value="${emp}">${emp}</option>`)
        .join("");

      btn.innerHTML = `
        <select id="employeeFilter"
          class="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white">
          <option value="">Employees</option>
          ${employeeOptions}
        </select>
      `;

      const dropdown = document.getElementById("employeeFilter");
      if (dropdown) {
        (dropdown as HTMLSelectElement).value = employeeFilterValue || "";

        dropdown.onchange = (e: any) => {
          setEmployeeFilterValue(e.target.value);
        };
      }
    }
  }, [data, employeeFilterValue]);

  // ---------------------------------------------------
  // RENDER EVENT UI
  // ---------------------------------------------------
  const renderEventContent = (eventInfo: EventContentArg) => {
    const color = eventInfo.event.extendedProps.calendar; // "danger" | "success"
    return (
      <div
        className={`event-fc-color flex fc-event-main fc-bg-${color} p-1 rounded-sm`}
      >
        <div className="fc-daygrid-event-dot"></div>
        <div className="fc-event-title">{eventInfo.event.title}</div>
      </div>
    );
  };

  // ---------------------------------------------------
  // MAIN UI
  // ---------------------------------------------------
  return (
    <div className="rounded-2xl border border-gray-200 bg-white dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="custom-calendar">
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
            statusFilter: { text: "Status", click: () => {} },
            employeeFilter: { text: "Employee", click: () => {} },
          }}
          events={events}
          eventContent={renderEventContent}
        />
      </div>
    </div>
  );
};

export default Calendar;
