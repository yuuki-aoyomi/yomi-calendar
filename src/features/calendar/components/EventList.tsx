import type { CalendarEvent } from "../types"

type EventListProps = {
  events: CalendarEvent[]
  onDeleteEvent: (index: number) => void
}

export function EventList({ events, onDeleteEvent }: EventListProps) {
  return (
    <ul className="mt-3 space-y-1">
      {events.map((event, index) => (
        <li
          key={event.id}
          className="flex items-center justify-between rounded bg-slate-50 px-3 py-2 text-sm"
        >
          <span>
            {event.startTime && (
              <span className="mr-2 text-slate-500">
                {`${event.startTime} ~ `}
                {event.endTime && `${event.endTime}`}
              </span>
            )}
            {event.title}
          </span>

          <button
            type="button"
            onClick={() => onDeleteEvent(index)}
            className="text-xs text-red-600"
          >
            削除
          </button>
        </li>
      ))}
    </ul>
  )
}