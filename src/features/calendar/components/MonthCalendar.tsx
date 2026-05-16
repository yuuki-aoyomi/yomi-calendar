const weekDays=["日","月","火","水","木","金","土"];

export default function MonthCalendar(){
    return (
        <section className="mt-6 rounded-lg border border-slate-200 bg-white">
            <div className="border-b border-slate-200 px-4 py-3">
                <h2 className="text-xl font-semibold">2026年5月</h2>
            </div>

            <div className="grid grid-cols-7 bg-slate-100 text-center text-sm font-medium text-slate-600">
                {weekDays.map((day)=>(
                    <div key={day} className="py-2">
                        {day}
                    </div>
                ))}
            </div>
        </section>
    );
}