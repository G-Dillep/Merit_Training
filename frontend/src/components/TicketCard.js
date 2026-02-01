import React from 'react';
import './TicketCard.css';

const TicketCard = ({ ticket, userRole, onEdit, onDelete, onStatusChange, isDeleting }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return '#dc3545';
      case 'medium':
        return '#ffc107';
      case 'low':
        return '#28a745';
      default:
        return '#6c757d';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open':
        return '#007bff';
      case 'in-progress':
        return '#ffc107';
      case 'resolved':
        return '#28a745';
      case 'closed':
        return '#6c757d';
      default:
        return '#6c757d';
    }
  };

  return (
    <div className="ticket-card">
      <div className="ticket-header">
        <h3 className="ticket-title">#{ticket.id} - {ticket.title}</h3>
        <div className="ticket-badges">
          <span 
            className="badge priority-badge" 
            style={{ backgroundColor: getPriorityColor(ticket.priority) }}
          >
            {ticket.priority}
          </span>
          <span 
            className="badge status-badge" 
            style={{ backgroundColor: getStatusColor(ticket.status) }}
          >
            {ticket.status}
          </span>
        </div>
      </div>

      <div className="ticket-description">
        <span className="description-label">Description</span>
        <p>{ticket.description || 'No description provided.'}</p>
      </div>

      <div className="ticket-footer">
        {userRole === 'employee' && (
          <>
            <button className="btn btn-edit" onClick={onEdit}>
              ✏️ Edit
            </button>
            <button className="btn btn-delete" onClick={onDelete} disabled={isDeleting}>
              {isDeleting ? 'Deleting...' : '🗑️ Delete'}
            </button>
          </>
        )}

        {userRole === 'agent' && (
          <div className="status-controls">
            <select 
              value={ticket.status} 
              onChange={(e) => onStatusChange(ticket.id, e.target.value)}
              className="status-select"
            >
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
            <button className="btn btn-delete" onClick={onDelete} disabled={isDeleting}>
              {isDeleting ? 'Deleting...' : '🗑️ Delete'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default TicketCard;
