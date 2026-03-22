import { useState } from "react";

function Courses({ courses, addCourse }) {

  const [form, setForm] = useState({
    name: "",
    dept: "",
    duration: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.dept || !form.duration) return;

    addCourse(form);
    setForm({ name: "", dept: "", duration: "" });
  };

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">Course Management</h1>

      <div className="grid grid-cols-2 gap-6">

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-sm"
        >
          <h2 className="font-semibold mb-4">Add Course</h2>

          <input
            className="w-full border p-2 mb-3 rounded"
            placeholder="Course Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            className="w-full border p-2 mb-3 rounded"
            placeholder="Department"
            value={form.dept}
            onChange={(e) =>
              setForm({ ...form, dept: e.target.value })
            }
          />

          <input
            className="w-full border p-2 mb-3 rounded"
            placeholder="Duration"
            value={form.duration}
            onChange={(e) =>
              setForm({ ...form, duration: e.target.value })
            }
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
            Add Course
          </button>
        </form>

        {/* LIST */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold mb-4">Current Courses</h2>

          {courses.map((c) => (
            <div key={c.id} className="border-b py-2">
              {c.name} - {c.dept}
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Courses;