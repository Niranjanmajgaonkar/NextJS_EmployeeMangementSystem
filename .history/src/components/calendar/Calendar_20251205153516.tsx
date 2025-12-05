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
  const [eventTitle, setEventTitle] = useState("");
  const [eventStartDate, setEventStartDate] = useState("");
  const [eventEndDate, setEventEndDate] = useState("");
  const [eventLevel, setEventLevel] = useState("");
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const calendarRef = useRef<FullCalendar>(null);
  const { isOpen, openModal, closeModal } = useModal();

  const calendarsEvents = {
    Danger: "danger",
    Success: "success",
    Primary: "primary",
    Warning: "warning",
  };

  // ---------------------------
  // Format events from data
  // ---------------------------
  useEffect(() => {
    if (!data) return;

    const formattedEvents = data.map((event) => ({
      id: event.id,
      title: event.employee_name,
      start: event.leave_date,
      extendedProps: { calendar: event.status != "Aproved" ? "Danger" : "success" },
    }));

    setEvents(formattedEvents);
  }, [data]);

  // ----------------------------------------------------
  // ADD DROPDOWN TO FULLCALENDAR HEADER (ONLY ADDITION)
  // ----------------------------------------------------
  useEffect(() => {
    const btn = document.querySelector(".fc-myDropdown-button");

    if (btn) {
      btn.innerHTML = `
        <select id="calendarFilter"
          class="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white">
          <option value="">Status</option>
          <option value="danger">Pending</option>
          <option value="success">Approved</option>
        </select>
      `;

      const dropdown = document.getElementById("calendarFilter");

      dropdown?.addEventListener("change", (e) => {
        const val = e.target.value;

        if (val === "") {
          setEvents(
            data.map((event) => ({
              id: event.id,
              title: event.employee_name,
              start: event.leave_date,
              extendedProps: {
                calendar: event.status != "Aproved" ? "Danger" : "success",
              },
            }))
          );
          return;
        }

        const filtered = data.filter((ev) =>
          val === "danger"
            ? ev.status != "Aproved"
            : ev.status === "Aproved"
        );

        setEvents(
          filtered.map((event) => ({
            id: event.id,
            title: event.employee_name,
            start: event.leave_date,
            extendedProps: {
              calendar: event.status != "Aproved" ? "Danger" : "success",
            },
          }))
        );
      });
    }
  }, [data]);


  // this dropdown for the employee Name selection 
    useEffect(() => {
    const btn2 = document.querySelector(".fc-myDropdown-button");

    if (btn2) {
      btn2.innerHTML = `
        <select id="calendarFilter"
          class="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white">
          <option value="">Status</option>
          <option value="danger">Pending</option>
          <option value="success">Approved</option>
        </select>
      `;

      const dropdown = document.getElementById("calendarFilter");

      dropdown?.addEventListener("change", (e) => {
        const val = e.target.value;

        if (val === "") {
          setEvents(
            data.map((event) => ({
              id: event.id,
              title: event.employee_name,
              start: event.leave_date,
              extendedProps: {
                calendar: event.status != "Aproved" ? "Danger" : "success",
              },
            }))
          );
          return;
        }

        const filtered = data.filter((ev) =>
          val === "danger"
            ? ev.status != "Aproved"
            : ev.status === "Aproved"
        );

        setEvents(
          filtered.map((event) => ({
            id: event.id,
            title: event.employee_name,
            start: event.leave_date,
            extendedProps: {
              calendar: event.status != "Aproved" ? "Danger" : "success",
            },
          }))
        );
      });
    }
  }, [data]);


  // ---------------------------------------
  // Calendar Handlers
  // ---------------------------------------
  const handleDateSelect = (selectInfo: DateSelectArg) => {
    resetModalFields();
    setEventStartDate(selectInfo.startStr);
    setEventEndDate(selectInfo.endStr || selectInfo.startStr);
    openModal();
  };

  const handleEventClick = (clickInfo: EventClickArg) => {
    const event = clickInfo.event;
    setSelectedEvent(event as unknown as CalendarEvent);
    setEventTitle(event.title);
    setEventStartDate(event.start?.toISOString().split("T")[0] || "");
    setEventEndDate(event.end?.toISOString().split("T")[0] || "");
    setEventLevel(event.extendedProps.calendar);
    openModal();
  };

  const handleAddOrUpdateEvent = () => {
    if (selectedEvent) {
      // Update existing event
      setEvents((prevEvents) =>
        prevEvents.map((event) =>
          event.id === selectedEvent.id
            ? {
                ...event,
                title: eventTitle,
                start: eventStartDate,
                end: eventEndDate,
                extendedProps: { calendar: eventLevel },
              }
            : event
        )
      );
    } else {
      // Add new event
      const newEvent: CalendarEvent = {
        id: Date.now().toString(),
        title: eventTitle,
        start: eventStartDate,
        end: eventEndDate,
        allDay: true,
        extendedProps: { calendar: eventLevel },
      };
      setEvents((prevEvents) => [...prevEvents, newEvent]);
    }
    closeModal();
    resetModalFields();
  };

  const resetModalFields = () => {
    setEventTitle("");
    setEventStartDate("");
    setEventEndDate("");
    setEventLevel("");
    setSelectedEvent(null);
  };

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
            right: "myDropdown",
          }}
          customButtons={{
            myDropdown: {
             
              click: () => {},
            },
          }}
          events={events}
          selectable={true}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventContent={renderEventContent}
        />
      </div>
    </div>
  );
};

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

export default Calendar;
