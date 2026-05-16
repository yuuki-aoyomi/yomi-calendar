import { MonthCalendar } from "./features/calendar/components"
import { useState } from "react"

function App() {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1))

  const goToPreviousMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    )
  }

  const goToNextMonth = () => {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    )
  }
  
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8 text-slate-900">
      <h1 className="text-3xl font-bold">Yomi Calendar</h1>
      <p className="mt-2 text-slate-600">
        ～カレンダーアプリの作成～
      </p>
      <MonthCalendar
        currentDate={currentDate}
        onPreviousMonth={goToPreviousMonth}
        onNextMonth={goToNextMonth}
      />
    </main>
  )
}

export default App