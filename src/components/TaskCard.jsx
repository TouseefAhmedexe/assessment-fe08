function TaskCard({ task }) {
  return (
    <div className={`task-card task-card--${task.status}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`task-priority task-priority--${task.priority}`}>
          {task.priority}
        </span>
      </div>
      <p className="task-description">{task.description}</p>
      <div className="task-footer">
        <span className={`task-status task-status--${task.status}`}>
          {task.status}
        </span>
        <span className="task-user">{task.assignedUser}</span>
      </div>
    </div>
  )
}

export default TaskCard
