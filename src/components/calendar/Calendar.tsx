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

// Define the interface for the extended calendar event properties
interface CalendarEvent extends EventInput {
  extendedProps: {
    calendar: string; // "danger" | "success"
  };
}

// Define the structure of the raw data object
interface RawEventData {
  id: string | number;
  employee_name: string;
  leave_date: string;
  status: string; // e.g., "Aproved" or other strings
}

// Update the component prop type to use the defined interface
const Calendar: React.FC<{ data: RawEventData[] }> = ({ data }) => {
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
  const formatEvents = (list: RawEventData[]): CalendarEvent[] =>
    list.map((event) => ({
      id: event.id,
      title: event.employee_name,
      start: event.leave_date,
      extendedProps: {
        // Based on the status mapping: "danger" for not "Aproved", "success" for "Aproved"
        calendar: event.status !== "Aproved" ? "danger" : "success",
      },
    }));

  // ======================================================
  // ⭐ APPLY FILTERS (Status + Employee) - Memoized function
  // ======================================================
  // Use React.useCallback to stabilize the function
// ... (Previous imports and interfaces)

// ... (Rest of the component code)

  // ======================================================
  // ⭐ APPLY FILTERS (Status + Employee) - Memoized function
  // ======================================================
  const applyFilters = React.useCallback(() => {
    if (!Array.isArray(data)) {
      setEvents([]);
      return;
    }

    let filtered = [...data];

    // ---------------- STATUS FILTER ----------------
    // statusFilterValue: "" | "all" | "danger" | "success"
    if (statusFilterValue === "danger") {
      // Filter for Pending (status is NOT "Aproved")
      filtered = filtered.filter((ev) => ev.status !== "Aproved");
    } else if (statusFilterValue === "success") {
      // Filter for Approved (status IS "Aproved")
      filtered = filtered.filter((ev) => ev.status === "Aproved");
    }
    // Note: If statusFilterValue is "" or "all", no status filtering is applied, 
    // keeping both Pending and Approved leaves in the 'filtered' array.

    // ---------------- EMPLOYEE FILTER ----------------
    if (employeeFilterValue) {
      // Filter by employee name
      filtered = filtered.filter(
        (ev) => ev.employee_name === employeeFilterValue
      );
    }

    // Final: update events for calendar
    setEvents(formatEvents(filtered));
  }, [statusFilterValue, employeeFilterValue, data]);

// ... (Rest of the component code)

  // Reapply filters whenever filters OR data change
  // This is the correct place to trigger the filtering logic.
  useEffect(() => {
    applyFilters();
  }, [applyFilters]); // Dependency is the stable 'applyFilters' function

  // ---------------------------------------------------
  // STATUS FILTER DROPDOWN (Injection into FullCalendar's custom button)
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

      const dropdown = document.getElementById("statusFilter") as HTMLSelectElement | null;
      if (dropdown) {
        // Set current value in UI also - use the state value or default to ""
        dropdown.value = statusFilterValue || "";

        const handleStatusChange = (e: Event) => {
            // Update state with the new value from the dropdown
            setStatusFilterValue((e.target as HTMLSelectElement).value);
        };
        
        // Add event listener
        dropdown.onchange = handleStatusChange;

        // Cleanup function
        return () => {
          dropdown.onchange = null;
        };
      }
    }
  }, [statusFilterValue]); // Only re-run when statusFilterValue changes to update the UI dropdown selection

  // ---------------------------------------------------
  // EMPLOYEE FILTER DROPDOWN (Injection into FullCalendar's custom button)
  // ---------------------------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-employeeFilter-button");

    if (btn && Array.isArray(data)) {
      const employees = [...new Set(data.map((e) => e.employee_name))].sort(); // Sort for better UX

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

      const dropdown = document.getElementById("employeeFilter") as HTMLSelectElement | null;
      if (dropdown) {
        // Set current value in UI also - use the state value or default to ""
        dropdown.value = employeeFilterValue || "";

        const handleEmployeeChange = (e: Event) => {
          // Update state with the new value from the dropdown
          setEmployeeFilterValue((e.target as HTMLSelectElement).value);
        };

        // Add event listener
        dropdown.onchange = handleEmployeeChange;
        
        // Cleanup function
        return () => {
          dropdown.onchange = null;
        };
      }
    }
  }, [data, employeeFilterValue]); // Re-run when data or employeeFilterValue changes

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
          // Add filters to the header
          headerToolbar={{
            left: "prev,next",
            center: "title",
            right: "statusFilter,employeeFilter",
          }}
          // Define custom buttons (their innerHTML is set in useEffect)
          customButtons={{
            statusFilter: { text: "Status", click: () => {} },
            employeeFilter: { text: "Employee", click: () => {} },
          }}
          events={events} // The filtered events state
          eventContent={renderEventContent}
          // Optional: other FullCalendar props
          editable={false}
          selectable={true}
        />
      </div>
    </div>
  );
};

export default Calendar;