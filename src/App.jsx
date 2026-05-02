import React, { useState } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Design Database Schema', status: 'todo' },
    { id: 2, title: 'Implement Authentication', status: 'todo' },
    { id: 3, title: 'Setup CI/CD Pipeline', status: 'in-progress' },
    { id: 4, title: 'Create Dashboard UI', status: 'in-progress' },
    { id: 5, title: 'Write Unit Tests', status: 'review' },
    { id: 6, title: 'Project Kickoff', status: 'done' },
  ]);

  const updateStatus = (id, newStatus) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, status: newStatus } : task));
  };

  const columns = [
    { id: 'todo', title: 'To Do' },
    { id: 'in-progress', title: 'In Progress' },
    { id: 'review', title: 'Review' },
    { id: 'done', title: 'Done' }
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="logo">Zyntra</div>
        <nav className="nav-menu">
          <a href="#" className="nav-item active">Dashboard</a>
          <a href="#" className="nav-item">Projects</a>
          <a href="#" className="nav-item">Team Chat</a>
          <a href="#" className="nav-item">Settings</a>
        </nav>
        <div className="team-section">
          <h3>Online Team</h3>
          <div className="team-member"><span className="status online"></span> Alice W.</div>
          <div className="team-member"><span className="status online"></span> Bob D.</div>
          <div className="team-member"><span className="status offline"></span> Charlie P.</div>
        </div>
      </aside>

      <main className="main-content">
        <header className="top-header">
          <h1>Project Alpha Workflow</h1>
          <div className="user-profile">
            <span>DR</span>
          </div>
        </header>

        <div className="kanban-board">
          {columns.map(col => (
            <div key={col.id} className="kanban-column">
              <h2>{col.title} <span className="task-count">{tasks.filter(t => t.status === col.id).length}</span></h2>
              <div className="task-list">
                {tasks.filter(t => t.status === col.id).map(task => (
                  <div key={task.id} className="task-card">
                    <p className="task-title">{task.title}</p>
                    <div className="task-actions">
                      {col.id !== 'todo' && <button onClick={() => updateStatus(task.id, 'todo')}>⏪</button>}
                      {col.id !== 'in-progress' && <button onClick={() => updateStatus(task.id, 'in-progress')}>▶️</button>}
                      {col.id !== 'review' && <button onClick={() => updateStatus(task.id, 'review')}>👀</button>}
                      {col.id !== 'done' && <button onClick={() => updateStatus(task.id, 'done')}>✅</button>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
