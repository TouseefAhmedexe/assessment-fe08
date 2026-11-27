import { useState } from 'react'
import tasks from './data/tasks'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'
import TaskStats from './components/TaskStats'
import './App.css'

function App() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredTasks = activeFilter === 'all'
    ? tasks
    : tasks.filter((task) => task.status === activeFilter)

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>
      <main className="app-main">
        <TaskStats tasks={tasks} />
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        <TaskList tasks={filteredTasks} />
      </main>
    </div>
  )
}

export default App
