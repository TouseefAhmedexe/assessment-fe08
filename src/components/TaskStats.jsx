function TaskStats({ tasks }) {
  const completed = tasks.filter((task) => task.status === 'completed').length
  const pending = tasks.filter((task) => task.status === 'pending').length
  const inProgress = tasks.filter((task) => task.status === 'in-progress').length

  return (
    <div className="task-stats">
      <div className="stat-item stat-item--completed">
        <span className="stat-count">{completed}</span>
        <span className="stat-label">Completed</span>
      </div>
      <div className="stat-item stat-item--in-progress">
        <span className="stat-count">{inProgress}</span>
        <span className="stat-label">In Progress</span>
      </div>
      <div className="stat-item stat-item--pending">
        <span className="stat-count">{pending}</span>
        <span className="stat-label">Pending</span>
      </div>
    </div>
  )
}

export default TaskStats
