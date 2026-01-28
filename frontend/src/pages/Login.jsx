import { useState } from 'react';
import { loginUser } from '../api';
export default function Login({ onLogin, goToRegister }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser(form);
    if (res.token) { localStorage.setItem('token', res.token); onLogin(res); }
    else setError(res.message || 'Login failed');
  };
  return (
    <div className="auth-box">
      <h2>Login</h2>
      {error && <p className="error">{error}</p>}
      <form onSubmit={handleSubmit}>
        <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
        <button type="submit">Login</button>
      </form>
      <p>No account? <span className="link" onClick={goToRegister}>Register</span></p>
    </div>
  );
}
