import { useState } from 'react'

function TaskCard({ task, isAdmin }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={`task-card task-card--${task.status}`}>
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <span className={`task-priority task-priority--${task.priority}`}>
          {task.priority}
        </span>
      </div>

      <div className="task-footer">
        <span className={`task-status task-status--${task.status}`}>
          {task.status}
        </span>
        <span className="task-user">{task.assignedUser}</span>
      </div>

      <button
        className="toggle-btn"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? 'Hide details' : 'Show details'}
      </button>

      {expanded && (
        <div className="task-details">
          <p className="task-description">{task.description}</p>
          {isAdmin && (
            <p className="task-id">Task ID: {task.id}</p>
          )}
        </div>
      )}
    </div>
  )
}

export default TaskCard
