import { useState } from "react";

function StudentForm({ addStudent }) {
  const [form, setForm] = useState({
    name: "",
    age: "",
    course: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.course) return;

    addStudent(form);
    setForm({ name: "", age: "", course: "" });
  };

  return (
    <form className="relative mb-8 p-[1px] rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">

      <div className="p-6 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 shadow-xl">

        <h2 className="text-xl font-semibold text-white mb-5 tracking-wide">
          ✨ Add New Student
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          <input
            type="text"
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            className="p-3 rounded-xl bg-white/10 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-purple-400 transition"
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={form.age}
            onChange={handleChange}
            className="p-3 rounded-xl bg-white/10 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-purple-400"
          />

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={form.course}
            onChange={handleChange}
            className="p-3 rounded-xl bg-white/10 text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-purple-400"
          />
        </div>

        <button
          onClick={handleSubmit}
          className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold hover:scale-[1.02] hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-300"
        >
          ➕ Add Student
        </button>

      </div>
    </form>
  );
}

export default StudentForm;