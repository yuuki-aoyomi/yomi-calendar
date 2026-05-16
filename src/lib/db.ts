import Dexie, { type Table } from "dexie";
import type { CalendarEvent } from "../features/calendar/types";

class YomiCalendarDatabase extends Dexie {
  events!: Table<CalendarEvent, string>

  constructor() {
    super("yomi-calendar")

    this.version(1).stores({
      events: "id, dateKey, createdAt",
    })
  }
}

export const db = new YomiCalendarDatabase()