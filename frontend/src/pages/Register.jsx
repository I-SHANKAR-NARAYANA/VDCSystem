import { useState } from 'react';
import { registerUser } from '../api';
export default function Register({ onRegistered }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [msg, setMsg] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser(form);
    if (res.userId) { setMsg('Registered Please login.'); setTimeout(onRegistered, 1200); }
    else setMsg(res.message || 'Registration failed');
  };
  return (
    <div className="auth-box">
      <h2>Register</h2>
      {msg && <p>{msg}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Register</button>
      </form>
      <p>Have an account? <span className="link" onClick={onRegistered}>Login</span></p>
    </div>
  );
}
