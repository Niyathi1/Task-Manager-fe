import './App.css';
import TaskInput from './components/TaskInput'
import { useState } from "react";
import TaskList from './components/TaskList';


function App() {
  const [tasks, setTasks] = useState([]);

  function addTask(text){
    const newTask = {id: Date.now(), text};
    setTasks((prevTasks) => [...prevTasks, newTask]);
  }
  function deleteTask(id) {
    setTasks(prev => prev.filter(task => task.id !== id));
  }

  return(
    <div>
      <h1>Task Manager</h1>
      <TaskInput onAdd={addTask} />
      <TaskList tasks={tasks} onDelete={deleteTask}  />
    </div>
  );
}
export default App;