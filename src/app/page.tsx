"use client";

import { useState, useEffect } from 'react';
import { Play, RotateCcw, ShieldCheck, ChevronRight, ChevronDown, Check, Send, Globe, MessageSquare } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './CustomerView.css';

export default function CustomerDashboardWow() {
  const [demoState, setDemoState] = useState<'idle' | 'ingesting' | 'orchestrating' | 'guardrail' | 'generating' | 'complete'>('idle');
  const [nudge, setNudge] = useState<any>(null);
  const [showExplain, setShowExplain] = useState(false);
  const [engagementScore, setEngagementScore] = useState(75);
  const [showTrustPanel, setShowTrustPanel] = useState(false);
  
  const [chatMessage, setChatMessage] = useState('');
  const [chatResponses, setChatResponses] = useState<{role: string, text: string}[]>([]);
  const [chatLang, setChatLang] = useState<'EN' | 'HI'>('EN');
  const [chatLoading, setChatLoading] = useState(false);

  const handleChat = async () => {
    if (!chatMessage.trim()) return;
    setChatResponses(prev => [...prev, { role: 'user', text: chatMessage }]);
    setChatMessage('');
    setChatLoading(true);
    
    setTimeout(() => {
      const reply = chatLang === 'EN' 
        ? "I'm your SBI Sarathi. I'm analyzing your recent transactions to find the best opportunities for you."
        : "मैं आपका SBI सारथी हूँ। मैं आपके लिए सर्वोत्तम अवसर खोजने के लिए आपके हाल के लेन-देन का विश्लेषण कर रहा हूँ।";
      setChatResponses(prev => [...prev, { role: 'agent', text: reply }]);
      setChatLoading(false);
    }, 1500);
  };

  // Run the massive wow-factor animation sequence
  const runLiveDemo = async () => {
    setDemoState('ingesting');
    setNudge(null);
    setShowExplain(false);
    
    // Simulate pipeline stages visually before hitting backend
    setTimeout(() => setDemoState('orchestrating'), 2000);
    setTimeout(() => setDemoState('guardrail'), 4000);
    setTimeout(() => setDemoState('generating'), 6000);

    // Hit the backend concurrently
    try {
      const res = await fetch('/api/pipeline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenario: 'hike_approved' })
      });
      const data = await res.json();
      
      setTimeout(() => {
        setDemoState('complete');
        if (data.finalResult) {
          setNudge(data.finalResult);
        }
      }, 8000); // Settle after 8 seconds of animation
    } catch (err) {
      console.error(err);
      setDemoState('idle');
    }
  };

  const handleAction = async () => {
    if (nudge) {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId: nudge.eventId, action: 'accepted' })
      });
      setEngagementScore(prev => prev + 5);
      setNudge(null);
    }
  };

  // Agent Strip Helper
  const getStepClass = (step: string) => {
    const states = ['idle', 'ingesting', 'orchestrating', 'guardrail', 'generating', 'complete'];
    const currentIndex = states.indexOf(demoState);
    const stepIndex = states.indexOf(step);
    
    if (currentIndex > stepIndex) return 'complete';
    if (currentIndex === stepIndex) return 'active';
    return '';
  };

  const getProgressWidth = () => {
    const states = ['idle', 'ingesting', 'orchestrating', 'guardrail', 'generating', 'complete'];
    const index = states.indexOf(demoState);
    if (index === 0) return '0%';
    return `${((index - 1) / 4) * 100}%`;
  };

  return (
    <div className="dashboard-layout">
      {/* LEFT COLUMN: Main Stage */}
      <div className="flex flex-col gap-6">
        
        {/* Header & Controls */}
        <div className="flex justify-between items-center bg-white p-4 rounded-md shadow-sm border border-gray-100">
          <h1 className="text-xl font-bold text-primary">Customer Experience View</h1>
          <div className="flex gap-3">
            <button className="btn btn-secondary text-sm py-1" onClick={() => setShowTrustPanel(!showTrustPanel)}>
              <ShieldCheck size={16} /> Trust & Control
            </button>
            <button className="btn btn-secondary text-sm py-1" onClick={() => { setDemoState('idle'); setNudge(null); }}>
              <RotateCcw size={16} /> Reset
            </button>
            <button className="btn btn-primary text-sm py-1" onClick={runLiveDemo} disabled={demoState !== 'idle'}>
              <Play size={16} /> Play Live Demo
            </button>
          </div>
        </div>

        {/* Trust Panel Slide-down */}
        {showTrustPanel && (
          <div className="card bg-gray-50 border-primary border-t-4 animate-slide-in">
            <h3 className="font-bold flex items-center gap-2"><ShieldCheck className="text-primary"/> Privacy & Data Control</h3>
            <p className="text-sm text-muted mt-2">Manage how SBI Sarathi uses your data to provide proactive assistance.</p>
            <div className="mt-4 flex gap-4">
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked readOnly/> Transaction Analysis</label>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked readOnly/> Proactive Marketing</label>
            </div>
          </div>
        )}

        {/* The Wow Factor: Agent Activity Strip */}
        <div className="agent-strip mt-2">
          <div className="agent-line">
            <div className="agent-line-fill" style={{ width: getProgressWidth() }}></div>
          </div>
          
          <div className={`agent-step ${getStepClass('ingesting')}`}>
            <div className={`agent-dot ${getStepClass('ingesting')}`}></div>
            <span className="agent-label mt-1">Reading Activity</span>
          </div>
          <div className={`agent-step ${getStepClass('orchestrating')}`}>
            <div className={`agent-dot ${getStepClass('orchestrating')}`}></div>
            <span className="agent-label mt-1">Checking Relevance</span>
          </div>
          <div className={`agent-step ${getStepClass('guardrail')}`}>
            <div className={`agent-dot ${getStepClass('guardrail')}`}></div>
            <span className="agent-label mt-1">Confirming Compliance</span>
          </div>
          <div className={`agent-step ${getStepClass('generating')}`}>
            <div className={`agent-dot ${getStepClass('generating')}`}></div>
            <span className="agent-label mt-1">Preparing Update</span>
          </div>
          <div className={`agent-step ${getStepClass('complete')}`}>
            <div className={`agent-dot ${getStepClass('complete')}`}>
              {demoState === 'complete' && <Check size={12} color="white" />}
            </div>
            <span className="agent-label mt-1">Delivered</span>
          </div>
        </div>

        {/* Live Hero Card */}
        {nudge && (
          <div className="hero-card animate-slide-in">
            <div className="relative z-10">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-4 inline-block">
                Proactive Insight
              </span>
              <h2 className="text-2xl font-bold mb-2">We noticed a change in your income.</h2>
              <p className="text-lg opacity-90 mb-6">{nudge.message}</p>
              
              <div className="flex gap-4 mb-4">
                <button className="btn btn-accent" onClick={handleAction}>Show me a plan</button>
                <button className="btn bg-white/10 hover:bg-white/20 text-white border-none" onClick={() => setNudge(null)}>Not now</button>
              </div>

              <button className="text-sm opacity-80 flex items-center gap-1 hover:opacity-100 transition-opacity" onClick={() => setShowExplain(!showExplain)}>
                <ShieldCheck size={14} /> Why am I seeing this? <ChevronDown size={14} />
              </button>

              {showExplain && (
                <div className="explainability-box animate-slide-in">
                  <p><strong>Signal Detected:</strong> 2 consecutive salary credits with &gt;20% increase.</p>
                  <p><strong>Guardrail Approved:</strong> Customer has active DPDP consent and matching Risk Profile.</p>
                  <p><strong>AI Generation:</strong> Drafted via GenAI using 'Wealth Management' playbook template.</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Financial Snapshot */}
        <div className="card">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="font-bold text-lg">Financial Snapshot</h3>
              <p className="text-sm text-success font-medium">At this pace, you're on track to reach your savings goal 3 months early.</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted">Engagement Score</p>
              <p className="text-2xl font-bold text-primary">{engagementScore}</p>
            </div>
          </div>
          
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Savings', value: 450000 },
                { name: 'Investments', value: 120000 },
                { name: 'Spends', value: 65000 }
              ]} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                <Tooltip cursor={{fill: '#f4f7f9'}} />
                <Bar dataKey="value" fill="var(--primary-light)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Sidebar */}
      <div className="flex flex-col gap-6">
        
        {/* Past Nudge Feed */}
        <div className="card">
          <h3 className="font-bold mb-4">Past Nudges</h3>
          <div className="flex flex-col gap-4">
            <div className="p-3 border border-border-light rounded-md">
              <span className="text-xs px-2 py-1 rounded-full badge-adoption font-semibold">Digital Adoption</span>
              <p className="text-sm font-medium mt-2">Activate UPI for seamless payments.</p>
              <p className="text-xs text-muted mt-1">Accepted • 2 weeks ago</p>
            </div>
            <div className="p-3 border border-border-light rounded-md">
              <span className="text-xs px-2 py-1 rounded-full badge-engagement font-semibold">Engagement</span>
              <p className="text-sm font-medium mt-2">Your FD maturity is approaching. Renew now?</p>
              <p className="text-xs text-muted mt-1">Pending • Yesterday</p>
            </div>
          </div>
        </div>

        {/* Life Event Timeline */}
        <div className="card flex-1">
          <h3 className="font-bold mb-4">Life Event Timeline</h3>
          <div className="mini-timeline mt-4">
            <div className="mini-timeline-item">
              <p className="text-sm font-semibold">Mar 2026: Salary Hike Detected</p>
              <p className="text-xs text-muted mt-1">System recommended SIP • <span className="text-success">Accepted</span></p>
            </div>
            <div className="mini-timeline-item">
              <p className="text-sm font-semibold">May 2026: FD Maturity Approaching</p>
              <p className="text-xs text-muted mt-1">Renewal offer sent • Pending</p>
            </div>
            <div className="mini-timeline-item">
              <p className="text-sm font-semibold text-primary">Just Now: Income Surge</p>
              <p className="text-xs text-muted mt-1">Running analysis pipeline...</p>
            </div>
          </div>
        </div>

        {/* Conversational Entry */}
        <div className="card flex flex-col gap-3">
          {chatResponses.length > 0 && (
            <div className="flex flex-col gap-2 mb-2 max-h-40 overflow-y-auto">
              {chatResponses.map((msg, i) => (
                <div key={i} className={`p-2 rounded-md text-sm max-w-[85%] ${msg.role === 'user' ? 'bg-primary text-white self-end' : 'bg-gray-50 border border-gray-100 self-start'}`}>
                  {msg.text}
                </div>
              ))}
              {chatLoading && <div className="p-2 rounded-md text-sm bg-gray-50 border border-gray-100 self-start animate-pulse">Sarathi is typing...</div>}
            </div>
          )}
          <div className="chat-input-container">
            <button className="p-2 text-muted hover:text-primary transition-colors font-bold text-sm flex items-center justify-center w-8 h-8" onClick={() => setChatLang(prev => prev === 'EN' ? 'HI' : 'EN')}>
              {chatLang === 'EN' ? <Globe size={18} /> : 'हिं'}
            </button>
            <input 
              type="text" 
              className="chat-input" 
              placeholder={chatLang === 'EN' ? "Ask Sarathi anything..." : "सारथी से कुछ भी पूछें..."}
              value={chatMessage}
              onChange={e => setChatMessage(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleChat()}
            />
            <button className="p-2 bg-primary text-white rounded-full hover:bg-primary-light transition-colors" onClick={handleChat} disabled={chatLoading}>
              <Send size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
