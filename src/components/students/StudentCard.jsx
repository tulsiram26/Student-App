function StudentCard({ student, deleteStudent }) {
  return (
    <div className="relative p-[1px] rounded-2xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 hover:scale-[1.02] transition">

      {/* Inner Card */}
      <div className="flex justify-between items-center p-5 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-lg">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          {/* Avatar */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-md">
            {student.name.charAt(0).toUpperCase()}
          </div>

          {/* Info */}
          <div>
            <h3 className="text-lg font-semibold text-white tracking-wide">
              {student.name}
            </h3>

            <div className="flex gap-3 mt-1 text-sm text-white/70">
              <span>🎂 {student.age}</span>
              <span>📚 {student.course}</span>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <button
          onClick={() => deleteStudent(student.id)}
          className="px-4 py-2 rounded-lg bg-red-500/80 text-white hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/30 transition-all duration-300"
        >
          Delete
        </button>

      </div>
    </div>
  );
}

export default StudentCard;