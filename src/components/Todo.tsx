"use client";
import React, { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";

// Define the Task type
interface Task {
  id: string;
  text: string;
}

const Todo: React.FC = () => {
  // Local state
  const [task, setTask] = useState(""); // Current input value
  const [editId, setEditId] = useState<string | null>(null); // ID of task being edited
  const [tasks, setTasks] = useState<Task[]>([]); // All tasks from Firestore

  // Firestore collection reference
  const taskCollectionRef = collection(db, "Tasks");

  // Fetch all tasks from Firestore on component mount
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const snapshot = await getDocs(taskCollectionRef);
        const fetchedTasks: Task[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          text: doc.data().text,
        }));
        setTasks(fetchedTasks);
      } catch (err) {
        console.error("🔥 Error fetching tasks from Firestore:", err);
      }
    };

    fetchTasks();
  }, []);

  // Add a new task
  const addTask = async () => {
    if (!task.trim()) return;

    try {
      const docRef = await addDoc(taskCollectionRef, {
        text: task,
        createdAt: new Date(),
      });
      setTasks((prev) => [...prev, { id: docRef.id, text: task }]);
      resetForm();
    } catch (err) {
      console.error("🔥 Error adding task:", err);
    }
  };

  // Start editing a task
  const startEdit = (t: Task) => {
    setTask(t.text);
    setEditId(t.id);
  };

  // Update an existing task
  const updateTask = async () => {
    if (!task.trim() || !editId) return;

    try {
      const taskDoc = doc(db, "Tasks", editId);
      await updateDoc(taskDoc, { text: task });
      setTasks((prev) =>
        prev.map((t) => (t.id === editId ? { ...t, text: task } : t))
      );
      resetForm();
    } catch (err) {
      console.error("🔥 Error updating task:", err);
    }
  };

  // Delete a task
  const deleteTask = async (id: string) => {
    try {
      await deleteDoc(doc(db, "Tasks", id));
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      console.error("🔥 Error deleting task:", err);
    }
  };

  // Reset form
  const resetForm = () => {
    setTask("");
    setEditId(null);
  };

  // Handle Add/Edit button click
  const handleSave = () => {
    if (editId) {
      updateTask();
    } else {
      addTask();
    }
  };

  // Handle Enter key in input
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSave();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
        🚀 Firebase + Next.js Todo App
      </h1>

      <div className="w-full max-w-xl bg-white rounded-xl shadow-2xl p-6">
        {/* Input field + button */}
        <div className="flex mb-4">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            onKeyDown={handleKeyDown} // 👈 Add Enter support
            placeholder="Enter Task..."
            className="flex-1 border rounded-md px-4 py-2 mr-2 focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-600"
          />
          <button
            onClick={handleSave}
            className="bg-green-500 text-white px-4 py-2 rounded-md font-bold hover:bg-green-600 transition"
          >
            {editId ? "✏️ Update" : "✅ Add"}
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-4">
          {tasks.map((t) => (
            <li
              key={t.id}
              className="flex items-center bg-gray-100 p-4 rounded-md shadow-md hover:scale-105 transition"
            >
              <span className="flex-1 font-semibold text-gray-800">
                {t.text}
              </span>
              <button
                onClick={() => deleteTask(t.id)}
                className="bg-red-100 text-red-600 px-3 py-1 mx-1 rounded-full hover:bg-red-200 transition"
              >
                ❌
              </button>
              <button
                onClick={() => startEdit(t)}
                className="bg-yellow-100 text-yellow-600 px-3 py-1 mx-1 rounded-full hover:bg-yellow-200 transition"
              >
                ✏️
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Todo;
