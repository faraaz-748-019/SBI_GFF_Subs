"use client";

import { useEffect, useState } from 'react';
import { LayoutDashboard, Database, X } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend } from 'recharts';

export default function DashboardView() {
  const [metrics, setMetrics] = useState<any>({});
  const [showDataModal, setShowDataModal] = useState(false);

  useEffect(() => {
    const fetchMetrics = async () => {
      const res = await fetch('/api/metrics');
      const data = await res.json();
      setMetrics(data);
    };
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 5000);
    return () => clearInterval(interval);
  }, []);

  // Format data for Recharts
  const funnelData = [
    { name: 'Acquisition', value: metrics.funnel_acquisition?.[metrics.funnel_acquisition.length - 1]?.value || 1200 },
    { name: 'Onboarding', value: metrics.funnel_onboarding?.[metrics.funnel_onboarding.length - 1]?.value || 800 },
    { name: 'Engagement', value: metrics.funnel_engagement?.[metrics.funnel_engagement.length - 1]?.value || 450 },
  ];

  const engagementData = (metrics.engagement_score || []).map((m: any, i: number) => ({
    name: `T${i}`,
    score: m.value
  }));

  const latencyData = [
    { name: 'Signal Agent', ms: 35 },
    { name: 'Orchestrator', ms: 12 },
    { name: 'Conversational', ms: 850 },
    { name: 'Guardrail', ms: 18 },
  ];

  const playbookHits = [
    { name: 'Wealth / FD', value: 400 },
    { name: 'Home Insurance', value: 300 },
    { name: 'Child Education', value: 300 },
  ];
  const COLORS = ['var(--primary)', 'var(--accent)', 'var(--success)'];

  return (
    <div className="container max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <LayoutDashboard size={28} className="text-primary" />
          <h1 className="text-2xl font-bold">Analytics & Impact Dashboard</h1>
        </div>
        <button className="btn btn-secondary text-sm" onClick={() => setShowDataModal(true)}>
          <Database size={16} /> View Underlying Data
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="card">
          <h2 className="text-lg font-bold mb-4">Conversion Funnel</h2>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip cursor={{fill: 'var(--bg-main)'}} />
                <Bar dataKey="value" fill="var(--primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold mb-4">Customer Engagement Score Trend</h2>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={engagementData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Line type="monotone" dataKey="score" stroke="var(--accent)" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-bold mb-4">Playbook Triggers Distribution</h2>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={playbookHits} innerRadius={60} outerRadius={100} paddingAngle={5} dataKey="value">
                  {playbookHits.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-bold mb-4">Agent Latency Breakdown</h2>
          <div style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.3} />
                <XAxis type="number" unit="ms" />
                <YAxis dataKey="name" type="category" width={100} />
                <Tooltip cursor={{fill: 'var(--bg-main)'}} />
                <Bar dataKey="ms" fill="var(--primary-light)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {showDataModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 50 }}>
          <div className="bg-white rounded-md w-full max-w-4xl max-h-[80vh] flex flex-col shadow-lg overflow-hidden">
            <div className="flex justify-between items-center p-4 border-b border-gray-100 bg-gray-50">
              <h2 className="font-bold flex items-center gap-2"><Database size={18} /> Raw Metrics Data Dump</h2>
              <button onClick={() => setShowDataModal(false)} className="text-muted hover:text-error"><X size={20} /></button>
            </div>
            <div className="p-4 overflow-y-auto flex-1 bg-gray-50 font-mono text-sm">
              <pre>{JSON.stringify(metrics, null, 2)}</pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
