"use client";

import { useEffect, useState } from 'react';
import { Activity, RefreshCw, Filter, Trash2, Pause, Play, ChevronDown, ChevronUp } from 'lucide-react';
import './TraceView.css';

export default function TraceView() {
  const [traces, setTraces] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [filterAgent, setFilterAgent] = useState('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const fetchTraces = async () => {
    if (isPaused) return;
    setLoading(true);
    try {
      const res = await fetch('/api/traces');
      const data = await res.json();
      setTraces(data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const clearTraces = async () => {
    if (confirm('Are you sure you want to clear all traces? This will reset the demo data.')) {
      await fetch('/api/traces/clear', { method: 'DELETE' });
      setTraces([]);
    }
  };

  useEffect(() => {
    fetchTraces();
    const interval = setInterval(fetchTraces, 5000); // Auto-refresh
    return () => clearInterval(interval);
  }, [isPaused]);

  const filteredTraces = filterAgent === 'All' 
    ? traces 
    : traces.filter(t => t.agentName === filterAgent);

  const agentsList = ['All', ...Array.from(new Set(traces.map(t => t.agentName)))];

  return (
    <div className="trace-container">
      <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
        <h1 className="text-xl font-bold flex items-center gap-2"><Activity /> Live Agent Trace Pipeline</h1>
        
        <div className="flex items-center gap-3 bg-white p-2 rounded-md shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 px-2 border-r border-gray-100">
            <Filter size={16} className="text-muted" />
            <select 
              className="text-sm bg-transparent outline-none cursor-pointer"
              value={filterAgent}
              onChange={(e) => setFilterAgent(e.target.value)}
            >
              {agentsList.map(agent => <option key={agent} value={agent}>{agent}</option>)}
            </select>
          </div>
          
          <button 
            className={`btn text-sm py-1 ${isPaused ? 'btn-accent' : 'btn-secondary'}`} 
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? <Play size={16} /> : <Pause size={16} />} {isPaused ? 'Resume' : 'Pause'}
          </button>
          
          <button className="btn btn-secondary text-sm py-1" onClick={fetchTraces} disabled={loading || isPaused}>
            <RefreshCw size={16} className={loading ? "spin" : ""} /> Refresh
          </button>

          <button className="btn bg-error-bg text-error hover:opacity-80 text-sm py-1 border-none" onClick={clearTraces}>
            <Trash2 size={16} /> Clear Traces
          </button>
        </div>
      </div>

      <div className="card">
        {filteredTraces.length === 0 ? (
          <p className="text-muted text-center py-8">No agent traces found for this filter. Run a demo scenario first.</p>
        ) : (
          <div className="timeline">
            {filteredTraces.map((trace, idx) => (
              <div key={trace.id || idx} className="timeline-item cursor-pointer" onClick={() => setExpandedId(expandedId === trace.id ? null : trace.id)}>
                <div className="timeline-marker"></div>
                <div className="timeline-content transition-all hover:bg-gray-50 p-2 -ml-2 rounded-md">
                  <div className="flex justify-between items-start">
                    <h3 className="font-bold text-primary flex items-center gap-2">
                      {trace.agentName}
                      {expandedId === trace.id ? <ChevronUp size={16} className="text-muted"/> : <ChevronDown size={16} className="text-muted"/>}
                    </h3>
                    <span className="text-sm text-muted">{new Date(trace.timestamp).toLocaleTimeString()}</span>
                  </div>
                  
                  <div className="mt-2 p-3 bg-white rounded-md border border-gray-100 shadow-sm">
                    <p className="font-medium">Decision: <span className={trace.decision.includes('Blocked') ? 'text-error' : 'text-success'}>{trace.decision}</span></p>
                    <p className="text-sm text-muted mt-1">Reason: {trace.reason}</p>
                    
                    {expandedId === trace.id && (
                      <div className="mt-3 pt-3 border-t border-gray-100 animate-slide-in">
                        <p className="text-xs text-muted font-mono mb-1">Raw Payload Details:</p>
                        <pre className="text-xs bg-gray-50 p-2 rounded border border-gray-100 overflow-x-auto">
{JSON.stringify({
  traceId: trace.id,
  eventId: trace.eventId,
  agent: trace.agentName,
  decision: trace.decision,
  reason: trace.reason,
  timestamp: trace.timestamp
}, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
