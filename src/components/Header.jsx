import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bot, Users, Mail, Calendar, Settings, CreditCard } from 'lucide-react';

const Header = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Bot },
    { path: '/leads', label: 'Lead Generation', icon: Users },
    { path: '/campaigns', label: 'Email Campaigns', icon: Mail },
    { path: '/calendar', label: 'Calendar', icon: Calendar },
    { path: '/pricing', label: 'Pricing', icon: CreditCard },
    { path: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <header style={{ 
      background: 'white', 
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)', 
      position: 'sticky', 
      top: 0, 
      zIndex: 100 
    }}>
      <div className="container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '16px 0' 
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
            <Link to="/" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '12px', 
              textDecoration: 'none', 
              color: '#667eea',
              fontSize: '24px',
              fontWeight: '700'
            }}>
              <Bot size={32} />
              Agentify
            </Link>
            
            <nav style={{ display: 'flex', gap: '24px' }}>
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    textDecoration: 'none',
                    color: location.pathname === path ? '#667eea' : '#6b7280',
                    fontWeight: location.pathname === path ? '600' : '400',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    backgroundColor: location.pathname === path ? '#f3f4f6' : 'transparent',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Icon size={18} />
                  {label}
                </Link>
              ))}
            </nav>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;