import { useState } from "react";

function Students({ students, addStudent }) {

  const [form, setForm] = useState({
    name: "",
    age: "",
    course: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.age || !form.course) return;

    addStudent(form);
    setForm({ name: "", age: "", course: "" });
  };

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">Student Records</h1>

      <div className="grid grid-cols-2 gap-6">

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-xl shadow-sm"
        >
          <h2 className="font-semibold mb-4">Add Student</h2>

          <input
            className="w-full border p-2 mb-3 rounded"
            placeholder="Full Name"
            value={form.name}
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            className="w-full border p-2 mb-3 rounded"
            placeholder="Age"
            value={form.age}
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />

          <input
            className="w-full border p-2 mb-3 rounded"
            placeholder="Course"
            value={form.course}
            onChange={(e) =>
              setForm({ ...form, course: e.target.value })
            }
          />

          <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
            Add Student
          </button>
        </form>

        {/* LIST */}
        <div className="bg-white p-6 rounded-xl shadow-sm">
          <h2 className="font-semibold mb-4">Current Students</h2>

          <table className="w-full">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Course</th>
              </tr>
            </thead>

            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.name}</td>
                  <td>{s.age}</td>
                  <td>{s.course}</td>
                </tr>
              ))}
            </tbody>
          </table>

        </div>

      </div>

    </div>
  );
}

export default Students;