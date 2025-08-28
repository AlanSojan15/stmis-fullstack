import React, { useState } from 'react';
import Register from './pages/Register.jsx';
import Users from './pages/Users.jsx';

export default function App() {
  const [tab, setTab] = useState('register');
  return (
    <div className="min-h-screen">
      <header className="bg-green-700 text-red-500 p-4">
        <div className="max-w-5xl mx-auto flex justify-between">
          <h1 className="font-bold">STMIS </h1>
          <nav className="space-x-4">
            <button onClick={() => setTab('register')} className={`px-3 py-1 rounded ${tab==='register'?'bg-red-900':''}`}>Register</button>
            <button onClick={() => setTab('users')} className={`px-3 py-1 rounded ${tab==='users'?'bg-lime-900':''}`}>Users</button>
          </nav>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-6">
        {tab === 'register' ? <Register /> : <Users />}
      </main>
    </div>
  );
}
