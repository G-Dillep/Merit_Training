import React, { useState } from 'react';
import { ticketAPI } from '../api/api';
import TicketCard from './TicketCard';
import EditTicketModal from './EditTicketModal';
import './TicketList.css';

const TicketList = ({ tickets, userRole, onRefresh }) => {
  const [editingTicket, setEditingTicket] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const handleDelete = async (ticketId) => {
    if (!window.confirm('Are you sure you want to delete this ticket?')) {
      return;
    }

    setDeleting(ticketId);
    try {
      await ticketAPI.deleteTicket(ticketId);
      onRefresh();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete ticket');
    } finally {
      setDeleting(null);
    }
  };

  const handleUpdateStatus = async (ticketId, newStatus) => {
    try {
      await ticketAPI.updateStatus(ticketId, newStatus);
      onRefresh();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update status');
    }
  };

  return (
    <>
      <div className="ticket-list">
        {tickets.map((ticket) => (
          <TicketCard
            key={ticket.id}
            ticket={ticket}
            userRole={userRole}
            onEdit={() => setEditingTicket(ticket)}
            onDelete={() => handleDelete(ticket.id)}
            onStatusChange={handleUpdateStatus}
            isDeleting={deleting === ticket.id}
          />
        ))}
      </div>

      {editingTicket && (
        <EditTicketModal
          ticket={editingTicket}
          onClose={() => setEditingTicket(null)}
          onSave={() => {
            setEditingTicket(null);
            onRefresh();
          }}
        />
      )}
    </>
  );
};

export default TicketList;
