import React, { useEffect, useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import TaskManager from './pages/TaskManager';

const AUTO_LOGOUT_TIME = 30 * 60 * 1000; // 30 minutes

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
  }, []);

  useEffect(() => {
    let timer;
    const resetTimer = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        logout();
        alert('You have been logged out due to inactivity.');
      }, AUTO_LOGOUT_TIME);
    };

    if (user) {
      window.addEventListener('mousemove', resetTimer);
      window.addEventListener('keydown', resetTimer);
      resetTimer();
    }

    return () => {
      window.removeEventListener('mousemove', resetTimer);
      window.removeEventListener('keydown', resetTimer);
      if (timer) clearTimeout(timer);
    };
  }, [user, logout]);

  return (
    <Router>
      <Routes>
        <Route path="/signup" element={<Signup setUser={setUser} />} />
        <Route path="/login" element={<Login setUser={setUser} />} />
        <Route path="/tasks" element={user ? <TaskManager user={user} logout={logout} /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to={user ? "/tasks" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
