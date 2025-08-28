import React, { useState } from 'react';
import { API_BASE } from '../api';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [avatar, setAvatar] = useState(null);
  const [msg, setMsg] = useState('');

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('email', form.email);
    fd.append('phone', form.phone);
    if (avatar) fd.append('avatar', avatar);

    try {
      const res = await fetch(`${API_BASE}/users`, { method: 'POST', body: fd });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed');
      }
      const data = await res.json();
      setMsg(`Registered: #${data.id} ${data.name}`);
      setForm({ name:'', email:'', phone:'' });
      setAvatar(null);
    } catch (err) {
      setMsg(err.message);
    }
    setTimeout(()=>setMsg(''), 3000);
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">Register Player / Staff</h2>
      <form onSubmit={submit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input className="border p-2 rounded" name="name" placeholder="Name" value={form.name} onChange={onChange} required />
        <input className="border p-2 rounded" name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
        <input className="border p-2 rounded" name="phone" placeholder="Phone" value={form.phone} onChange={onChange} />
        <input className="border p-2 rounded file:mr-2 file:py-2 file:px-4 file:rounded file:border-0 file:bg-blue-50 file:text-blue-700"
               type="file" accept="image/*" onChange={e=>setAvatar(e.target.files[0])} />
        <div className="md:col-span-2">
          <button className="bg-lime-600 text-white px-4 py-2 rounded">Submit</button>
        </div>
      </form>
      {msg && <p className="mt-3 text-sm text-green-700">{msg}</p>}
    </div>
  );
}
