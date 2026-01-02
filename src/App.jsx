
import './App.css'
import TaskColumn from './components/TaskColumn'
import TaskForm from './components/TaskForm'
import Todo from './assets/direct-hit.png'
import InProgress from './assets/glowing-star.png'
import Completed from './assets/check-mark-button.png'
import { useEffect, useState } from 'react'

// Retrieve old data from localStorage
const oldData = JSON.parse(localStorage.getItem('tasks')) || [];

const App = () => {
  const [tasks, setTasks] = useState(oldData); // Initialize tasks with old data from localStorage
  const [activeCardIndex, setActiveCardIndex] = useState(null); // New state for current active card index
  const [draggedIndex, setDraggedIndex] = useState(null); // New state for dragged task index

  // Function to handle drag start
  const handleDragStart = (globalIndex) => {
    console.log("Drag started for index:", globalIndex);
    setDraggedIndex(globalIndex);
  };

  // Function to handle drop
  const handleDrop = (targetStatus, targetGroupIndex) => {
    console.log("Dropped on status:", targetStatus, "at group index:", targetGroupIndex);
    if (draggedIndex === null || draggedIndex === undefined) return;
    setTasks((prevTasks) => {
      const draggedTask = prevTasks[draggedIndex]; // Get the dragged task
      if (!draggedTask) return prevTasks;

      const remaining = prevTasks.filter((_, i) => i !== draggedIndex); // Tasks without the dragged task
      const updatedDraggedTask = { ...draggedTask, status: targetStatus }; // Update status of dragged task

      const filteredTarget = remaining.filter((t) => t.status === targetStatus); // Tasks with the target status
      let globalInsertIndex;

      // Determine the global index to insert the dragged task
      if (filteredTarget.length === 0) { // No tasks in target status
        globalInsertIndex = remaining.length; // Insert at the end
      } else if (targetGroupIndex >= filteredTarget.length) { // Insert at the end of target status group
        const lastIndex = remaining.map((t) => t.status).lastIndexOf(targetStatus);
        globalInsertIndex = lastIndex + 1;
      } else { // Insert at specific position within target status group
        const targetTask = filteredTarget[targetGroupIndex]; // Task at the target position
        globalInsertIndex = remaining.indexOf(targetTask);
      }

      // Construct new tasks array with the dragged task inserted at the correct position
      const newTasks = [
        ...remaining.slice(0, globalInsertIndex),
        updatedDraggedTask,
        ...remaining.slice(globalInsertIndex),
      ];

      return newTasks;
    });

    setDraggedIndex(null);
  };

  // Function to set current active card index
  const currentActiveCard = (index) => {
    setActiveCardIndex(index);
  }

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks)); 
  }, [tasks]);

  // Function to handle task deletion
  const handleDeleteTask = (taskIndex) => {
    setTasks((prevTasks) => prevTasks.filter((_, index) => index !== taskIndex));
  }

  // Function to add a new task
  const setTask = (newTask) => {
    setTasks((prevTasks) => [...prevTasks, newTask]);

  }

  return (
    <div className='app'>
      <TaskForm setTask={setTask}/>
      <main className='app_main'>
        <TaskColumn onDrop={handleDrop} onDragStart={handleDragStart} tagTitle='Todo' status='todo' icon={Todo} tasks={tasks} handleDeleteTask={handleDeleteTask} currentActiveCard={currentActiveCard}/>
        <TaskColumn onDrop={handleDrop} onDragStart={handleDragStart} tagTitle='In Progress' status='in-progress' icon={InProgress} tasks={tasks} handleDeleteTask={handleDeleteTask} currentActiveCard={currentActiveCard}/>
        <TaskColumn onDrop={handleDrop} onDragStart={handleDragStart} tagTitle='Completed' status='completed' icon={Completed} tasks={tasks} handleDeleteTask={handleDeleteTask} currentActiveCard={currentActiveCard}/>
      </main>
      <h1>Current Active Card: {activeCardIndex}</h1>
    </div>
  )
}
export default App
