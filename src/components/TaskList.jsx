import TaskCard from './TaskCard'

function TaskList({ tasks, isAdmin }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-state-text">No tasks found.</p>
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} isAdmin={isAdmin} />
      ))}
    </div>
  )
}

export default TaskList
