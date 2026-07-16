import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [titre, setTitre] = useState('');
  const [datePrevue, setDatePrevue] = useState('');
  const [heurePrevue, setHeurePrevue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTask({ titre, datePrevue, heurePrevue });
    setTitre('');
    setDatePrevue('');
    setHeurePrevue('');
  };

  return (
    <div className="task-card">
      <h2>Nouvelle Tache</h2>
      <form onSubmit={handleSubmit} className="task-form">
        <input
          type="text"
          placeholder="Que devez-vous faire ?"
          value={titre}
          onChange={(e) => setTitre(e.target.value)}
          required
        />
        <div className="form-row">
          <input
            type="date"
            value={datePrevue}
            onChange={(e) => setDatePrevue(e.target.value)}
            required
          />
          <input
            type="time"
            step="1"
            value={heurePrevue}
            onChange={(e) => setHeurePrevue(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn-add">Ajouter</button>
      </form>
    </div>
  );
}

export default TaskForm;