import { useState } from "react";

function Settings({ profile, updateProfile }) {

  const [form, setForm] = useState(profile);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(form);
    alert("Saved successfully ✅");
  };

  return (
    <div>

      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-sm"
      >

        <input
          className="w-full border p-2 mb-3 rounded"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          className="w-full border p-2 mb-3 rounded"
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <textarea
          className="w-full border p-2 mb-3 rounded"
          value={form.bio}
          onChange={(e) =>
            setForm({ ...form, bio: e.target.value })
          }
        />

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          Save Changes
        </button>

      </form>

    </div>
  );
}

export default Settings;