import { useState, useEffect } from 'react';
import './App.css';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('TOUTES');
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchTasks();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();

      const year = now.getFullYear();
      const month = String(now.getMonth() + 1).padStart(2, '0');
      const day = String(now.getDate()).padStart(2, '0');
      const localDateStr = `${year}-${month}-${day}`;

      const hours = String(now.getHours()).padStart(2, '0');
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = String(now.getSeconds()).padStart(2, '0');
      const localTimeStr = `${hours}:${minutes}:${seconds}`;

tasks.forEach((task) => {
  if (
    task.status === 'A_FAIRE' &&
    task.datePrevue === localDateStr &&
    task.heurePrevue === localTimeStr
  ) {
    // 1. On joue le son EN PREMIER avant tout le reste
    const audio = new Audio('/alarm.mp3');
    audio.play().catch((err) => console.warn('Erreur son :', err));

    // 2. On affiche une notification dans l'application (plus d'alert qui bloque)
    setNotification(`Il est l'heure de faire : "${task.titre}"`);

    // 3. La notification disparait automatiquement apres 10 secondes
    setTimeout(() => setNotification(null), 10000);
  }
});
    }, 1000);

    return () => clearInterval(timer);
  }, [tasks]);

  const fetchTasks = async () => {
    try {
      const response = await fetch('https://task-backend1-production.up.railway.app');
      if (response.ok) {
        const data = await response.json();
        setTasks(data);
      }
    } catch (error) {
      console.error('Erreur backend :', error);
    }
  };

  const handleAddTask = async (newTaskData) => {
    try {
      const response = await fetch('https://task-backend1-production.up.railway.app', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newTaskData, status: 'A_FAIRE' })
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout :", error);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      const response = await fetch(`https://task-backend1-production.up.railway.app/api/tasks/${id}`, {
        method: 'DELETE'
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error('Erreur de suppression :', error);
    }
  };

  const handleToggleTaskStatus = async (task) => {
    const updatedTask = {
      ...task,
      status: task.status === 'A_FAIRE' ? 'TERMINEE' : 'A_FAIRE'
    };
    try {
      const response = await fetch(`https://task-backend1-production.up.railway.app/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask)
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error('Erreur de mise a jour :', error);
    }
  };

  const handleUpdateTask = async (id, updatedTask) => {
    try {
      const response = await fetch(`https://task-backend1-production.up.railway.app/api/tasks/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedTask)
      });
      if (response.ok) {
        fetchTasks();
      }
    } catch (error) {
      console.error('Erreur lors de la modification :', error);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'A_FAIRE') return task.status === 'A_FAIRE';
    if (filter === 'TERMINEE') return task.status === 'TERMINEE';
    return true;
  });

  const totalCount = tasks.length;
  const activeCount = tasks.filter((t) => t.status === 'A_FAIRE').length;
  const completedCount = tasks.filter((t) => t.status === 'TERMINEE').length;

  return (
    <div className="app-container">
      <h1>Gestionnaire de Taches</h1>
      {notification && (
        <div className="alarm-notification">
          <strong>ALARME</strong>
          <p>{notification}</p>
          <button onClick={() => setNotification(null)}>Fermer</button>
        </div>
      )}

      <TaskForm onAddTask={handleAddTask} />

      <FilterBar
        currentFilter={filter}
        onFilterChange={setFilter}
        totalCount={totalCount}
        activeCount={activeCount}
        completedCount={completedCount}
      />

      <TaskList
        tasks={filteredTasks}
        onToggle={handleToggleTaskStatus}
        onDelete={handleDeleteTask}
        onUpdate={handleUpdateTask}
      />
    </div>
  );
}

export default App;