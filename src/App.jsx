import { useState, useEffect } from 'react'
import { db } from './firebase'
import { collection, addDoc, onSnapshot, query, orderBy, doc, deleteDoc, updateDoc } from 'firebase/firestore'

export default function App() {
  const [task, setTask] = useState('')
  const [todos, setTodos] = useState([])

  // === Load Data Real-time ===
  useEffect(() => {
    const q = query(collection(db, "todos"), orderBy("createdAt", "desc"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const todosData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }))
      setTodos(todosData)
    })
    return () => unsubscribe()
  }, []);
  
  // === Create Data ===
  const addTask = async (e) => {
    e.preventDefault();

    if (task === '') return;

    try {
      await addDoc(collection(db, "todos"), {
        title: task,
        completed: false,
        createdAt: new Date()
      })

      alert("✅ Data saved to Firebase successfully!!")
      setTask('');
    } catch (error) {
      console.error("Error to adding document: ", error);
      alert("❌ An error occur: "+ error.message)
    }
  }

  // === function Update done ===
  const toggleComplete = async (todo) => {
    await updateDoc(doc(db, "todos", todo.id), {
      completed: !todo.completed
    })
  }

  // === Delete function ===
  const deleteTask = async (id) => {
    if (confirm("Are you sure to delete this task?")) {
      await deleteDoc(doc(db, "todos", id))
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-10">
      <h1 className="text-4xl font-bold mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Task Master 🚀
      </h1>
      
      {/* Form */}
      <form onSubmit={addTask} className="flex gap-2 w-full max-w-md px-4">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="What do you want to do today??"
          className="flex-1 p-3 rounded-lg bg-gray-800 border border-gray-700 focus:outline-none focus:border-purple-500 transition-colors"
        />
        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-bold transition-transform active:scale-95"
        >
          Add
        </button>
      </form>

      <p className="mt-4 text-gray-500 text-sm">Try typing it in and pressing add, and the data will appear in Firebase!</p>

      {/* Task list */}
      <div className="w-full max-w-md px-4 flex flex-col gap-3">
        {todos.map((todo) => (
          <div
            key={todo.id}
            className="bg-gray-800 p-4 rounded-xl flex items-center justify-between shadow-lg border-l-4 border-purple-500 animate-pulse-once">
            <div
              className="flex items-center gap-3 cursor-pointer flex-1"
              onClick={() => toggleComplete(todo)}
            >
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${todo.completed ? 'bg-green-500 border-green-500' : 'border-gray-500'}`}>
                {todo.completed && <span className="text-xs">✓</span>}
              </div>
              <span className={`text-lg ${todo.completed ? 'line-through text-gray-500' : ''}`}>
                {todo.title}
              </span>
            </div>

            <button
              onClick={() => deleteTask(todo.id)}
              className="text-gray-400 hover:text-red-500 transition-colors p-2">
              🗑️
            </button>
          </div>
        ))}
        {todos.length === 0 && (
          <p className="text-center text-gray-500 mt-4">No tasks yet... Enjoy your free time! 😴</p>
        )}
      </div>

    </div>
  )
}