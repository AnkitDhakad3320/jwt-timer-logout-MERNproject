import React, { useEffect, useState } from 'react';
import axios from 'axios';

function TaskManager({ user, logout }) {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({ title: '', description: '' });

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/tasks', {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/tasks', newTask, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks([...tasks, res.data]);
      setNewTask({ title: '', description: '' });
    } catch (error) {
      console.error(error);
    }
  };

  const handleUpdateTask = async (id, updatedTask) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${id}`, updatedTask, {
        headers: { Authorization: `Bearer ${user.token}` }
      });
      setTasks(tasks.map(task => task._id === id ? res.data : task));
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Welcome, {user.username}</h2>
      <button onClick={logout}>Logout</button>
      <h3>Your Tasks</h3>
      <form onSubmit={handleCreateTask}>
        <input
          type="text"
          placeholder="Task Title"
          value={newTask.title}
          onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          required
        />
        <textarea
          placeholder="Task Description"
          value={newTask.description}
          onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
        />
        <button type="submit">Add Task</button>
      </form>
      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <input
              type="checkbox"
              checked={task.completed}
              onChange={(e) => handleUpdateTask(task._id, { ...task, completed: e.target.checked })}
            />
            Completed
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskManager;
