import React, { useState } from 'react';
import axios from 'axios';
import TaskForm from './TaskForm';

const TaskItem = ({ task, onTaskUpdated, onTaskDeleted, compact = false }) => {
  const [showEditForm, setShowEditForm] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loadingComments, setLoadingComments] = useState(false);
  const [updating, setUpdating] = useState(false);

  const handleStatusChange = async (newStatus) => {
    setUpdating(true);
    try {
      const updatedTask = {
        ...task,
        status: newStatus,
        // BUG: When marking task as complete, completed_at timestamp is not set
      };

      const response = await axios.put(`/api/tasks/${task.id}`, updatedTask);
      onTaskUpdated(response.data);
    } catch (error) {
      console.error('Error updating task status:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleDeleteTask = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await axios.delete(`/api/tasks/${task.id}`);
      onTaskDeleted(task.id);
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const fetchComments = async () => {
    if (comments.length > 0) return; // Already loaded

    setLoadingComments(true);
    try {
      const response = await axios.get(`/api/tasks/${task.id}/comments`);
      setComments(response.data);
    } catch (error) {
      console.error('Error fetching comments:', error);
    } finally {
      setLoadingComments(false);
    }
  };

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await axios.post(`/api/tasks/${task.id}/comments`, {
        content: newComment
      });
      setComments([...comments, response.data]);
      setNewComment('');
    } catch (error) {
      console.error('Error adding comment:', error);
    }
  };

  const toggleComments = () => {
    if (!showComments) {
      fetchComments();
    }
    setShowComments(!showComments);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return '#dc2626';
      case 'medium': return '#f59e0b';
      case 'low': return '#10b981';
      default: return '#6b7280';
    }
  };

  const formatDueDate = (dueDate) => {
    if (!dueDate) return null;
    const date = new Date(dueDate);
    const now = new Date();
    const isOverdue = date < now && task.status !== 'completed';

    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    const formattedDate = date.toLocaleDateString('en-US', options);

    return (
      <span style={{ color: isOverdue ? '#dc2626' : '#6b7280' }}>
        Due: {formattedDate}
        {isOverdue && ' (Overdue)'}
      </span>
    );
  };

  if (compact) {
    return (
      <div
        className={`task-item priority-${task.priority} ${task.status === 'completed' ? 'status-completed' : ''}`}
        style={{ marginBottom: '0.5rem', padding: '0.5rem' }}
      >
        <div className="task-header">
          <h4 className="task-title" style={{ fontSize: '1rem' }}>{task.title}</h4>
          <span style={{ fontSize: '0.8rem', color: getPriorityColor(task.priority) }}>
            {task.priority}
          </span>
        </div>
        {task.due_date && (
          <div style={{ fontSize: '0.8rem' }}>
            {formatDueDate(task.due_date)}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      className={`task-item priority-${task.priority} ${task.status === 'completed' ? 'status-completed' : ''}`}
    >
      <div className="task-header">
        <h3 className="task-title">{task.title}</h3>
        <div className="task-actions">
          <button
            className="btn btn-primary"
            onClick={() => setShowEditForm(true)}
            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
          >
            Edit
          </button>
          <button
            className="btn btn-danger"
            onClick={handleDeleteTask}
            style={{ padding: '0.25rem 0.5rem', fontSize: '0.8rem' }}
          >
            Delete
          </button>
        </div>
      </div>

      <div className="task-meta">
        <span>Priority: <strong style={{ color: getPriorityColor(task.priority) }}>{task.priority}</strong></span>
        <span>Status: <strong>{task.status}</strong></span>
        {task.category && <span>Category: <strong>{task.category}</strong></span>}
        {task.due_date && formatDueDate(task.due_date)}
      </div>

      {task.description && (
        <div className="task-description">
          {/* BUG: Long descriptions break layout on mobile */}
          {task.description}
        </div>
      )}

      <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
        <button
          className={`btn ${task.status === 'pending' ? 'btn-secondary' : 'btn-primary'}`}
          onClick={() => handleStatusChange('pending')}
          disabled={updating}
          style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
        >
          Pending
        </button>
        <button
          className={`btn ${task.status === 'in_progress' ? 'btn-secondary' : 'btn-primary'}`}
          onClick={() => handleStatusChange('in_progress')}
          disabled={updating}
          style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
        >
          In Progress
        </button>
        <button
          className={`btn ${task.status === 'completed' ? 'btn-secondary' : 'btn-success'}`}
          onClick={() => handleStatusChange('completed')}
          disabled={updating}
          style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
        >
          Complete
        </button>
        <button
          className="btn btn-primary"
          onClick={toggleComments}
          style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem', marginLeft: 'auto' }}
        >
          Comments ({comments.length})
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div style={{ marginTop: '1rem', borderTop: '1px solid #e5e7eb', paddingTop: '1rem' }}>
          <h4 style={{ marginBottom: '1rem' }}>Comments</h4>

          {loadingComments ? (
            <div className="loading-spinner"></div>
          ) : (
            <>
              {comments.length === 0 ? (
                <p style={{ color: '#6b7280', fontStyle: 'italic' }}>No comments yet</p>
              ) : (
                <div style={{ marginBottom: '1rem' }}>
                  {comments.map(comment => (
                    <div key={comment.id} style={{
                      marginBottom: '0.5rem',
                      padding: '0.5rem',
                      backgroundColor: '#f9fafb',
                      borderRadius: '4px'
                    }}>
                      <div style={{ fontSize: '0.9rem' }}>{comment.content}</div>
                      <div style={{ fontSize: '0.8rem', color: '#6b7280', marginTop: '0.25rem' }}>
                        by {comment.username} • {new Date(comment.created_at).toLocaleString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <form onSubmit={handleAddComment}>
                <div className="form-group" style={{ marginBottom: '0.5rem' }}>
                  <textarea
                    className="form-control"
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    rows="2"
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  style={{ fontSize: '0.8rem', padding: '0.25rem 0.5rem' }}
                  disabled={!newComment.trim()}
                >
                  Add Comment
                </button>
              </form>
            </>
          )}
        </div>
      )}

      {/* Edit Task Modal */}
      {showEditForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit Task</h3>
              <button
                className="close-btn"
                onClick={() => setShowEditForm(false)}
              >
                ×
              </button>
            </div>
            <TaskForm
              task={task}
              onTaskUpdated={(updatedTask) => {
                onTaskUpdated(updatedTask);
                setShowEditForm(false);
              }}
              onCancel={() => setShowEditForm(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskItem;