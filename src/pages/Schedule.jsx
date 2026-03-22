function Schedule() {
  const schedule = [
    { day: "Monday", classes: [{ time: "9:00 AM", course: "CS101", room: "A101" }, { time: "11:00 AM", course: "MATH302", room: "B205" }] },
    { day: "Tuesday", classes: [{ time: "10:00 AM", course: "ENG201", room: "C301" }, { time: "2:00 PM", course: "PHY401", room: "D402" }] },
    { day: "Wednesday", classes: [{ time: "9:00 AM", course: "CS101", room: "A101" }, { time: "1:00 PM", course: "MATH302", room: "B205" }] },
    { day: "Thursday", classes: [{ time: "10:00 AM", course: "ENG201", room: "C301" }, { time: "3:00 PM", course: "PHY401", room: "D402" }] },
    { day: "Friday", classes: [{ time: "9:00 AM", course: "CS101", room: "A101" }, { time: "2:00 PM", course: "MATH302", room: "B205" }] },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">📅 Class Schedule</h1>
      <p className="text-white/60 mb-8">View the weekly class timetable</p>

      <div className="space-y-4">
        {schedule.map((day, idx) => (
          <div key={idx} className="relative p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
            <div className="p-6 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-lg">
              <h2 className="text-xl font-bold text-white mb-4">{day.day}</h2>
              <div className="space-y-2">
                {day.classes.map((cls, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/10">
                    <div>
                      <p className="text-white font-semibold">{cls.course}</p>
                      <p className="text-white/60 text-sm">Room {cls.room}</p>
                    </div>
                    <span className="text-white/80 font-mono">{cls.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Schedule;