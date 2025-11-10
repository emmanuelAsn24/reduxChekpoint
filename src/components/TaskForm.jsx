import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../Redux/slices/TaskSlice';

function TaskForm({ onCancel }) {
    const dispatch = useDispatch();
    const [taskTitle, setTaskTitle] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        const trimmedTitle = taskTitle.trim();
        if (!trimmedTitle) {
            return;
        }
        dispatch(addTask({ title: trimmedTitle }));
        setTaskTitle('');
        if (onCancel) {
            onCancel();
        }
    };

    const handleCancel = () => {
        setTaskTitle('');
        if (onCancel) {
            onCancel();
        }
    };

    return (
        <div className="task-form-card">
            <h2 className="task-form-title">Ajouter une nouvelle tâche</h2>
            <form onSubmit={handleSubmit} className="task-form">
                <div className="task-form-field">
                    <label htmlFor="taskTitle">Titre de la tâche</label>
                    <input
                        id="taskTitle"
                        name="taskTitle"
                        type="text"
                        value={taskTitle}
                        onChange={(event) => setTaskTitle(event.target.value)}
                        placeholder="Ex: Préparer la réunion de lundi"
                        autoFocus
                    />
                </div>
                <div className="task-form-actions">
                    <button type="submit" className="btn-primary">Ajouter</button>
                    <button type="button" className="btn-secondary" onClick={handleCancel}>
                        Annuler
                    </button>
                </div>
            </form>
        </div>
    );
}

export default TaskForm;
