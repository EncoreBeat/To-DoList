import { useState } from "react";
import "./styles/main.scss";

const Todo = () => {
    const [task, setTask] = useState("");
    const [tasks, setTasks] = useState([]);

    const handleChange = (e) => {
        setTask(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (task.trim() === "") return;

        setTasks([...tasks, task]);
        setTask("");
    };

    const handleDelete = (indexToDelete) => {
        setTasks(tasks.filter((_, index) => index !== indexToDelete));
    };

    return (
        <div className="todo">

            <h2>To-Do List</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" value={task} onChange={handleChange} placeholder="Enter a task..." />
                <button type="submit">Add</button>
            </form>

            <ul>
                {tasks.map((t, index) => (
                    <li key={index}>{t}<button onClick={() => handleDelete(index)}>Delete</button></li>))}
            </ul>
        </div>
    );
};

export default Todo;