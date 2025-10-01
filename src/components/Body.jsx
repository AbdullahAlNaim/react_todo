import React, { useState } from "react";
import "./body.css";

function Body() {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");

    const handleAddTask = (e) => {
        e.preventDefault();
        if (input.trim() === "") return;
        setTasks([
            ...tasks,
            { id: Date.now(), text: input.trim(), completed: false }
        ]);
        setInput("");
    };

    const handleToggleComplete = (id) => {
        setTasks(tasks.map(task =>
            task.id === id ? { ...task, completed: !task.completed } : task
        ));
    };

    const handleDeleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

	return (
		<div className="body-container">
			<form className="task-form" onSubmit={handleAddTask}>
				<input
					className="task-input"
					type="text"
					value={input}
					onChange={e => setInput(e.target.value)}
					placeholder="Add a new task"
				/>
				<button className="task-submit" type="submit">Create</button>
			</form>
			<ul className="task-list">
				{tasks.map(task => (
					<li className="task-item" key={task.id}>
						<span className={`task-text ${task.completed ? "completed" : ""}`}>
							{task.text}
						</span>
						<button
							className="task-action task-complete"
							onClick={() => handleToggleComplete(task.id)}
							aria-label="Mark as completed"
						>
							✔️
						</button>
						<button
							className="task-action task-delete"
							onClick={() => handleDeleteTask(task.id)}
							aria-label="Delete task"
						>
							❌
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

export default Body;