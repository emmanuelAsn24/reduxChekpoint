import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    tasks: [
        { id: 1, title: "Terminer le checkpoint en stylisant l'application", completed: true },
        { id: 2, title: "Envoyer le checkpoint sur github pour le rendre", completed: false },
        { id: 3, title: "Terminer ma formation en tant que développeur fullstack", completed: false }
    ],
    filter: "all"
};

const TaskSlice = createSlice({
    name: "task",
    initialState,
    reducers: {
        addTask: (state, action) => {
            const { title } = action.payload;
            state.tasks.push({
                id: nanoid(),
                title: title.trim(),
                completed: false
            });
        },
        deleteTask: (state, action) => {
            state.tasks = state.tasks.filter((task) => task.id !== action.payload);
        },
        updateTask: (state, action) => {
            const { id, title } = action.payload;
            const existingTask = state.tasks.find((task) => task.id === id);
            if (existingTask) {
                existingTask.title = title.trim();
            }
        },
        toggleTask: (state, action) => {
            const task = state.tasks.find((item) => item.id === action.payload);
            if (task) {
                task.completed = !task.completed;
            }
        },
        changeFilter: (state, action) => {
            state.filter = action.payload;
        }
    }
});

export const { addTask, deleteTask, updateTask, toggleTask, changeFilter } = TaskSlice.actions;
export default TaskSlice.reducer;
