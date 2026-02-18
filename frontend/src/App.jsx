import { useState } from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import './styles.css';
export default function App() {
  const [page, setPage] = useState(localStorage.getItem('token') ? 'dashboard' : 'login');
  const [user, setUser] = useState({ name: 'User' });
  const handleLogin = (res) => { setUser({ name: res.name, role: res.role }); setPage('dashboard'); };
  const handleLogout = () => { localStorage.removeItem('token'); setPage('login'); };
  if (page === 'register') return <Register onRegistered={() => setPage('login')} />;
  if (page === 'dashboard') return <Dashboard user={user} onLogout={handleLogout} />;
  return <Login onLogin={handleLogin} goToRegister={() => setPage('register')} />;
}
