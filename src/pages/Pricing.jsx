import React, { useState } from 'react';
import { Check, Zap, Crown, Rocket } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');
  const { createSession } = usePaymentContext();
  const [paymentStatus, setPaymentStatus] = useState({});

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      icon: Zap,
      price: { monthly: 29, yearly: 290 },
      description: 'Perfect for solo founders and small teams',
      features: [
        '100 leads per month',
        'Basic email verification',
        '3 email campaigns',
        'LinkedIn scraping',
        'Email templates',
        'Basic analytics'
      ],
      popular: false
    },
    {
      id: 'pro',
      name: 'Professional',
      icon: Crown,
      price: { monthly: 79, yearly: 790 },
      description: 'Best for growing businesses',
      features: [
        '500 leads per month',
        'Advanced email verification',
        'Unlimited email campaigns',
        'AI-powered email generation',
        'Calendar integration',
        'Advanced analytics',
        'A/B testing',
        'Priority support'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      icon: Rocket,
      price: { monthly: 199, yearly: 1990 },
      description: 'For large teams and agencies',
      features: [
        'Unlimited leads',
        'Premium email verification',
        'Unlimited everything',
        'Custom AI models',
        'White-label solution',
        'Dedicated support',
        'Custom integrations',
        'SLA guarantee'
      ],
      popular: false
    }
  ];

  const handleSubscribe = async (plan) => {
    try {
      setPaymentStatus({ [plan.id]: 'processing' });
      
      // Create payment session with the plan price
      const amount = `$${plan.price[billingCycle]}`;
      await createSession(); // This will use the amount from the payment context
      
      setPaymentStatus({ [plan.id]: 'success' });
      
      // Simulate subscription activation
      setTimeout(() => {
        setPaymentStatus({});
        alert(`Successfully subscribed to ${plan.name} plan!`);
      }, 2000);
      
    } catch (error) {
      setPaymentStatus({ [plan.id]: 'error' });
      console.error('Payment failed:', error);
      
      setTimeout(() => {
        setPaymentStatus({});
      }, 3000);
    }
  };

  const getButtonText = (planId) => {
    const status = paymentStatus[planId];
    switch (status) {
      case 'processing':
        return 'Processing...';
      case 'success':
        return 'Subscribed!';
      case 'error':
        return 'Try Again';
      default:
        return 'Get Started';
    }
  };

  const getButtonClass = (planId) => {
    const status = paymentStatus[planId];
    switch (status) {
      case 'processing':
        return 'btn btn-secondary';
      case 'success':
        return 'btn btn-success';
      case 'error':
        return 'btn btn-danger';
      default:
        return 'btn btn-primary';
    }
  };

  return (
    <div style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', minHeight: 'calc(100vh - 80px)' }}>
      <div className="container" style={{ padding: '60px 20px' }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ 
            fontSize: '48px', 
            fontWeight: '700', 
            color: 'white', 
            marginBottom: '16px',
            textShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            Choose Your Plan
          </h1>
          <p style={{ 
            fontSize: '20px', 
            color: 'rgba(255,255,255,0.9)', 
            marginBottom: '32px',
            maxWidth: '600px',
            margin: '0 auto 32px'
          }}>
            Scale your outreach automation with the perfect plan for your business
          </p>

          {/* Billing Toggle */}
          <div style={{ 
            display: 'inline-flex', 
            background: 'rgba(255,255,255,0.2)', 
            borderRadius: '12px', 
            padding: '4px' 
          }}>
            <button
              onClick={() => setBillingCycle('monthly')}
              style={{
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                background: billingCycle === 'monthly' ? 'white' : 'transparent',
                color: billingCycle === 'monthly' ? '#667eea' : 'white',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              style={{
                padding: '12px 24px',
                border: 'none',
                borderRadius: '8px',
                background: billingCycle === 'yearly' ? 'white' : 'transparent',
                color: billingCycle === 'yearly' ? '#667eea' : 'white',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Yearly (Save 17%)
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-3" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {plans.map((plan) => (
            <div 
              key={plan.id}
              className="card"
              style={{ 
                position: 'relative',
                textAlign: 'center',
                border: plan.popular ? '3px solid #667eea' : '1px solid #e5e7eb',
                transform: plan.popular ? 'scale(1.05)' : 'scale(1)',
                zIndex: plan.popular ? 10 : 1
              }}
            >
              {plan.popular && (
                <div style={{
                  position: 'absolute',
                  top: '-12px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: '#667eea',
                  color: 'white',
                  padding: '6px 24px',
                  borderRadius: '20px',
                  fontSize: '14px',
                  fontWeight: '600'
                }}>
                  Most Popular
                </div>
              )}

              <div style={{ marginBottom: '24px' }}>
                <plan.icon size={32} style={{ color: '#667eea', margin: '0 auto 16px' }} />
                <h3 style={{ fontSize: '24px', fontWeight: '700', marginBottom: '8px' }}>
                  {plan.name}
                </h3>
                <p style={{ color: '#6b7280', fontSize: '14px' }}>
                  {plan.description}
                </p>
              </div>

              <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '48px', fontWeight: '700', color: '#1f2937' }}>
                    ${plan.price[billingCycle]}
                  </span>
                  <span style={{ color: '#6b7280' }}>
                    /{billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
                {billingCycle === 'yearly' && (
                  <p style={{ color: '#10b981', fontSize: '14px', marginTop: '4px' }}>
                    Save ${(plan.price.monthly * 12) - plan.price.yearly}/year
                  </p>
                )}
              </div>

              <div style={{ marginBottom: '32px', textAlign: 'left' }}>
                {plan.features.map((feature, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <Check size={16} style={{ color: '#10b981', flexShrink: 0 }} />
                    <span style={{ fontSize: '14px' }}>{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={() => handleSubscribe(plan)}
                disabled={paymentStatus[plan.id] === 'processing'}
                className={getButtonClass(plan.id)}
                style={{ width: '100%', fontSize: '16px', padding: '16px' }}
              >
                {getButtonText(plan.id)}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div style={{ maxWidth: '800px', margin: '80px auto 0', textAlign: 'center' }}>
          <h2 style={{ fontSize: '32px', fontWeight: '700', color: 'white', marginBottom: '40px' }}>
            Frequently Asked Questions
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
            <div className="card">
              <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>
                Can I change plans anytime?
              </h3>
              <p style={{ color: '#6b7280' }}>
                Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>
                Is there a free trial available?
              </h3>
              <p style={{ color: '#6b7280' }}>
                We offer a 14-day free trial for all plans. No credit card required to get started.
              </p>
            </div>
            
            <div className="card">
              <h3 style={{ fontWeight: '600', marginBottom: '8px' }}>
                What payment methods do you accept?
              </h3>
              <p style={{ color: '#6b7280' }}>
                We accept all major credit cards, PayPal, and cryptocurrency payments through our secure payment processor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;