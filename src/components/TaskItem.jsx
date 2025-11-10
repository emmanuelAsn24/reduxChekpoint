import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask, toggleTask, updateTask } from '../Redux/slices/TaskSlice';

function TaskItem({ task }) {
    const dispatch = useDispatch();
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const inputRef = useRef(null);

    useEffect(() => {
        setTitle(task.title);
    }, [task.title]);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleSubmit = () => {
        const trimmedTitle = title.trim();
        if (!trimmedTitle) {
            setTitle(task.title);
            setIsEditing(false);
            return;
        }
        dispatch(updateTask({ id: task.id, title: trimmedTitle }));
        setIsEditing(false);
    };

    return (
        <li className={`task-item${task.completed ? ' task-item--completed' : ''}`}>
            <div className="task-item-main">
                <button
                    type="button"
                    className={`task-toggle${task.completed ? ' task-toggle--active' : ''}`}
                    onClick={() => dispatch(toggleTask(task.id))}
                    aria-label={task.completed ? 'Marquer comme active' : 'Marquer comme terminée'}
                />

                {isEditing ? (
                    <input
                        className="task-item-input"
                        type="text"
                        ref={inputRef}
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter') {
                                handleSubmit();
                            }
                            if (event.key === 'Escape') {
                                setTitle(task.title);
                                setIsEditing(false);
                            }
                        }}
                        onBlur={handleSubmit}
                    />
                ) : (
                    <span className="task-item-title">{task.title}</span>
                )}
            </div>

            <div className="task-item-actions">
                {isEditing ? (
                    <button type="button" className="btn-ghost" onClick={handleSubmit}>
                        Enregistrer
                    </button>
                ) : (
                    <button type="button" className="btn-ghost" onClick={() => setIsEditing(true)}>
                        Modifier
                    </button>
                )}
                <button type="button" className="btn-danger" onClick={() => dispatch(deleteTask(task.id))}>
                    Supprimer
                </button>
            </div>
        </li>
    );
}

export default TaskItem;
