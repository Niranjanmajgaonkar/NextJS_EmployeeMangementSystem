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
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [statusFilterValue, setStatusFilterValue] = useState("");
  const [employeeFilterValue, setEmployeeFilterValue] = useState("");

  const calendarRef = useRef<FullCalendar>(null);
  const { openModal, closeModal } = useModal();

  // -------------------------------------------------------------------
  // Initial event formatting
  // -------------------------------------------------------------------
  useEffect(() => {
    if (!data) return;

    const formattedEvents = data.map((event) => ({
      id: event.id,
      title: event.employee_name,
      start: event.leave_date,
      extendedProps: {
        calendar: event.status !== "Aproved" ? "Danger" : "success",
      },
    }));

    setEvents(formattedEvents);
  }, [data]);

  // ================================================================
  // ⭐ APPLY ALL FILTERS (Status + Employee)
  // ================================================================
  const applyFilters = () => {
    let filtered = data;

    // Status filter
    if (statusFilterValue) {
      filtered = filtered.filter((ev) =>
        statusFilterValue === "danger"
          ? ev.status !== "Aproved"
          : ev.status === "Aproved"
      );
    }

    // Employee filter
    if (employeeFilterValue) {
      filtered = filtered.filter(
        (ev) => ev.employee_name === employeeFilterValue
      );
    }

    // Update calendar events
    setEvents(
      filtered.map((event) => ({
        id: event.id,
        title: event.employee_name,
        start: event.leave_date,
        extendedProps: {
          calendar: event.status !== "Aproved" ? "Danger" : "success",
        },
      }))
    );
  };

  // Recalculate events when filters change
  useEffect(() => {
    applyFilters();
  }, [statusFilterValue, employeeFilterValue]);

  // -------------------------------------------------------------------
  // STATUS FILTER DROPDOWN BUTTON
  // -------------------------------------------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-statusFilter-button");

    if (btn) {
      btn.innerHTML = `
        <select id="statusFilter"
          class="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white">
          <option value="">Status</option>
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

  // -------------------------------------------------------------------
  // EMPLOYEE FILTER DROPDOWN BUTTON
  // -------------------------------------------------------------------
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

  // -------------------------------------------------------------------
  // EVENT UI RENDER
  // -------------------------------------------------------------------
  const renderEventContent = (eventInfo: EventContentArg) => {
    const colorClass = `fc-bg-${eventInfo.event.extendedProps.calendar.toLowerCase()}`;
    return (
      <div
        className={`event-fc-color flex fc-event-main ${colorClass} p-1 rounded-sm`}
      >
        <div className="fc-daygrid-event-dot"></div>
        <div className="fc-event-title">{eventInfo.event.title}</div>
      </div>
    );
  };

  // -------------------------------------------------------------------
  // RENDER CALENDAR
  // -------------------------------------------------------------------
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
