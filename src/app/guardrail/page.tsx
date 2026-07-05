"use client";

import { useEffect, useState } from 'react';
import { ShieldCheck, ShieldAlert, CheckCircle, XCircle } from 'lucide-react';

export default function GuardrailView() {
  const [traces, setTraces] = useState<any[]>([]);

  useEffect(() => {
    const fetchTraces = async () => {
      const res = await fetch('/api/traces');
      const data = await res.json();
      setTraces(data.filter((t: any) => t.agentName === 'Guardrail Agent'));
    };
    fetchTraces();
    const interval = setInterval(fetchTraces, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-6">
        <ShieldCheck size={28} className="text-primary" />
        <h1 className="text-2xl font-bold">Compliance Guardrail Live Panel</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
            <CheckCircle className="text-success" /> Approved Actions
          </h2>
          <div className="flex flex-col gap-3">
            {traces.filter(t => t.decision === 'Approved').map(t => (
              <div key={t.id} className="p-3 bg-success-bg rounded-md border border-success/20">
                <p className="font-medium">Event #{t.eventId}</p>
                <p className="text-sm mt-1">{t.reason}</p>
                <p className="text-xs text-muted mt-2">{new Date(t.timestamp).toLocaleString()}</p>
              </div>
            ))}
            {traces.filter(t => t.decision === 'Approved').length === 0 && <p className="text-muted text-sm">No approved actions yet.</p>}
          </div>
        </div>

        <div className="card">
          <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
            <XCircle className="text-error" /> Blocked Actions
          </h2>
          <div className="flex flex-col gap-3">
            {traces.filter(t => t.decision === 'Blocked').map(t => (
              <div key={t.id} className="p-3 bg-error-bg rounded-md border border-error/20">
                <p className="font-medium text-error flex items-center gap-1"><ShieldAlert size={14}/> Event #{t.eventId}</p>
                <p className="text-sm mt-1 text-gray-800">{t.reason}</p>
                <p className="text-xs text-muted mt-2">{new Date(t.timestamp).toLocaleString()}</p>
              </div>
            ))}
            {traces.filter(t => t.decision === 'Blocked').length === 0 && <p className="text-muted text-sm">No blocked actions yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
