import React, { useState } from 'react';
import { X, Wand2, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import OpenAI from 'openai';

const EmailComposer = ({ onClose, leads }) => {
  const { addNotification, setLoading } = useApp();
  const [selectedLead, setSelectedLead] = useState('');
  const [emailType, setEmailType] = useState('cold_outreach');
  const [companyInfo, setCompanyInfo] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const openai = new OpenAI({
    apiKey: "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",
    baseURL: "https://openrouter.ai/api/v1",
    dangerouslyAllowBrowser: true,
  });

  const emailTypes = [
    { value: 'cold_outreach', label: 'Cold Outreach' },
    { value: 'follow_up', label: 'Follow-up' },
    { value: 'partnership', label: 'Partnership Proposal' },
    { value: 'demo_request', label: 'Demo Request' }
  ];

  const generateEmail = async () => {
    if (!selectedLead) {
      addNotification('Please select a lead first', 'error');
      return;
    }

    const lead = leads.find(l => l.id === parseInt(selectedLead));
    if (!lead) return;

    setIsGenerating(true);
    try {
      const prompt = `Write a personalized ${emailType.replace('_', ' ')} email for:
      
Lead: ${lead.name}
Company: ${lead.company}
Job Title: ${lead.job_title}
${companyInfo ? `Additional Company Info: ${companyInfo}` : ''}

Email Type: ${emailTypes.find(t => t.value === emailType)?.label}

Requirements:
- Keep it concise (under 150 words)
- Make it personal and relevant
- Include a clear call-to-action
- Professional but friendly tone
- Don't use placeholders - use actual names and company details

Write only the email body, no subject line.`;

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are an expert email copywriter specializing in B2B outreach. Write compelling, personalized emails that get responses."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        max_tokens: 300,
        temperature: 0.7,
      });

      const email = completion.choices[0]?.message?.content || '';
      setGeneratedEmail(email);
      addNotification('Email generated successfully!', 'success');
    } catch (error) {
      console.error('Error generating email:', error);
      addNotification('Failed to generate email. Please try again.', 'error');
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedEmail);
    addNotification('Email copied to clipboard!', 'success');
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px' }}>
        <div className="flex-between" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '600' }}>AI Email Composer</h2>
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

        <div className="grid grid-2" style={{ marginBottom: '24px' }}>
          <div className="form-group">
            <label className="form-label">Select Lead *</label>
            <select
              value={selectedLead}
              onChange={(e) => setSelectedLead(e.target.value)}
              className="form-input"
              required
            >
              <option value="">Choose a lead...</option>
              {leads.map((lead) => (
                <option key={lead.id} value={lead.id}>
                  {lead.name} - {lead.company}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Email Type</label>
            <select
              value={emailType}
              onChange={(e) => setEmailType(e.target.value)}
              className="form-input"
            >
              {emailTypes.map((type) => (
                <option key={type.value} value={type.value}>
                  {type.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-group" style={{ marginBottom: '24px' }}>
          <label className="form-label">Additional Company Information (Optional)</label>
          <textarea
            value={companyInfo}
            onChange={(e) => setCompanyInfo(e.target.value)}
            className="form-textarea"
            placeholder="Any specific details about their company, recent news, or pain points you want to mention..."
            style={{ minHeight: '80px' }}
          />
        </div>

        <button 
          onClick={generateEmail}
          disabled={!selectedLead || isGenerating}
          className="btn btn-primary"
          style={{ marginBottom: '24px', width: '100%' }}
        >
          <Wand2 size={16} />
          {isGenerating ? 'Generating Email...' : 'Generate Personalized Email'}
        </button>

        {generatedEmail && (
          <div className="card" style={{ backgroundColor: '#f9fafb', marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '12px' }}>
              Generated Email:
            </h3>
            <div style={{ 
              whiteSpace: 'pre-wrap', 
              lineHeight: '1.6',
              marginBottom: '16px',
              padding: '16px',
              backgroundColor: 'white',
              borderRadius: '8px',
              border: '1px solid #e5e7eb'
            }}>
              {generatedEmail}
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button 
                onClick={copyToClipboard}
                className="btn btn-secondary"
              >
                Copy to Clipboard
              </button>
              <button 
                onClick={generateEmail}
                className="btn btn-primary"
                disabled={isGenerating}
              >
                <Wand2 size={16} />
                Regenerate
              </button>
            </div>
          </div>
        )}

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button onClick={onClose} className="btn btn-secondary">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailComposer;