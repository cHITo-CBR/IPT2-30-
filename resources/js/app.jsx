import './bootstrap';
import React, { useState } from 'react';
import ReactDOM from 'react-dom';
import axios from 'axios';
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import 'chart.js/auto';
import { Bar, Doughnut } from 'react-chartjs-2';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axios.post('/login', { username, password });
      window.location.href = '/home';
    } catch (err) {
      const msg = err?.response?.data?.message || 'Invalid credentials.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-card-header">
          <div className="logo-circle">SFMS</div>
          <h2>SFMS Management System</h2>
          <p className="subtitle">Student & Faculty Management</p>
        </div>
        <div className="login-card-body">
          <form onSubmit={handleSubmit}>
            <label className="input-label">Username</label>
            <input
              type="text"
              className="input"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoFocus
            />

            <label className="input-label">Password</label>
            <input
              type="password"
              className="input"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {error && <div className="alert-error">{error}</div>}

            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
          <div className="demo-box">
            <strong>Demo Accounts:</strong>
            <div>Admin: admin / admin123</div>
            <div>Faculty: faculty / faculty123</div>
            <div>Student: student / student123</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------- Admin UI ----------------------
const Sidebar = ({ onLogout }) => (
  <aside className="sidebar">
    <div className="brand">
      <div className="brand-logo">SFMS</div>
      <div className="brand-name">Profile System</div>
    </div>
    <nav className="menu">
      <NavLink end to="/" className={({ isActive }) => `menu-item${isActive ? ' active' : ''}`}>Dashboard</NavLink>
      <NavLink to="/faculty" className={({ isActive }) => `menu-item${isActive ? ' active' : ''}`}>Faculty</NavLink>
      <NavLink to="/students" className={({ isActive }) => `menu-item${isActive ? ' active' : ''}`}>Students</NavLink>
      <NavLink to="/reports" className={({ isActive }) => `menu-item${isActive ? ' active' : ''}`}>Reports</NavLink>
      <NavLink to="/settings" className={({ isActive }) => `menu-item${isActive ? ' active' : ''}`}>Settings</NavLink>
      <NavLink to="/profile" className={({ isActive }) => `menu-item${isActive ? ' active' : ''}`}>My Profile</NavLink>
      <button className="menu-item logout" onClick={onLogout}>Logout</button>
    </nav>
  </aside>
);

const Topbar = () => (
  <header className="topbar">
    <div className="page-title">Dashboard</div>
    <div className="actions">
      <button className="btn btn--primary">Add Student</button>
      <button className="btn btn--outline">Add Faculty</button>
      <button className="btn btn--outline">Reports</button>
      <div className="user-box">Welcome, Admin</div>
    </div>
  </header>
);

const MetricCard = ({ label, value, change }) => (
  <div className="metric-card">
    <div className="metric-value">{value}</div>
    <div className="metric-label">{label}</div>
    {change && <div className="metric-change">{change}</div>}
  </div>
);

const DashboardPage = () => {
  const studentsByCourse = {
    labels: ['BSIT', 'BSCS', 'BSIE', 'BSBA', 'BSA'],
    datasets: [{ label: 'Number of Students', data: [320, 280, 150, 200, 180], backgroundColor: '#7c9df1' }]
  };
  const facultyByDept = {
    labels: ['Computer Science', 'Engineering', 'Business', 'Arts', 'Science'],
    datasets: [{ data: [35, 22, 27, 15, 18], backgroundColor: ['#ff7aa2','#6fe3c1','#ffd166','#7ea6ff','#c38fff'] }]
  };
  return (
    <div className="page">
      <div className="welcome-card">Welcome back, Admin. Here's what's happening in your campus today</div>
      <div className="metrics">
        <MetricCard label="Total Students" value="1,250" change="+2.1% vs last term" />
        <MetricCard label="Total Faculty" value="85" change="+1.3% new hires" />
        <MetricCard label="Active Courses" value="12" change="— No change" />
        <MetricCard label="Departments" value="8" change="• 1 inactive" />
      </div>
      <div className="grid-2">
        <div className="card chart-card">
          <div className="card-title">Students by Course</div>
          <Bar data={studentsByCourse} options={{ maintainAspectRatio: false }} />
        </div>
        <div className="card chart-card">
          <div className="card-title">Faculty by Department</div>
          <Doughnut data={facultyByDept} options={{ maintainAspectRatio: false, cutout: '60%' }} />
        </div>
      </div>
    </div>
  );
};

const Placeholder = ({ title }) => (
  <div className="page">
    <div className="card"><div className="card-title">{title}</div><div style={{padding:16}}>Coming soon...</div></div>
  </div>
);

const AdminShell = () => {
  const navigate = useNavigate();
  const onLogout = async () => {
    try { await axios.post('/logout'); window.location.href = '/login'; } catch (e) {}
  };
  return (
    <div className="admin-app">
      <Sidebar onLogout={onLogout} />
      <div className="main">
        <Topbar />
        <Routes>
          <Route index element={<DashboardPage />} />
          <Route path="faculty" element={<Placeholder title="Faculty Management" />} />
          <Route path="students" element={<Placeholder title="Student Management" />} />
          <Route path="reports" element={<Placeholder title="Reports & Analytics" />} />
          <Route path="settings" element={<Placeholder title="System Settings" />} />
          <Route path="profile" element={<Placeholder title="My Profile" />} />
        </Routes>
      </div>
    </div>
  );
};

function AdminApp() {
  return (
    <BrowserRouter basename="/home">
      <AdminShell />
    </BrowserRouter>
  );
}

const loginMount = document.getElementById('login-root');
if (loginMount) {
  ReactDOM.render(<Login />, loginMount);
}
const adminMount = document.getElementById('admin-root');
if (adminMount) {
  ReactDOM.render(<AdminApp />, adminMount);
}
