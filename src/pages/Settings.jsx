import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { User, Mail, Key, Bell, Globe } from 'lucide-react';

const Settings = () => {
  const { addNotification } = useApp();
  const [settings, setSettings] = useState({
    profile: {
      name: 'John Doe',
      email: 'john@example.com',
      company: 'My Company',
      website: 'https://mycompany.com'
    },
    email: {
      smtp_host: '',
      smtp_port: '587',
      smtp_username: '',
      smtp_password: '',
      from_name: 'John Doe',
      from_email: 'john@example.com'
    },
    integrations: {
      linkedin_connected: false,
      google_calendar_connected: false,
      hunter_api_key: '',
      openai_api_key: ''
    },
    notifications: {
      email_campaigns: true,
      new_responses: true,
      scheduled_meetings: true,
      weekly_reports: false
    }
  });

  const handleSave = (section) => {
    addNotification(`${section} settings saved successfully!`, 'success');
  };

  const handleChange = (section, field, value) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px' }}>
          Settings
        </h1>
        <p style={{ color: '#6b7280', fontSize: '16px' }}>
          Configure your account, integrations, and preferences
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {/* Profile Settings */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <User size={24} style={{ color: '#667eea' }} />
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Profile Settings</h2>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                value={settings.profile.name}
                onChange={(e) => handleChange('profile', 'name', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                value={settings.profile.email}
                onChange={(e) => handleChange('profile', 'email', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Company</label>
              <input
                type="text"
                value={settings.profile.company}
                onChange={(e) => handleChange('profile', 'company', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Website</label>
              <input
                type="url"
                value={settings.profile.website}
                onChange={(e) => handleChange('profile', 'website', e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <button 
            onClick={() => handleSave('Profile')}
            className="btn btn-primary"
          >
            Save Profile
          </button>
        </div>

        {/* Email Settings */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <Mail size={24} style={{ color: '#667eea' }} />
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Email Settings</h2>
          </div>

          <div className="grid grid-2">
            <div className="form-group">
              <label className="form-label">SMTP Host</label>
              <input
                type="text"
                value={settings.email.smtp_host}
                onChange={(e) => handleChange('email', 'smtp_host', e.target.value)}
                className="form-input"
                placeholder="smtp.gmail.com"
              />
            </div>

            <div className="form-group">
              <label className="form-label">SMTP Port</label>
              <input
                type="text"
                value={settings.email.smtp_port}
                onChange={(e) => handleChange('email', 'smtp_port', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">SMTP Username</label>
              <input
                type="text"
                value={settings.email.smtp_username}
                onChange={(e) => handleChange('email', 'smtp_username', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">SMTP Password</label>
              <input
                type="password"
                value={settings.email.smtp_password}
                onChange={(e) => handleChange('email', 'smtp_password', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">From Name</label>
              <input
                type="text"
                value={settings.email.from_name}
                onChange={(e) => handleChange('email', 'from_name', e.target.value)}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="form-label">From Email</label>
              <input
                type="email"
                value={settings.email.from_email}
                onChange={(e) => handleChange('email', 'from_email', e.target.value)}
                className="form-input"
              />
            </div>
          </div>

          <button 
            onClick={() => handleSave('Email')}
            className="btn btn-primary"
          >
            Save Email Settings
          </button>
        </div>

        {/* API Integrations */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <Key size={24} style={{ color: '#667eea' }} />
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>API Integrations</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
              <div>
                <h3 style={{ fontWeight: '600', marginBottom: '4px' }}>LinkedIn Sales Navigator</h3>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>Connect to scrape lead data from LinkedIn</p>
              </div>
              <button className={`btn ${settings.integrations.linkedin_connected ? 'btn-success' : 'btn-primary'}`}>
                {settings.integrations.linkedin_connected ? 'Connected' : 'Connect'}
              </button>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: '#f9fafb', borderRadius: '8px' }}>
              <div>
                <h3 style={{ fontWeight: '600', marginBottom: '4px' }}>Google Calendar</h3>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>Sync meetings and availability</p>
              </div>
              <button className={`btn ${settings.integrations.google_calendar_connected ? 'btn-success' : 'btn-primary'}`}>
                {settings.integrations.google_calendar_connected ? 'Connected' : 'Connect'}
              </button>
            </div>

            <div className="form-group">
              <label className="form-label">Hunter.io API Key</label>
              <input
                type="password"
                value={settings.integrations.hunter_api_key}
                onChange={(e) => handleChange('integrations', 'hunter_api_key', e.target.value)}
                className="form-input"
                placeholder="Enter your Hunter.io API key for email verification"
              />
            </div>

            <div className="form-group">
              <label className="form-label">OpenAI API Key</label>
              <input
                type="password"
                value={settings.integrations.openai_api_key}
                onChange={(e) => handleChange('integrations', 'openai_api_key', e.target.value)}
                className="form-input"
                placeholder="Enter your OpenAI API key for AI email generation"
              />
            </div>
          </div>

          <button 
            onClick={() => handleSave('Integration')}
            className="btn btn-primary"
          >
            Save Integrations
          </button>
        </div>

        {/* Notification Settings */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
            <Bell size={24} style={{ color: '#667eea' }} />
            <h2 style={{ fontSize: '20px', fontWeight: '600' }}>Notification Preferences</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {Object.entries(settings.notifications).map(([key, value]) => (
              <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontWeight: '500', marginBottom: '4px' }}>
                    {key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    {key === 'email_campaigns' && 'Get notified when email campaigns are sent'}
                    {key === 'new_responses' && 'Get notified when you receive email responses'}
                    {key === 'scheduled_meetings' && 'Get notified about upcoming meetings'}
                    {key === 'weekly_reports' && 'Receive weekly performance reports'}
                  </p>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => handleChange('notifications', key, e.target.checked)}
                    style={{ marginRight: '8px' }}
                  />
                  <span>{value ? 'Enabled' : 'Disabled'}</span>
                </label>
              </div>
            ))}
          </div>

          <button 
            onClick={() => handleSave('Notification')}
            className="btn btn-primary"
          >
            Save Notifications
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;