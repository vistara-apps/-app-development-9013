import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Search, Plus, ExternalLink, Mail, CheckCircle, XCircle } from 'lucide-react';
import LeadModal from '../components/LeadModal';

const LeadGeneration = () => {
  const { leads, addLead, updateLead, loading, setLoading, addNotification } = useApp();
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [scrapingUrl, setScrapingUrl] = useState('');

  // Mock data for demonstration
  const mockLeads = [
    {
      name: 'John Smith',
      email: 'john.smith@techcorp.com',
      company: 'TechCorp',
      job_title: 'VP of Engineering',
      linkedin_url: 'https://linkedin.com/in/johnsmith',
      website_url: 'https://techcorp.com'
    },
    {
      name: 'Sarah Johnson',
      email: 'sarah.j@innovate.io',
      company: 'Innovate.io',
      job_title: 'CTO',
      linkedin_url: 'https://linkedin.com/in/sarahjohnson',
      website_url: 'https://innovate.io'
    },
    {
      name: 'Mike Davis',
      email: 'mike@startup.co',
      company: 'Startup Co',
      job_title: 'Founder',
      linkedin_url: 'https://linkedin.com/in/mikedavis',
      website_url: 'https://startup.co'
    }
  ];

  const handleScrapeWebsite = async () => {
    if (!scrapingUrl) return;
    
    setLoading(true);
    try {
      // Simulate scraping delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Add mock scraped leads
      mockLeads.forEach(leadData => {
        addLead(leadData);
      });
      
      addNotification(`Successfully scraped ${mockLeads.length} leads from website`, 'success');
      setScrapingUrl('');
    } catch (error) {
      addNotification('Failed to scrape website', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyEmail = async (leadId, email) => {
    setLoading(true);
    try {
      // Simulate email verification
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const isValid = Math.random() > 0.2; // 80% success rate
      updateLead(leadId, { email_verified: isValid });
      
      addNotification(
        isValid ? 'Email verified successfully' : 'Email verification failed',
        isValid ? 'success' : 'error'
      );
    } catch (error) {
      addNotification('Email verification failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const filteredLeads = leads.filter(lead =>
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
          Lead Generation
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Discover and verify potential leads for your outreach campaigns
        </p>
      </div>

      {/* Scraping Tools */}
      <div className="card" style={{ marginBottom: '32px' }}>
        <h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>
          Website & LinkedIn Scraping
        </h2>
        <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
          <input
            type="url"
            placeholder="Enter website URL or LinkedIn profile..."
            value={scrapingUrl}
            onChange={(e) => setScrapingUrl(e.target.value)}
            className="form-input"
            style={{ flex: 1 }}
          />
          <button 
            onClick={handleScrapeWebsite}
            disabled={loading || !scrapingUrl}
            className="btn btn-primary"
          >
            {loading ? 'Scraping...' : 'Scrape Leads'}
          </button>
        </div>
        <p style={{ color: '#6b7280', fontSize: '14px' }}>
          Extract contact information and background data from websites and LinkedIn profiles
        </p>
      </div>

      {/* Lead Management */}
      <div className="card">
        <div className="flex-between" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Your Leads</h2>
          <button 
            onClick={() => setShowModal(true)}
            className="btn btn-primary"
          >
            <Plus size={16} />
            Add Lead Manually
          </button>
        </div>

        {/* Search */}
        <div style={{ position: 'relative', marginBottom: '24px' }}>
          <Search 
            size={20} 
            style={{ 
              position: 'absolute', 
              left: '12px', 
              top: '50%', 
              transform: 'translateY(-50%)',
              color: '#6b7280'
            }} 
          />
          <input
            type="text"
            placeholder="Search leads..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-input"
            style={{ paddingLeft: '44px' }}
          />
        </div>

        {/* Leads Table */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Name</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Company</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Title</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Email</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Status</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.map((lead) => (
                <tr key={lead.id} style={{ borderBottom: '1px solid #f3f4f6' }}>
                  <td style={{ padding: '12px' }}>
                    <div>
                      <div style={{ fontWeight: '500' }}>{lead.name}</div>
                      {lead.linkedin_url && (
                        <a 
                          href={lead.linkedin_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: '#667eea', fontSize: '12px', textDecoration: 'none' }}
                        >
                          LinkedIn Profile
                        </a>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div>
                      <div>{lead.company}</div>
                      {lead.website_url && (
                        <a 
                          href={lead.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: '#667eea', fontSize: '12px', textDecoration: 'none' }}
                        >
                          <ExternalLink size={12} style={{ display: 'inline', marginRight: '4px' }} />
                          Website
                        </a>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>{lead.job_title}</td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {lead.email}
                      {lead.email_verified === true && (
                        <CheckCircle size={16} style={{ color: '#10b981' }} />
                      )}
                      {lead.email_verified === false && (
                        <XCircle size={16} style={{ color: '#ef4444' }} />
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <span className={`status-badge ${
                      lead.email_verified === true ? 'status-replied' : 
                      lead.email_verified === false ? 'status-bounced' : 'status-pending'
                    }`}>
                      {lead.email_verified === true ? 'Verified' : 
                       lead.email_verified === false ? 'Invalid' : 'Unverified'}
                    </span>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {lead.email_verified === undefined && (
                        <button
                          onClick={() => handleVerifyEmail(lead.id, lead.email)}
                          className="btn"
                          style={{ 
                            padding: '6px 12px', 
                            fontSize: '12px',
                            background: '#f59e0b',
                            color: 'white'
                          }}
                        >
                          <Mail size={12} />
                          Verify
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredLeads.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px', color: '#6b7280' }}>
              {leads.length === 0 
                ? 'No leads found. Start by scraping a website or adding leads manually.'
                : 'No leads match your search criteria.'
              }
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <LeadModal 
          onClose={() => setShowModal(false)}
          onSave={(leadData) => {
            addLead(leadData);
            setShowModal(false);
            addNotification('Lead added successfully', 'success');
          }}
        />
      )}
    </div>
  );
};

export default LeadGeneration;