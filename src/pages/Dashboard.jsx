import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Users, Mail, Calendar, TrendingUp, ArrowRight } from 'lucide-react';

const Dashboard = () => {
  const { leads, campaigns, events } = useApp();

  const stats = [
    { 
      title: 'Total Leads', 
      value: leads.length, 
      icon: Users, 
      color: '#667eea',
      link: '/leads'
    },
    { 
      title: 'Active Campaigns', 
      value: campaigns.filter(c => c.status === 'active').length, 
      icon: Mail, 
      color: '#10b981',
      link: '/campaigns'
    },
    { 
      title: 'Scheduled Meetings', 
      value: events.length, 
      icon: Calendar, 
      color: '#f59e0b',
      link: '/calendar'
    },
    { 
      title: 'Response Rate', 
      value: '24%', 
      icon: TrendingUp, 
      color: '#ef4444'
    }
  ];

  const recentActivity = [
    { type: 'lead', message: 'New lead added: John Smith from TechCorp', time: '2 hours ago' },
    { type: 'email', message: 'Email campaign "Q1 Outreach" sent to 50 leads', time: '4 hours ago' },
    { type: 'meeting', message: 'Meeting scheduled with Sarah Johnson', time: '1 day ago' },
    { type: 'response', message: 'Received response from Mike Davis', time: '2 days ago' }
  ];

  return (
    <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container" style={{ padding: '40px 20px' }}>
        {/* Hero Section */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ 
            fontSize: '48px', 
            fontWeight: '700', 
            color: 'white', 
            marginBottom: '16px',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Welcome to Agentify
          </h1>
          <p style={{ 
            fontSize: '20px', 
            color: 'rgba(255,255,255,0.9)', 
            marginBottom: '32px',
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            Automate your entire outreach system - from lead generation to call scheduling
          </p>
          <Link to="/leads" className="btn btn-secondary" style={{ fontSize: '16px', padding: '16px 32px' }}>
            Get Started <ArrowRight size={20} />
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-2" style={{ marginBottom: '40px' }}>
          {stats.map((stat, index) => (
            <div key={index} className="card" style={{ textAlign: 'center' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                marginBottom: '16px' 
              }}>
                <div style={{ 
                  padding: '16px', 
                  borderRadius: '50%', 
                  backgroundColor: `${stat.color}20`,
                  marginBottom: '16px'
                }}>
                  <stat.icon size={32} style={{ color: stat.color }} />
                </div>
              </div>
              <h3 style={{ fontSize: '36px', fontWeight: '700', color: '#1f2937', marginBottom: '8px' }}>
                {stat.value}
              </h3>
              <p style={{ color: '#6b7280', fontSize: '16px', marginBottom: '16px' }}>
                {stat.title}
              </p>
              {stat.link && (
                <Link to={stat.link} style={{ 
                  color: stat.color, 
                  textDecoration: 'none', 
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}>
                  View Details <ArrowRight size={16} />
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="card">
          <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '24px', color: '#1f2937' }}>
            Recent Activity
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentActivity.map((activity, index) => (
              <div key={index} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '16px',
                backgroundColor: '#f9fafb',
                borderRadius: '8px'
              }}>
                <span style={{ color: '#374151' }}>{activity.message}</span>
                <span style={{ color: '#6b7280', fontSize: '14px' }}>{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;