import React, { useState } from 'react';
import { X } from 'lucide-react';

const CampaignModal = ({ onClose, onSave, leads }) => {
  const [formData, setFormData] = useState({
    name: '',
    subject: '',
    template: '',
    selectedLeads: []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      leads_count: formData.selectedLeads.length
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLeadSelection = (leadId) => {
    setFormData(prev => ({
      ...prev,
      selectedLeads: prev.selectedLeads.includes(leadId)
        ? prev.selectedLeads.filter(id => id !== leadId)
        : [...prev.selectedLeads, leadId]
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        <div className="flex-between" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Create New Campaign</h2>
          <button 
            onClick={onClose}
            style={{ 
              background: 'none', 
              border: 'none', 
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Campaign Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., Q1 Outreach Campaign"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Subject *</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g., Quick partnership opportunity"
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email Template *</label>
            <textarea
              name="template"
              value={formData.template}
              onChange={handleChange}
              className="form-textarea"
              placeholder="Hi {{name}},&#10;&#10;I noticed your work at {{company}} and thought you might be interested in...&#10;&#10;Best regards,&#10;Your Name"
              required
            />
            <small style={{ color: '#6b7280', fontSize: '12px' }}>
              Use variables like {'{{name}}'}, {'{{company}}'}, {'{{job_title}}'} for personalization
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Select Leads ({formData.selectedLeads.length} selected)</label>
            <div style={{ 
              border: '2px solid #e5e7eb', 
              borderRadius: '8px', 
              maxHeight: '200px', 
              overflowY: 'auto' 
            }}>
              {leads.length === 0 ? (
                <div style={{ padding: '20px', textAlign: 'center', color: '#6b7280' }}>
                  No leads available. Add some leads first.
                </div>
              ) : (
                leads.map((lead) => (
                  <div 
                    key={lead.id} 
                    style={{ 
                      padding: '12px', 
                      borderBottom: '1px solid #f3f4f6',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px'
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={formData.selectedLeads.includes(lead.id)}
                      onChange={() => handleLeadSelection(lead.id)}
                    />
                    <div>
                      <div style={{ fontWeight: '500' }}>{lead.name}</div>
                      <div style={{ fontSize: '14px', color: '#6b7280' }}>
                        {lead.job_title} at {lead.company}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button type="button" onClick={onClose} className="btn btn-secondary">
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={formData.selectedLeads.length === 0}
            >
              Create Campaign
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CampaignModal;