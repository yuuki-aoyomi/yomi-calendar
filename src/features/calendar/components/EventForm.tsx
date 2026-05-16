type EventFormProps = {
  eventTitle: string
  eventStartTime: string
  eventEndTime: string
  onTitleChange: (value: string) => void
  onStartTimeChange: (value: string) => void
  onEndTimeChange: (value: string) => void
  onAddEvent: () => void
}

export function EventForm({
  eventTitle,
  eventStartTime,
  eventEndTime,
  onTitleChange,
  onStartTimeChange,
  onEndTimeChange,
  onAddEvent,
}: EventFormProps) {
  return (
    <div className="mt-3 flex gap-2">
      <input
        value={eventTitle}
        onChange={(event) => onTitleChange(event.target.value)}
        placeholder="予定タイトル"
        className="flex-1 rounded border border-slate-300 px-3 py-2 text-sm"
      />
      <input
        type="time"
        value={eventStartTime}
        onChange={(event) => onStartTimeChange(event.target.value)}
        className="rounded border border-slate-300 px-3 py-2 text-sm"
      />
      <input
        type="time"
        value={eventEndTime}
        onChange={(event) => onEndTimeChange(event.target.value)}
        className="rounded border border-slate-300 px-3 py-2 text-sm"
      />
      <button
        type="button"
        onClick={onAddEvent}
        className="rounded bg-slate-900 px-4 py-2 text-sm font-medium text-white"
      >
        追加
      </button>
    </div>
  )
}