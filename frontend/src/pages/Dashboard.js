import React, { useState, useEffect } from 'react';
import { ticketAPI } from '../api/api';
import TicketForm from '../components/TicketForm';
import TicketList from '../components/TicketList';
import './Dashboard.css';

const Dashboard = ({ userRole }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    fetchTickets();
  }, [refreshKey]);

  const fetchTickets = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await ticketAPI.getTickets();
      setTickets(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch tickets');
    } finally {
      setLoading(false);
    }
  };

  const handleTicketCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  const handleRefresh = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="dashboard">
      <div className="container">
        <div className="dashboard-header">
          <h1>Dashboard</h1>
          <button className="refresh-btn" onClick={handleRefresh}>
            🔄 Refresh
          </button>
        </div>

        {error && <div className="alert alert-danger">{error}</div>}

        <div className="dashboard-content">
          {userRole === 'employee' && (
            <div className="create-section">
              <h2>Create New Ticket</h2>
              <TicketForm onTicketCreated={handleTicketCreated} />
            </div>
          )}

          <div className="tickets-section">
            <h2>
              {userRole === 'employee' ? 'My Tickets' : 'All Tickets'}
              <span className="ticket-count">({tickets.length})</span>
            </h2>
            
            {loading ? (
              <div className="loading">Loading tickets...</div>
            ) : tickets.length === 0 ? (
              <div className="no-tickets">No tickets found</div>
            ) : (
              <TicketList 
                tickets={tickets} 
                userRole={userRole} 
                onRefresh={handleRefresh}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
