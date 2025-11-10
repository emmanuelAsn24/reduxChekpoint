import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { changeFilter } from '../Redux/slices/TaskSlice';

const TaskFilter = () => {
    const dispatch = useDispatch();
    const filter = useSelector((state) => state.task.filter);

    const filters = [
        { label: 'Toutes', value: 'all' },
        { label: 'Actives', value: 'active' },
        { label: 'Terminées', value: 'completed' }
    ];

    return (
        <div className="task-filter">
            {filters.map(({ label, value }) => (
                <button
                    key={value}
                    type="button"
                    className={`filter-button${filter === value ? ' filter-button--active' : ''}`}
                    onClick={() => dispatch(changeFilter(value))}
                >
                    {label}
                </button>
            ))}
        </div>
    );
};

export default TaskFilter;
