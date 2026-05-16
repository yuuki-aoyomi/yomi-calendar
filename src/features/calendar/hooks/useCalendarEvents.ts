import { useEffect, useState } from "react";
import type { CalendarEvent } from "../types";
import { db } from "../../../lib/db";

export function useCalendarEvents() {
  const [eventsByDate, setEventsByDate] = useState<Record<string, CalendarEvent[]>>({})

  useEffect(() => {
    const loadEvents = async () => {
      const events = await db.events.toArray()
      const nextEventsByDate: Record<string, CalendarEvent[]> = {}

      for (const event of events) {
        nextEventsByDate[event.dateKey] = [
          ...(nextEventsByDate[event.dateKey] ?? []),
          event,
        ]
      }

      setEventsByDate(nextEventsByDate)
    }

    loadEvents()
  }, [])

  const addEvent = async (event: CalendarEvent) => {
    await db.events.add(event)

    setEventsByDate((currentEventsByDate) => ({
      ...currentEventsByDate,
      [event.dateKey]: [...(currentEventsByDate[event.dateKey] ?? []),
        event
      ],
    }))
  }

  const deleteEvent = async (event: CalendarEvent) => {
    await db.events.delete(event.id)

    setEventsByDate((currentEventsByDate) => ({
      ...currentEventsByDate,
      [event.dateKey]: (currentEventsByDate[event.dateKey] ?? []).filter(
        (currentEvent) => currentEvent.id !== event.id),
    }))
  }

  return {
    eventsByDate,
    addEvent,
    deleteEvent,
  }
}