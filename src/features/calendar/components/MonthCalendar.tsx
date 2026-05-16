import { useEffect, useState } from "react";
import type { CalendarEvent } from "../types";
import { EventForm } from "./EventForm";
import { EventList } from "./EventList";
import { db } from "../../../lib/db";
import {
  getMonthInfo,
  createMonthDays,
  createBlankDays,
  createDateKey,
} from "../utils";

const weekDays = ["日", "月", "火", "水", "木", "金", "土"];

type MonthCalendarProps = {
  currentDate: Date
  onPreviousMonth: () => void
  onNextMonth: () => void
}

export default function MonthCalendar({
  currentDate,
  onPreviousMonth,
  onNextMonth,
}: MonthCalendarProps) {
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const { firstDayOfWeek, lastDate } = getMonthInfo(year, month)

  const blankDays = createBlankDays(firstDayOfWeek)
  const monthDays = createMonthDays(lastDate)

  const today = new Date()
  const isCurrentYear = today.getFullYear() === year
  const isCurrentMonth = today.getMonth() === month

  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const selectedDateKey = selectedDay === null ? null : createDateKey(year, month, selectedDay)

  const [eventTitle, setEventTitle] = useState("")
  const [eventStartTime, setEventStartTime] = useState("")
  const [eventEndTime, setEventEndTime] = useState("")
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

  const selectedEvents = selectedDateKey === null ? [] : eventsByDate[selectedDateKey] ?? []

  const addEvent = async () => {
    if (selectedDateKey === null) {
      return
    }

    if (eventTitle.trim() === "") {
      return
    }

    const newEvent: CalendarEvent = {
      id: crypto.randomUUID(),
      title: eventTitle,
      dateKey: selectedDateKey,
      startTime: eventStartTime,
      endTime: eventEndTime,
      createdAt: new Date().toISOString(),
    }

    await db.events.add(newEvent)

    setEventStartTime("")
    setEventEndTime("")

    setEventsByDate({
      ...eventsByDate,
      [selectedDateKey]: [...selectedEvents, newEvent],
    })

    setEventTitle("")
  }

  const deleteEvent = async (targetIndex: number) => {
    if (selectedDateKey === null) {
      return
    }

    const targetEvent = selectedEvents[targetIndex]

    await db.events.delete(targetEvent.id)

    setEventsByDate({
      ...eventsByDate,
      [selectedDateKey]: selectedEvents.filter((_, index) => index !== targetIndex),
    })
  }

  return (
    <section className="mt-6 rounded-lg border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <button
          type="button"
          onClick={onPreviousMonth}
          className="rounded border border-slate-300 px-3 py-1 text-sm"
        >
          先月
        </button>
        <h2 className="text-xl font-semibold">{year}年{month + 1}月</h2>
        <button
          type="button"
          onClick={onNextMonth}
          className="rounded border border-slate-300 px-3 py-1 text-sm"
        >
          来月
        </button>
      </div>

      <div className="grid grid-cols-7 bg-slate-100 text-center text-sm font-medium text-slate-600">
        {weekDays.map((day) => (
          <div key={day} className="py-2">
            {day}
          </div>
        ))}
        {blankDays.map((_, index) => (
          <div
            key={`blank-${index}`}
            className="min-h-24 border-t border-slate-200 bg-slate-50 p-2"
          />
        ))}
        {monthDays.map((day) => {
          const isToday = isCurrentYear && isCurrentMonth && today.getDate() === day
          const isSelected = selectedDay === day
          const dateKey = createDateKey(year, month, day)
          const dayEvents = eventsByDate[dateKey] ?? []

          return (
            <div
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`min-h-24 cursor-pointer border-t border-slate-200 p-2 ${isToday ? "bg-teal-50 ring-2 ring-inset ring-teal-500" : ""
                } ${isSelected ? "bg-blue-50 ring-2 ring-inset ring-blue-500" : ""
                }`}
            >
              <span className="text-sm font-medium">{day}</span>
              {dayEvents.length > 0 && (
                <div className="mt-2 space-y-1">
                  {dayEvents.slice(0, 2).map((event) => (
                    <div
                      key={event.id}
                      className="truncate rounded bg-slate-100 px-2 py-1 text-left text-xs text-slate-700"
                    >
                      {event.title}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>
      <div className="border-t border-slate-200 px-4 py-3 text-sm text-slate-700">
        {selectedDay === null ? (
          <p>日付を選択してください。</p>
        ) : (
          <p>
            選択中: {year}年{month + 1}月{selectedDay}日
          </p>
        )}
      </div>
      {selectedDay !== null && (
        <EventForm
          eventTitle={eventTitle}
          eventStartTime={eventStartTime}
          eventEndTime={eventEndTime}
          onTitleChange={setEventTitle}
          onStartTimeChange={setEventStartTime}
          onEndTimeChange={setEventEndTime}
          onAddEvent={addEvent}
        />
      )}
      <EventList
        events={selectedEvents}
        onDeleteEvent={deleteEvent}
      />
    </section>
  );
}