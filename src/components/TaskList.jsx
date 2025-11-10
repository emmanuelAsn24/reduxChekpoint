import React, { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import TaskFilter from './TaskFilter';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import './TaskComponents.css';

function TaskList() {
    const tasks = useSelector((state) => state.task.tasks);
    const filter = useSelector((state) => state.task.filter);
    const [isFormVisible, setIsFormVisible] = useState(false);

    const completedCount = useMemo(() => tasks.filter((task) => task.completed).length, [tasks]);
    const activeCount = useMemo(() => tasks.filter((task) => !task.completed).length, [tasks]);

    const visibleTasks = useMemo(() => {
        switch (filter) {
            case 'active':
                return tasks.filter((task) => !task.completed);
            case 'completed':
                return tasks.filter((task) => task.completed);
            case 'all':
            default:
                return tasks;
        }
    }, [filter, tasks]);

    return (
        <section className="task-app">
            <header className="task-header">
                <h1>Ma liste de tâches</h1>
                <p>Organisez vos priorités, terminez vos projets et gardez l'esprit clair.</p>
            </header>

            <div className="task-toolbar">
                <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setIsFormVisible((current) => !current)}
                >
                    {isFormVisible ? 'Masquer le formulaire' : '+ Nouvelle tâche'}
                </button>
                <TaskFilter />
            </div>

            {isFormVisible && (
                <TaskForm onCancel={() => setIsFormVisible(false)} />
            )}

            <div className="task-summary">
                <span>{tasks.length} tâche{tasks.length > 1 ? 's' : ''}</span>
                <span>{completedCount} complétée{completedCount > 1 ? 's' : ''}</span>
                <span>{activeCount} restante{activeCount > 1 ? 's' : ''}</span>
            </div>

            <ul className="task-list">
                {visibleTasks.length === 0 ? (
                    <li className="task-empty">Aucune tâche pour ce filtre. Ajoutez-en une nouvelle !</li>
                ) : (
                    visibleTasks.map((task) => <TaskItem key={task.id} task={task} />)
                )}
            </ul>
        </section>
    );
}

export default TaskList;
