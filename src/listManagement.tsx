import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiTrash } from 'react-icons/hi2';
import { PiListDashesBold } from 'react-icons/pi';
import { IoMdAddCircle } from 'react-icons/io';

// Define types
type Task = {
    text: string;
    completed: boolean;
}
type TodoListType = {
    id: string;
    title: string;
    tasks: Task[];
}

// Helper function to load lists from localStorage
const loadListsFromLocalStorage = (): TodoListType[] => {
    const saved = localStorage.getItem("todoLists");

    if (saved) {
            const parsedLists: TodoListType[] = JSON.parse(saved);
            if (Array.isArray(parsedLists)) {
                return parsedLists;
            } else {
                return [];
            }
    }
    return [];
};

function ListManagement() {
    // Initialize state directly from localStorage
    const [lists, setLists] = useState<TodoListType[]>(loadListsFromLocalStorage);
    const [newListTitle, setNewListTitle] = useState("");
    const navigate = useNavigate();

    // Effect to SAVE lists to localStorage whenever the 'lists' state changes
    useEffect(() => {
        // This useEffect will now fire *after* the initial state has been correctly loaded.
        localStorage.setItem("todoLists", JSON.stringify(lists));
    }, [lists]); // Runs whenever 'lists' state array changes


    function createNewList() {
        if (!newListTitle.trim()) {
            return;
        }

        const newList: TodoListType = {
            id: Date.now().toString(),
            title: newListTitle,
            tasks: [],
        };

        let currentPersistedLists: TodoListType[] = [];
        const savedString = localStorage.getItem("todoLists");
        if (savedString) {
                const parsed = JSON.parse(savedString);
                if (Array.isArray(parsed)) {
                    currentPersistedLists = parsed;
                }
        }
        const updatedPersistedLists = [...currentPersistedLists, newList];
        localStorage.setItem("todoLists", JSON.stringify(updatedPersistedLists)); // IMMEDIATE SAVE (optional but safe)

        setLists(prevLists => [...prevLists, newList]); // Update component state using previous state

        setNewListTitle("");
        navigate(`/todo/${newList.id}`);
    }

    function deleteList(idToDelete: string) {
        setLists(prevLists => prevLists.filter(list => list.id !== idToDelete));
    }

    return (
        <div className="list-management">
            <h1>Todo-Lists Manager</h1>

            <div className="new-list-input">
                <input
                    type="text"
                    placeholder="Enter new list title..."
                    value={newListTitle}
                    onChange={(e) => setNewListTitle(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && createNewList()}
                />
                <button className="addList" onClick={createNewList}> <IoMdAddCircle /> Add New List</button>
            </div>

            <div className="existing-lists">
                <h2>Your Lists</h2>
                {lists.length === 0 ? (
                    <p>No todo lists created yet. Add one above!</p>
                ) : (
                    <ul className="listsGrid">
                        {lists.map((list) => {
                            const completedTasks = list.tasks.filter(task => task.completed).length;
                            const totalTasks = list.tasks.length;

                            return (
                                <li key={list.id} className="cardList" onClick={() => navigate(`/todo/${list.id}`)}>
                                        <PiListDashesBold className="listIcon" />
                                        <span className="listTitle">{list.title} </span>
                                        <span className="checkList"> {completedTasks} / {totalTasks} tasks completed</span>

                                    <button
                                        className="deleteList"
                                        onClick={() => deleteList(list.id)}
                                    >
                                        <HiTrash />
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </div>
    );
}

export default ListManagement;