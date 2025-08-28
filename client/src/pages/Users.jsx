import React, { useEffect, useState } from "react";
import { API_BASE } from "../api";

export default function Users() {
  const [list, setList] = useState([]);
  const [editing, setEditing] = useState(null);
  const [file, setFile] = useState(null);

  async function load() {
    try {
      const res = await fetch(`${API_BASE}/users`);
      const data = await res.json();
      setList(data);
    } catch (err) {
      console.error("Failed to load users:", err);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function remove(id) {
    if (!confirm("Delete user #" + id + "?")) return;
    await fetch(`${API_BASE}/users/${id}`, { method: "DELETE" });
    load();
  }

  async function saveEdit(e) {
    e.preventDefault();
    const fd = new FormData();
    if (editing.name) fd.append("name", editing.name);
    if (editing.email) fd.append("email", editing.email);
    if (editing.phone) fd.append("phone", editing.phone);
    if (file) fd.append("avatar", file);

    await fetch(`${API_BASE}/users/${editing.id}`, {
      method: "PUT",
      body: fd,
    });

    setEditing(null);
    setFile(null);
    load();
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Registered Users</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((u) => (
          <div key={u.id} className="bg-white rounded shadow p-4">
            <div className="flex items-center gap-3">
              <img
                src={
                  u.avatar_path
                    ? `http://localhost:4000${u.avatar_path}`
                    : "https://via.placeholder.com/80"
                }
                alt=""
                className="w-16 h-16 object-cover rounded-full border"
              />
              <div>
                <h3 className="font-bold">{u.name}</h3>
                <p className="text-sm text-gray-600">{u.email}</p>
                <p className="text-sm text-gray-600">{u.phone || "-"}</p>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                className="px-3 py-1 rounded bg-amber-500 text-white"
                onClick={() => setEditing(u)}
              >
                Edit
              </button>
              <button
                className="px-3 py-1 rounded bg-red-600 text-white"
                onClick={() => remove(u.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <form
            onSubmit={saveEdit}
            className="bg-white p-6 rounded shadow w-full max-w-md"
          >
            <h3 className="font-bold mb-3">Edit User #{editing.id}</h3>
            <input
              className="border p-2 rounded w-full mb-2"
              value={editing.name || ""}
              onChange={(e) =>
                setEditing({ ...editing, name: e.target.value })
              }
            />
            <input
              className="border p-2 rounded w-full mb-2"
              value={editing.email || ""}
              onChange={(e) =>
                setEditing({ ...editing, email: e.target.value })
              }
            />
            <input
              className="border p-2 rounded w-full mb-2"
              value={editing.phone || ""}
              onChange={(e) =>
                setEditing({ ...editing, phone: e.target.value })
              }
            />
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setFile(e.target.files[0])}
              className="mb-3"
            />
            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="border px-3 py-1 rounded"
              >
                Cancel
              </button>
              <button className="bg-blue-600 text-white px-3 py-1 rounded">
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
