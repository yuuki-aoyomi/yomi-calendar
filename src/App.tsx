import { MonthCalendar } from "./src/features/calendar/compornents"

function App() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-8 text-slate-900">
      <h1 className="text-3xl font-bold">Yomi Calendar</h1>
      <p className="mt-2 text-slate-600">
        ～カレンダーアプリの作成～
      </p>
      <MonthCalendar />
    </main>
  )
}

export default App