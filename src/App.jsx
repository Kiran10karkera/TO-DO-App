import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  // Load from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('tasks'))
    if (saved) setTasks(saved)
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    if (!task.trim()) return

    const newTask = {
      id: Date.now(),
      text: task,
      completed: false,
      time: new Date().toLocaleString()
    }

    setTasks([newTask, ...tasks])
    setTask('')
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id))
  }

  const toggleComplete = (id) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, completed: !t.completed } : t
    ))
  }

  const editTask = (id, newText) => {
    setTasks(tasks.map(t =>
      t.id === id ? { ...t, text: newText } : t
    ))
  }

  return (
    <div className="app">
      <h1>Todo App</h1>

      <div className="input-box">
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter task..."
        />
        <button onClick={addTask}>Add</button>
      </div>

      <div className="list">
        {tasks.map(t => (
          <div key={t.id} className="item">
            <div>
              <p className={t.completed ? 'done' : ''}>{t.text}</p>
              <small>{t.time}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App