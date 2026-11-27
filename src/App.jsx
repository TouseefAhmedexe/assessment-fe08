import tasks from './data/tasks'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>
      <main className="app-main">
        <TaskList tasks={tasks} />
      </main>
    </div>
  )
}

export default App
