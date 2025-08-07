import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const addLead = (lead) => {
    const newLead = {
      id: Date.now(),
      ...lead,
      created_at: new Date().toISOString(),
      outreach_attempts: []
    };
    setLeads(prev => [...prev, newLead]);
    return newLead;
  };

  const updateLead = (id, updates) => {
    setLeads(prev => prev.map(lead => 
      lead.id === id ? { ...lead, ...updates } : lead
    ));
  };

  const addCampaign = (campaign) => {
    const newCampaign = {
      id: Date.now(),
      ...campaign,
      created_at: new Date().toISOString(),
      status: 'draft'
    };
    setCampaigns(prev => [...prev, newCampaign]);
    return newCampaign;
  };

  const updateCampaign = (id, updates) => {
    setCampaigns(prev => prev.map(campaign => 
      campaign.id === id ? { ...campaign, ...updates } : campaign
    ));
  };

  const addEvent = (event) => {
    const newEvent = {
      id: Date.now(),
      ...event,
      created_at: new Date().toISOString()
    };
    setEvents(prev => [...prev, newEvent]);
    return newEvent;
  };

  const addNotification = (message, type = 'info') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date().toISOString()
    };
    setNotifications(prev => [...prev, notification]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  };

  const value = {
    leads,
    campaigns,
    events,
    loading,
    notifications,
    setLoading,
    addLead,
    updateLead,
    addCampaign,
    updateCampaign,
    addEvent,
    addNotification
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};