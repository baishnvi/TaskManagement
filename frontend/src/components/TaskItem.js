const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  return (
    <div className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <h3>{task.title}</h3>
          <span className={`task-status status-${task.status}`}>
            {task.status}
          </span>
        </div>
        {task.description && <p className="task-desc">{task.description}</p>}
        <span className="task-date">
          Created: {new Date(task.createdAt).toLocaleDateString()}
        </span>
      </div>
      <div className="task-actions">
        <button
          className="btn btn-sm btn-toggle"
          onClick={() => onToggle(task._id)}
          title={task.status === 'pending' ? 'Mark completed' : 'Mark pending'}
        >
          {task.status === 'pending' ? '✓ Complete' : '↩ Undo'}
        </button>
        <button
          className="btn btn-sm btn-edit"
          onClick={() => onEdit(task)}
          title="Edit task"
        >
          ✎ Edit
        </button>
        <button
          className="btn btn-sm btn-delete"
          onClick={() => onDelete(task._id)}
          title="Delete task"
        >
          ✕ Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;
