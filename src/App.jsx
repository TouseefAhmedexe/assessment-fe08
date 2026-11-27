import { useState } from 'react'
import tasks from './data/tasks'
import TaskList from './components/TaskList'
import FilterBar from './components/FilterBar'
import TaskStats from './components/TaskStats'
import './App.css'

const currentUser = { name: 'Touseef Ahmed', role: 'admin' }

function App() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filteredTasks = activeFilter === 'all'
    ? tasks
    : tasks.filter((task) => task.status === activeFilter)

  const isAdmin = currentUser.role === 'admin'

  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
        <p className="app-user">
          {currentUser.name}
          <span className={`role-badge role-badge--${currentUser.role}`}>
            {currentUser.role}
          </span>
        </p>
      </header>
      <main className="app-main">
        <TaskStats tasks={tasks} />
        <FilterBar activeFilter={activeFilter} onFilterChange={setActiveFilter} />
        <TaskList tasks={filteredTasks} isAdmin={isAdmin} />
      </main>
    </div>
  )
}

export default App
