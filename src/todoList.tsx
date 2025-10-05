import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { IoMdAddCircle } from 'react-icons/io';
import { FaEdit } from 'react-icons/fa';
import { HiTrash } from 'react-icons/hi2';
import { FiSave } from 'react-icons/fi';
import { MdOutlineCancel } from 'react-icons/md';

type Task = {
    text: string;
    completed: boolean;
}
type TodoListType = {
    id: string;
    title: string;
    tasks: Task[];
}

function TodoList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [newTask, setNewTask] = useState("");
    const [listTitle, setListTitle] = useState<string>("List...");
    const [isEditing, setIsEditing] = useState<number | null>(null);
    const [currentTask, setCurrentTask] = useState("");
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    // Load tasks for the specific todo list from localStorage
    useEffect(() => {
        const saved = localStorage.getItem("todoLists");
        if (saved && id) {
            // try {
                const lists: TodoListType[] = JSON.parse(saved);
                const currentList = lists.find(list => list.id === id);
                if (currentList) {
                    setTasks(currentList.tasks);
                    setListTitle(currentList.title);
                } else {
                    navigate("/home");
                }
            // } catch (error) {
            //     navigate("/home"); // Go home if data is corrupted
            // }
        } else if (!id) {
            navigate("/home"); // No ID provided
        } else {
            navigate("/home"); // Default to home if nothing found, ensuring we don't operate on an invalid state.
        }
    }, [id, navigate]); // Depend on 'id' and 'navigate'

    // Function to update tasks both in state and localStorage
    function updateTasks(updatedTasks: Task[]) {
        setTasks(updatedTasks); // update local component state

        const saved = localStorage.getItem("todoLists");
        let lists: TodoListType[] = [];

        if (saved) {
            try {
                lists = JSON.parse(saved);
            } catch {
                lists = [];
            }
        }

        // Ensure 'id' is available before attempting to update localStorage
        if (id) {
            const updatedLists = lists.map((list) =>
                list.id === id ? { ...list, tasks: updatedTasks } : list
            );
            localStorage.setItem("todoLists", JSON.stringify(updatedLists));
        } 
    }

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setNewTask(event.target.value);
    }

    function addTask() {
        if (newTask.trim() === "") return;
        updateTasks([...tasks, { text: newTask, completed: false }]);
        setNewTask("");
    }

    function deleteTask(index: number) {
        const updated = tasks.filter((_, i) => i !== index);
        updateTasks(updated);
    }

    function editTask(index: number) {
        setIsEditing(index);
        setCurrentTask(tasks[index].text);
    }

    function saveEditedTask(index: number) {
        if (currentTask.trim() === "") {
            alert("Task cannot be empty!");
            return;
        }
        const updatedTasks = tasks.map((task, i) =>
            i === index ? { ...task, text: currentTask } : task
        );
        updateTasks(updatedTasks);
        setIsEditing(null);
        setCurrentTask("");
    }

    function toggleTaskCompletion(index: number) {
        const updated = [...tasks];
        updated[index].completed = !updated[index].completed;
        updateTasks(updated);
    }

    return (
        <div className="todo-list">
            <h1>{listTitle} List</h1>

            <div className="task-input">
                <input
                    type="text"
                    placeholder="Enter a task..."
                    value={newTask}
                    onChange={handleInputChange}
                    onKeyDown={(e) => e.key === "Enter" && addTask()}
                />
                <button
                    className="add-button"
                    onClick={addTask}>
                    <IoMdAddCircle />
                </button>
            </div>

            <ul className="tasks">
                {tasks.map((task, index) => (
                    <li key={index} className={task.completed ? "completed" : ""}>
                        {isEditing === index ? (
                            <>
                                <input
                                    type="text"
                                    value={currentTask}
                                    onChange={(t) => setCurrentTask(t.target.value)}
                                    onKeyDown={(e) => e.key === "Enter" && saveEditedTask(index)}
                                />
                                <button
                                    className="save-button"
                                    onClick={() => saveEditedTask(index)}>
                                    <FiSave />
                                </button>
                                <button
                                    className="cancel-button"
                                    onClick={() => setIsEditing(null)}>
                                    <MdOutlineCancel />
                                </button>
                            </>
                        ) : (
                            <>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleTaskCompletion(index)} />
                                <span className={task.completed ? "checked" : "check"}> {task.text} </span>
                                <button
                                    className="edit-button"
                                    onClick={() => editTask(index)}>
                                    <FaEdit />
                                </button>
                                <button
                                    className="delete-button"
                                    onClick={() => deleteTask(index)}>
                                    <HiTrash />
                                </button>
                            </>
                        )}

                    </li>

                ))}
            </ul>

            <div>
                <button className={"saveButton"} onClick={() => navigate("/home/")}>
                    Save and Go Back to Lists
                </button>
            </div>

        </div>
    )
}

export default TodoList;