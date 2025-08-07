import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Plus, Mail, Send, Users, BarChart } from 'lucide-react';
import CampaignModal from '../components/CampaignModal';
import EmailComposer from '../components/EmailComposer';

const EmailCampaigns = () => {
  const { campaigns, leads, addCampaign, updateCampaign, addNotification } = useApp();
  const [showCampaignModal, setShowCampaignModal] = useState(false);
  const [showEmailComposer, setShowEmailComposer] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  const handleLaunchCampaign = (campaignId) => {
    updateCampaign(campaignId, { status: 'active', sent_date: new Date().toISOString() });
    addNotification('Campaign launched successfully!', 'success');
  };

  const getCampaignStats = (campaign) => {
    const totalSent = campaign.leads_count || 0;
    const responses = Math.floor(totalSent * 0.15); // Mock 15% response rate
    const opens = Math.floor(totalSent * 0.45); // Mock 45% open rate
    
    return { totalSent, responses, opens };
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
          Email Campaigns
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Create and manage personalized email outreach campaigns
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-3" style={{ marginBottom: '32px' }}>
        <div className="card" style={{ textAlign: 'center' }}>
          <Mail size={24} style={{ color: '#667eea', margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>
            {campaigns.filter(c => c.status === 'active').length}
          </h3>
          <p style={{ color: '#6b7280' }}>Active Campaigns</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <Send size={24} style={{ color: '#10b981', margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>
            {campaigns.reduce((total, c) => total + (c.leads_count || 0), 0)}
          </h3>
          <p style={{ color: '#6b7280' }}>Emails Sent</p>
        </div>
        <div className="card" style={{ textAlign: 'center' }}>
          <BarChart size={24} style={{ color: '#f59e0b', margin: '0 auto 12px' }} />
          <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '4px' }}>
            23%
          </h3>
          <p style={{ color: '#6b7280' }}>Avg Response Rate</p>
        </div>
      </div>

      {/* AI Email Composer */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
          AI-Powered Email Composer
        </h2>
        <p style={{ color: '#6b7280', marginBottom: '16px' }}>
          Generate personalized email templates using AI that adapt to each lead's background and company
        </p>
        <button 
          onClick={() => setShowEmailComposer(true)}
          className="btn btn-primary"
        >
          <Mail size={16} />
          Compose Email with AI
        </button>
      </div>

      {/* Campaigns List */}
      <div className="card">
        <div className="flex-between" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Your Campaigns</h2>
          <button 
            onClick={() => setShowCampaignModal(true)}
            className="btn btn-primary"
          >
            <Plus size={16} />
            Create Campaign
          </button>
        </div>

        {campaigns.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
            <Mail size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
            <h3 style={{ marginBottom: '8px' }}>No campaigns yet</h3>
            <p>Create your first email campaign to start reaching out to leads</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {campaigns.map((campaign) => {
              const stats = getCampaignStats(campaign);
              return (
                <div 
                  key={campaign.id} 
                  style={{ 
                    border: '1px solid #e5e7eb', 
                    borderRadius: '8px', 
                    padding: '20px' 
                  }}
                >
                  <div className="flex-between" style={{ marginBottom: '12px' }}>
                    <div>
                      <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
                        {campaign.name}
                      </h3>
                      <p style={{ color: '#6b7280' }}>{campaign.subject}</p>
                    </div>
                    <span className={`status-badge ${
                      campaign.status === 'active' ? 'status-sent' : 
                      campaign.status === 'completed' ? 'status-replied' : 'status-pending'
                    }`}>
                      {campaign.status}
                    </span>
                  </div>

                  <div className="grid grid-3" style={{ marginBottom: '16px' }}>
                    <div>
                      <span style={{ color: '#6b7280', fontSize: '14px' }}>Sent</span>
                      <div style={{ fontSize: '20px', fontWeight: '600' }}>{stats.totalSent}</div>
                    </div>
                    <div>
                      <span style={{ color: '#6b7280', fontSize: '14px' }}>Opens</span>
                      <div style={{ fontSize: '20px', fontWeight: '600' }}>{stats.opens}</div>
                    </div>
                    <div>
                      <span style={{ color: '#6b7280', fontSize: '14px' }}>Responses</span>
                      <div style={{ fontSize: '20px', fontWeight: '600' }}>{stats.responses}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '12px' }}>
                    {campaign.status === 'draft' && (
                      <button 
                        onClick={() => handleLaunchCampaign(campaign.id)}
                        className="btn btn-success"
                        style={{ fontSize: '14px', padding: '8px 16px' }}
                      >
                        <Send size={14} />
                        Launch Campaign
                      </button>
                    )}
                    <button 
                      onClick={() => setSelectedCampaign(campaign)}
                      className="btn btn-secondary"
                      style={{ fontSize: '14px', padding: '8px 16px' }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {showCampaignModal && (
        <CampaignModal 
          onClose={() => setShowCampaignModal(false)}
          onSave={(campaignData) => {
            addCampaign(campaignData);
            setShowCampaignModal(false);
            addNotification('Campaign created successfully', 'success');
          }}
          leads={leads}
        />
      )}

      {showEmailComposer && (
        <EmailComposer 
          onClose={() => setShowEmailComposer(false)}
          leads={leads}
        />
      )}
    </div>
  );
};

export default EmailCampaigns;