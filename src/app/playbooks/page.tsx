"use client";

import { useEffect, useState } from 'react';
import { Settings, Plus, BookOpen } from 'lucide-react';

export default function PlaybooksView() {
  const [playbooks, setPlaybooks] = useState<any[]>([]);
  const [showWizard, setShowWizard] = useState(false);
  const [formData, setFormData] = useState({
    triggerCondition: '', targetProduct: '', channel: 'In-App Nudge', messageTemplate: ''
  });

  const fetchPlaybooks = async () => {
    const res = await fetch('/api/playbooks');
    const data = await res.json();
    setPlaybooks(data);
  };

  useEffect(() => {
    fetchPlaybooks();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/playbooks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    setShowWizard(false);
    setFormData({ triggerCondition: '', targetProduct: '', channel: 'In-App Nudge', messageTemplate: '' });
    fetchPlaybooks();
  };

  return (
    <div className="container max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2"><Settings /> Playbook Configuration</h1>
        <button className="btn btn-primary" onClick={() => setShowWizard(!showWizard)}>
          {showWizard ? 'Cancel' : <><Plus size={18} /> Add New Playbook</>}
        </button>
      </div>

      {showWizard && (
        <div className="card mb-8 slide-up" style={{ borderLeft: '4px solid var(--accent)' }}>
          <h2 className="text-xl font-bold mb-4">Create New Playbook</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-1">Trigger Condition (Signal)</label>
              <input required className="input" placeholder="e.g., childbirth" value={formData.triggerCondition} onChange={e => setFormData({...formData, triggerCondition: e.target.value})} />
              <p className="text-xs text-muted mt-1">The signal detected by the Signal Agent.</p>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Target Product</label>
              <input required className="input" placeholder="e.g., Sukanya Samriddhi Scheme" value={formData.targetProduct} onChange={e => setFormData({...formData, targetProduct: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Delivery Channel</label>
              <select className="input" value={formData.channel} onChange={e => setFormData({...formData, channel: e.target.value})}>
                <option>In-App Nudge</option>
                <option>WhatsApp</option>
                <option>Email</option>
                <option>SMS</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Message Template</label>
              <textarea required className="input" rows={2} placeholder="Provide base context for GenAI..." value={formData.messageTemplate} onChange={e => setFormData({...formData, messageTemplate: e.target.value})}></textarea>
            </div>
            <div className="md:col-span-2 flex justify-end mt-2">
              <button type="submit" className="btn btn-accent">Save & Activate Playbook</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {playbooks.map(pb => (
          <div key={pb.id} className="card">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-lg">{pb.targetProduct}</h3>
              <span className={`badge ${pb.isActive ? 'bg-success-bg text-success' : 'bg-gray-100'}`}>
                {pb.isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p className="text-sm"><span className="font-semibold">Trigger:</span> {pb.triggerCondition}</p>
            <p className="text-sm mt-1"><span className="font-semibold">Channel:</span> {pb.channel}</p>
            <div className="mt-4 p-3 bg-gray-50 rounded text-sm text-muted">
              "{pb.messageTemplate}"
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
