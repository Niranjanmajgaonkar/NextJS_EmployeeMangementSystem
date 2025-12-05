"use client";
import React, { useState, useRef, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import {
  EventInput,
  DateSelectArg,
  EventClickArg,
  EventContentArg,
} from "@fullcalendar/core";
import { useModal } from "@/hooks/useModal";
import { Modal } from "@/components/ui/modal";

interface CalendarEvent extends EventInput {
  extendedProps: {
    calendar: string;
  };
}

const Calendar: React.FC = ({ data }) => {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [statusFilterValue, setStatusFilterValue] = useState("all"); // ⭐ default is ALL
  const [employeeFilterValue, setEmployeeFilterValue] = useState("");

  const calendarRef = useRef<FullCalendar>(null);

  // ----------------------------------------------
  // INITIAL EVENT FORMAT
  // ----------------------------------------------
  useEffect(() => {
    if (!data) return;

    setEvents(
      data.map((event) => ({
        id: event.id,
        title: event.employee_name,
        start: event.leave_date,
        extendedProps: {
          calendar: event.status !== "Aproved" ? "danger" : "success",
        },
      }))
    );
  }, [data]);

  // ======================================================
  // ⭐ APPLY FILTERS (Working with new ALL option)
  // ======================================================
  const applyFilters = () => {
    let filtered = data;

    // STATUS FILTER LOGIC
    if (statusFilterValue !== "all") {
      if (statusFilterValue === "danger") {
        filtered = filtered.filter((ev) => ev.status !== "Aproved");
      } else if (statusFilterValue === "success") {
        filtered = filtered.filter((ev) => ev.status === "Aproved");
      }
    }
    // If statusFilterValue === "all" → do NOT filter by status

    // EMPLOYEE FILTER LOGIC
    if (employeeFilterValue) {
      filtered = filtered.filter(
        (ev) => ev.employee_name === employeeFilterValue
      );
    }

    // UPDATE EVENTS
    setEvents(
      filtered.map((event) => ({
        id: event.id,
        title: event.employee_name,
        start: event.leave_date,
        extendedProps: {
          calendar: event.status !== "Aproved" ? "danger" : "success",
        },
      }))
    );
  };

  useEffect(() => {
    applyFilters();
  }, [statusFilterValue, employeeFilterValue]);

  // ---------------------------------------------------
  // STATUS FILTER DROPDOWN (UPDATED WITH ALL OPTION)
  // ---------------------------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-statusFilter-button");

    if (btn) {
      btn.innerHTML = `
        <select id="statusFilter"
          class="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white">
          
          <option value="all">All</option>   <!-- ⭐ NEW OPTION -->
          <option value="danger">Pending</option>
          <option value="success">Approved</option>
        
        </select>
      `;

      document
        .getElementById("statusFilter")
        ?.addEventListener("change", (e: any) => {
          setStatusFilterValue(e.target.value);
        });
    }
  }, [data]);

  // ---------------------------------------------------
  // EMPLOYEE FILTER DROPDOWN
  // ---------------------------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-employeeFilter-button");

    if (btn) {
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

      document
        .getElementById("employeeFilter")
        ?.addEventListener("change", (e: any) => {
          setEmployeeFilterValue(e.target.value);
        });
    }
  }, [data]);

  // ---------------------------------------------------
  // RENDER EVENT UI
  // ---------------------------------------------------
  const renderEventContent = (eventInfo: EventContentArg) => {
    const color = eventInfo.event.extendedProps.calendar; // danger / success
    return (
      <div className={`event-fc-color flex fc-event-main fc-bg-${color} p-1 rounded-sm`}>
        <div className="fc-daygrid-event-dot"></div>
        <div className="fc-event-title">{eventInfo.event.title}</div>
      </div>
    );
  };

  // ---------------------------------------------------
  // MAIN UI RENDER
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
