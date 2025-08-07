import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Calendar as CalendarIcon, Clock, Users, Plus, ExternalLink } from 'lucide-react';

const Calendar = () => {
  const { events, addEvent, leads, addNotification } = useApp();
  const [showEventForm, setShowEventForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    lead_id: '',
    start_time: '',
    end_time: '',
    notes: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const selectedLead = leads.find(l => l.id === parseInt(formData.lead_id));
    
    addEvent({
      ...formData,
      attendees: selectedLead ? [selectedLead.email] : [],
      lead_name: selectedLead ? selectedLead.name : '',
      lead_company: selectedLead ? selectedLead.company : ''
    });
    
    addNotification('Meeting scheduled successfully!', 'success');
    setShowEventForm(false);
    setFormData({
      title: '',
      lead_id: '',
      start_time: '',
      end_time: '',
      notes: ''
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const formatDateTime = (dateTime) => {
    return new Date(dateTime).toLocaleString();
  };

  const getUpcomingEvents = () => {
    const now = new Date();
    return events
      .filter(event => new Date(event.start_time) > now)
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time));
  };

  const getPastEvents = () => {
    const now = new Date();
    return events
      .filter(event => new Date(event.start_time) <= now)
      .sort((a, b) => new Date(b.start_time) - new Date(a.start_time));
  };

  const upcomingEvents = getUpcomingEvents();
  const pastEvents = getPastEvents();

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
          Calendar & Scheduling
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Manage your meetings and automate scheduling with prospects
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-3" style={{ marginBottom: '32px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <CalendarIcon size={24} style={{ color: '#667eea', margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>
            {upcomingEvents.length}
          </h3>
          <p style={{ color: '#6b7280' }}>Upcoming Meetings</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Users size={24} style={{ color: '#10b981', margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>
            {events.length}
          </h3>
          <p style={{ color: '#6b7280' }}>Total Meetings</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Clock size={24} style={{ color: '#f59e0b', margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>
            {events.length * 30}m
          </h3>
          <p style={{ color: '#6b7280' }}>Meeting Time</p>
        </div>
      </div>

      {/* Calendar Integration */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
          Calendar Integration
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '16px' }}>
          Connect your calendar to enable automated scheduling and availability checking
        </p>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <button className="btn btn-primary">
            <ExternalLink size={16} />
            Connect Google Calendar
          </button>
          <button className="btn btn-secondary">
            <ExternalLink size={16} />
            Connect Outlook
          </button>
          <button className="btn btn-secondary">
            <ExternalLink size={16} />
            Connect Calendly
          </button>
        </div>
      </div>

      {/* Events Management */}
      <div className="grid grid-2" style={{ gap: '32px' }}>
        {/* Upcoming Events */}
        <div className="card">
          <div className="flex-between" style={{ marginBottom: '24px' }}>
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Upcoming Meetings</h2>
            <button 
              onClick={() => setShowEventForm(true)}
              className="btn btn-primary"
            >
              <Plus size={16} />
              Schedule Meeting
            </button>
          </div>

          {upcomingEvents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <CalendarIcon size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
              <h3 style={{ marginBottom: '8px' }}>No upcoming meetings</h3>
              <p>Schedule a meeting with your prospects</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {upcomingEvents.map((event) => (
                <div 
                  key={event.id}
                  style={{ 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '8px', 
                    padding: '16px',
                    borderLeft: '4px solid #667eea'
                  }}
                >
                  <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                    {event.title}
                  </h3>
                  {event.lead_name && (
                    <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '4px' }}>
                      with {event.lead_name} from {event.lead_company}
                    </p>
                  )}
                  <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '8px' }}>
                    <Clock size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {formatDateTime(event.start_time)} - {formatDateTime(event.end_time)}
                  </p>
                  {event.notes && (
                    <p style={{ fontSize: '14px' }}>{event.notes}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Past Events */}
        <div className="card">
          <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '24px' }}>
            Past Meetings
          </h2>

          {pastEvents.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              <Users size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
              <p>No past meetings</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {pastEvents.slice(0, 5).map((event) => (
                <div 
                  key={event.id}
                  style={{ 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '8px', 
                    padding: '16px',
                    borderLeft: '4px solid #10b981',
                    opacity: 0.8
                  }}
                >
                  <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
                    {event.title}
                  </h3>
                  {event.lead_name && (
                    <p style={{ color: '#6b7280', fontSize: '14px', marginBottom: '4px' }}>
                      with {event.lead_name} from {event.lead_company}
                    </p>
                  )}
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    <Clock size={14} style={{ display: 'inline', marginRight: '4px' }} />
                    {formatDateTime(event.start_time)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Schedule Meeting Modal */}
      {showEventForm && (
        <div className="modal-overlay" onClick={() => setShowEventForm(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="flex-between" style={{ marginBottom: '24px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Schedule New Meeting</h2>
              <button 
                onClick={() => setShowEventForm(false)}
                style={{ 
                  background: 'none', 
                  border: 'none', 
                  cursor: 'pointer',
                  padding: '4px'
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Meeting Title *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Demo Call with John Smith"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Select Lead</label>
                <select
                  name="lead_id"
                  value={formData.lead_id}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">Choose a lead...</option>
                  {leads.map((lead) => (
                    <option key={lead.id} value={lead.id}>
                      {lead.name} - {lead.company}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-2">
                <div className="form-group">
                  <label className="form-label">Start Time *</label>
                  <input
                    type="datetime-local"
                    name="start_time"
                    value={formData.start_time}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">End Time *</label>
                  <input
                    type="datetime-local"
                    name="end_time"
                    value={formData.end_time}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Meeting Notes</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  className="form-textarea"
                  placeholder="Add any notes or agenda items..."
                  style={{ minHeight: '80px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                <button 
                  type="button" 
                  onClick={() => setShowEventForm(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Schedule Meeting
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;