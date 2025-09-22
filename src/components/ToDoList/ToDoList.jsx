import React, { useState, useEffect } from "react";
import styles from "./ToDoList.module.css";

export default function ToDoList() {
    const [toDoList, setToDoList] = useState(() => {
        // Hent opgaver fra localStorage ved første indlæsning
        const savedToDos = localStorage.getItem("toDoList");
        return savedToDos ? JSON.parse(savedToDos) : [];
    });
    const [newToDo, setNewToDo] = useState("");
    const [editIndex, setEditIndex] = useState(null);
    const [error, setError] = useState("");

    // Gem opgaver i localStorage, hver gang toDoList ændres
    useEffect(() => {
        localStorage.setItem("toDoList", JSON.stringify(toDoList));
    }, [toDoList]);

    // Giver fejlbesked hvis man prøver at tilføje uden at skrive noget
    const handleAddToDo = () => {
        if (newToDo.trim() === "") {
            setError("Opgaven må ikke være tom.");
            return;
        }

        if (editIndex !== null) {
            // Rediger eksisterende opgave
            const updatedList = [...toDoList];
            updatedList[editIndex] = newToDo;
            setToDoList(updatedList);
            setEditIndex(null);
        } else {
            // Tilføj ny opgave
            setToDoList([...toDoList, newToDo]);
        }

        setNewToDo("");
        setError("");
    };

    // Opdaterer listen når der slettes
    const handleDeleteToDo = (index) => {
        const updatedList = toDoList.filter((_, i) => i !== index);
        setToDoList(updatedList);
    };

    // Opdaterer listen når der redigeres
    const handleEditToDo = (index) => {
        setNewToDo(toDoList[index]);
        setEditIndex(index);
    };

    return (
        <div className={styles.container}>
            <h1>To-do Liste</h1>
            {/* Holder øje med om der ændres noget i inputfeltet */}
            <input
                className={styles.input}
                type="text"
                value={newToDo}
                onChange={(e) => setNewToDo(e.target.value)}
                placeholder="Skriv en opgave"
            />
            {/* Ændrer tilføj knappen til at kunne gemme ændringer */}
            <button className={styles.addButton} onClick={handleAddToDo}>
                {editIndex !== null ? "Gem ændringer" : "Tilføj"}
            </button>
        
            {error && <p className={styles.error}>{error}</p>}
            
            {/* Udskriver listen med knapper til slet og rediger */}
            <ul>
                {toDoList.map((toDo, index) => (
                    <li className={styles.listItem} key={index}>
                        {toDo}
                        <div className={styles.buttons}>
                        <button
                            className={styles.editButton}
                            onClick={() => handleEditToDo(index)}
                            >
                            Rediger
                        </button>
                        <button
                            className={styles.deleteButton}
                            onClick={() => handleDeleteToDo(index)}
                            >
                            Slet
                        </button>
                            </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}