"use client";
import React, { useState, useRef, useEffect } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { DateSelectArg, EventClickArg, EventContentArg } from "@fullcalendar/core";
import { useModal } from "@/hooks/useModal";
import { Modal } from "@/components/ui/modal";

const Calendar = ({ data }) => {
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [events, setEvents] = useState([]);
  const [eventTitle, setEventTitle] = useState("");
  const [eventStartDate, setEventStartDate] = useState("");
  const [eventEndDate, setEventEndDate] = useState("");
  const [eventLevel, setEventLevel] = useState("");

  const calendarRef = useRef(null);
  const { isOpen, openModal, closeModal } = useModal();

  // ----------------------------------------------------
  // FORMAT EVENTS FROM DATA
  // ----------------------------------------------------
  const formatEvents = (list) =>
    list.map((event) => ({
      id: event.id,
      title: event.employee_name,
      start: event.leave_date,
      extendedProps: {
        calendar: event.status !== "Aproved" ? "danger" : "success",
      },
    }));

  useEffect(() => {
    if (data) setEvents(formatEvents(data));
  }, [data]);

  // ----------------------------------------------------
  // ADD FILTER DROPDOWN TO FULLCALENDAR HEADER
  // ----------------------------------------------------
  useEffect(() => {
    const button = document.querySelector(".fc-myDropdown-button");

    if (button) {
      button.innerHTML = `
        <select id="calendarFilter"
          class="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white">
          <option value="">All</option>
          <option value="danger">Pending</option>
          <option value="success">Approved</option>
        </select>
      `;

      const dropdown = document.getElementById("calendarFilter");

      dropdown?.addEventListener("change", (e) => {
        const val = e.target.value;

        if (val === "") {
          setEvents(formatEvents(data));
        } else {
          const filtered = data.filter((ev) =>
            val === "danger"
              ? ev.status !== "Aproved"
              : ev.status === "Aproved"
          );
          setEvents(formatEvents(filtered));
        }
      });
    }
  }, [data]);

  // ----------------------------------------------------
  // EVENT CLICK + DATE SELECT HANDLERS
  // ----------------------------------------------------
  const handleDateSelect = (info) => {
    setEventStartDate(info.startStr);
    setEventEndDate(info.endStr || info.startStr);
    openModal();
  };

  const handleEventClick = (clickInfo) => {
    const event = clickInfo.event;
    setSelectedEvent(event);
    setEventTitle(event.title);
    setEventStartDate(event.start.toISOString().split("T")[0]);
    setEventEndDate(event.end?.toISOString().split("T")[0] || "");
    setEventLevel(event.extendedProps.calendar);
    openModal();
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
            right: "myDropdown,timeGridWeek,timeGridDay",
          }}
          customButtons={{
            myDropdown: {
              text: "Filter",
              click: () => {},
            },
          }}
          selectable={true}
          events={events}
          select={handleDateSelect}
          eventClick={handleEventClick}
          eventContent={renderEventContent}
        />

      </div>
    </div>
  );
};

// ----------------------------------------------------
// EVENT RENDER FUNCTION
// ----------------------------------------------------
const renderEventContent = (info) => {
  const color = info.event.extendedProps.calendar;
  return (
    <div className={`flex items-center gap-1 p-1 rounded-sm fc-event-${color}`}>
      <div className="fc-daygrid-event-dot"></div>
      <div className="fc-event-title">{info.event.title}</div>
    </div>
  );
};

export default Calendar;
