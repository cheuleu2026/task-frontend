import { useState } from 'react';

function TaskItem({ task, onToggle, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitre, setEditTitre] = useState(task.titre);
  const [editDate, setEditDate] = useState(task.datePrevue);
  const [editHeure, setEditHeure] = useState(task.heurePrevue);

  const handleSave = () => {
    onUpdate(task.id, {
      ...task,
      titre: editTitre,
      datePrevue: editDate,
      heurePrevue: editHeure
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitre(task.titre);
    setEditDate(task.datePrevue);
    setEditHeure(task.heurePrevue);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="task-item editing">
        <div className="task-info">
          <input
            type="text"
            value={editTitre}
            onChange={(e) => setEditTitre(e.target.value)}
          />
          <div className="edit-row">
            <input
              type="date"
              value={editDate}
              onChange={(e) => setEditDate(e.target.value)}
            />
            <input
              type="time"
              step="1"
              value={editHeure}
              onChange={(e) => setEditHeure(e.target.value)}
            />
          </div>
        </div>
        <div className="task-actions">
          <button onClick={handleSave} className="btn-save">Enregistrer</button>
          <button onClick={handleCancel} className="btn-cancel">Annuler</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`task-item ${task.status === 'TERMINEE' ? 'completed' : ''}`}>
      <div className="task-info">
        <h3>{task.titre}</h3>
        <p className="task-date">
          Date : {task.datePrevue} - Heure : {task.heurePrevue}
        </p>
        <span className={`badge ${task.status === 'TERMINEE' ? 'badge-done' : 'badge-todo'}`}>
          {task.status === 'TERMINEE' ? 'Terminee' : 'A faire'}
        </span>
      </div>
      <div className="task-actions">
        <button onClick={() => onToggle(task)} className="btn-toggle">
          {task.status === 'TERMINEE' ? 'Recommencer' : 'Terminer'}
        </button>
        <button onClick={() => setIsEditing(true)} className="btn-edit-mode">
          Modifier
        </button>
        <button onClick={() => onDelete(task.id)} className="btn-delete">
          Supprimer
        </button>
      </div>
    </div>
  );
}

export default TaskItem;