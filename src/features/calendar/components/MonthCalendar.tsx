import { useState } from "react";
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
  const [eventsByDate, setEventsByDate] = useState<Record<string, string[]>>({})
  const selectedEvents = selectedDateKey === null ? [] : eventsByDate[selectedDateKey] ?? []

  const addEvent = () => {
    if (selectedDateKey === null) {
      return
    }

    if (eventTitle.trim() === "") {
      return
    }

    setEventsByDate({
      ...eventsByDate,
      [selectedDateKey]: [...selectedEvents, eventTitle],
    })

    setEventTitle("")
  }

  const deleteEvent = (targetIndex: number) => {
    if (selectedDateKey === null) {
      return
    }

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
                  {dayEvents.slice(0, 2).map((event, index) => (
                    <div
                      key={`${event}-${index}`}
                      className="truncate rounded bg-slate-100 px-2 py-1 text-left text-xs text-slate-700"
                    >
                      {event}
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
        <div className="mt-3 flex gap-2">
          <input
            value={eventTitle}
            onChange={(event) => setEventTitle(event.target.value)}
            placeholder="予定タイトル"
            className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm"
          />
          <button
            type="button"
            onClick={addEvent}
            className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white"
          >
            追加
          </button>
        </div>
      )}
      <ul className="mt-3 space-y-1">
        {selectedEvents.map((event, index) => (
          <li
            key={`${event}-${index}`}
            className="flex items-center justify-between rounded bg-slate-50 px-3 py-2 text-sm"
          >
            <span>{event}</span>
            <button
              type="button"
              onClick={() => deleteEvent(index)}
              className="text-xs text-red-600"
            >
              削除
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}