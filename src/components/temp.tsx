"use client";
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import React, { useState, useEffect } from "react";

interface Task {
  id: string;
  text: string;
}

const Todo: React.FC = () => {
  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState<Task[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null); // which task is being edited
  const taskCollectionRef = collection(db, "Tasks");
  //   useEffect for rendering the present tasks on every refresh
  useEffect(() => {
    const fetchTasks = async () => {
      const snapshot = await getDocs(taskCollectionRef);
      setTasks(
        snapshot.docs.map((doc) => ({
          id: doc.id,
          text: doc.data().text,
        }))
      );
    };
    fetchTasks();
  }, []);

  // for adding the tasks

  const addTask = async () => {
    if (!task.trim()) return;

    try {
      const docRef = await addDoc(taskCollectionRef, {
        text: task,
        createdAt: new Date(),
      });

      setTasks([...tasks, { id: docRef.id, text: task }]);
      setTask("");
      alert("Task Added !!!");
    } catch (err) {
      console.error("Error adding task! ", err);
    }
  };

  //   for editing the tasks

  // Start editing
  const startEdit = (t: Task) => {
    setTask(t.text);
    setEditingId(t.id);
  };

  // Save edited task
  const saveEdit = async () => {
    if (!task.trim() || !editingId) return;

    try {
      const docRef = doc(db, "Tasks", editingId);
      await updateDoc(docRef, { text: task });

      // Update local state
      setTasks(
        tasks.map((t) => (t.id === editingId ? { ...t, text: task } : t))
      );
      setTask("");
      setEditingId(null);
      alert("Task Updated!");
    } catch (err) {
      console.error("Error updating task! ", err);
    }
  };

  //   const editTask = async () => {
  //     return null;
  //   };
  return (
    <div>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter Task"
      />
      {editingId ? (
        <button onClick={saveEdit}>Save</button>
      ) : (
        <button onClick={addTask}>Add</button>
      )}

      <ul>
        {tasks.map((t) => (
          <li key={t.id}>
            {t.text} <button onClick={() => startEdit(t)}>Edit Task</button>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Todo;

// "use client";

// // now making this entire file having just minimal code with complete functionality

// import {
//   collection,
//   addDoc,
//   getDocs,
//   doc,
//   updateDoc,
//   deleteDoc,
// } from "firebase/firestore";
// import { db } from "@/lib/firebase";
// import React, { useState, useEffect } from "react";

// interface Task {
//   id: string;
//   text: string;
// }

// // function to delete todo in a very easy syntax

// const deleteTask = async (
//   id: string,
//   tasks: Task[],
//   setTasks: React.Dispatch<React.SetStateAction<Task[]>>
// ) => {
//   try {
//     const taskDocRef = doc(db, "Tasks", id);
//     await deleteDoc(taskDocRef);
//     setTasks(tasks.filter((task) => task.id !== id));
//   } catch (err) {
//     console.error("Error deleting task! ", err);
//   }
// };
// const Todo: React.FC = () => {
//   const [task, setTask] = useState("");

//   const [editId, editOldTask] = useState("");
//   const [tasks, setTasks] = useState<Task[]>([]);
//   const taskCollectionRef = collection(db, "Tasks");

//   //   useEffect for rendering the present tasks on every refresh
//   //   useEffect(() => {
//   //     const fetchTasks = async () => {
//   //       const snapshot = await getDocs(taskCollectionRef);
//   //       setTasks(
//   //         snapshot.docs.map((doc) => ({
//   //           id: doc.id,
//   //           text: doc.data().text,
//   //         }))
//   //       );
//   //     };
//   //     fetchTasks();
//   //   }, []);

//   useEffect(() => {
//     const fetchTasks = async () => {
//       const snapshot = await getDocs(taskCollectionRef);
//       setTasks(
//         snapshot.docs.map((doc) => ({
//           id: doc.id,
//           text: doc.data().text,
//         }))
//       );
//     };
//     fetchTasks();
//   }, []);

//   // for adding the tasks

//   const addTask = async () => {
//     if (!task.trim()) return;

//     try {
//       const docRef = await addDoc(taskCollectionRef, {
//         text: task,
//         createdAt: new Date(),
//       });

//       setTasks([...tasks, { id: docRef.id, text: task }]);
//       setTask("");
//       alert("Task Added !!!");
//     } catch (err) {
//       console.error("Error adding task! ", err);
//     }
//   };

//   //   for editing the tasks
//   const editTask = async (taskToEdit: Task) => {
//     setTask(taskToEdit.text);
//     editOldTask(taskToEdit.id);
//   };

//   // function to save the edited task
//   const saveEdit = async () => {
//     if (!task.trim() || !editId) return;

//     try {
//       // Update the task in Firestore
//       const taskDocRef = doc(db, "Tasks", editId);
//       await updateDoc(taskDocRef, { text: task });

//       // Update the task in local state
//       setTasks(tasks.map((t) => (t.id === editId ? { ...t, text: task } : t)));
//       setTask("");
//       editOldTask("");
//       alert("Task Updated!");
//     } catch (err) {
//       console.error("Error updating task! ", err);
//     }
//   };

//   return (
//     <div>
//       <input
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//         placeholder="Enter Task"
//       />
//       {editId ? (
//         // correcting the issue in the next line
//         <input
//           value={task}
//           onChange={(e) => setTask(e.target.value)}
//           placeholder="Enter Task"
//         /> // Added missing input field for editing
//       ) : null}
//       {editId ? (
//         <button onClick={saveEdit}>Save</button>
//       ) : (
//         <button onClick={addTask}>Add</button>
//       )}
//       {/* adding the delete button along with edit button */}
//       <ul>
//         {tasks.map((t, i) => (
//           <>
//             <li key={i}>{t.text}</li>
//             <button onClick={() => editTask(t)}>Edit Task</button>
//             <button onClick={() => deleteTask(t.id, tasks, setTasks)}>
//               Delete Task
//             </button>
//           </>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default Todo;
