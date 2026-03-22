function Dashboard({ students, courses }) {

  // 🔥 Dynamic Calculations
  const totalStudents = students.length;
  const activeCourses = courses.length;

  const newEnrollments = students.length; // simple logic for now
  const avgAttendance = students.length
    ? (90 + Math.random() * 5).toFixed(1) // fake dynamic
    : 0;

  return (
    <div>

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-500">
            Overview of your educational institution's key metrics.
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-4 gap-6 mb-6">

        {[
          {
            title: "Total Students",
            value: totalStudents,
            sub: "+12%"
          },
          {
            title: "Active Courses",
            value: activeCourses,
            sub: "+3"
          },
          {
            title: "New Enrollments",
            value: newEnrollments,
            sub: "+4%"
          },
          {
            title: "Average Attendance",
            value: `${avgAttendance}%`,
            sub: "-0.5%"
          },
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-xl shadow-sm">
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h2 className="text-2xl font-bold mt-2">{item.value}</h2>
            <p className="text-green-500 text-sm mt-1">{item.sub}</p>
          </div>
        ))}

      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-3 gap-6">

        {/* Chart */}
        <div className="col-span-2 bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold mb-4">Enrollment Overview</h2>

          <div className="flex items-end gap-3 h-40">
            {students.map((_, i) => (
              <div
                key={i}
                className="bg-blue-500 w-6 rounded"
                style={{ height: `${20 + i * 10}%` }}
              />
            ))}
          </div>
        </div>

        {/* Activity */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold mb-4">Recent Activity</h2>

          <div className="space-y-4 text-sm">
            {students.slice(0, 4).map((s, i) => (
              <p key={i}>{s.name} added</p>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}

export default Dashboard;