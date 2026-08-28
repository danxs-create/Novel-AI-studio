import { useState } from 'react';
import { Cloud, Check, AlertCircle } from 'lucide-react';

export function Settings() {
  const [puterStatus, setPuterStatus] = useState<'disconnected' | 'connected'>('disconnected');

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Project Settings</h2>
        <p className="text-slate-500 mt-1">Manage configurations and integrations for this novel.</p>
      </header>

      <section className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
            <Cloud className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-medium text-slate-900">Puter Cloud Storage</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-xl">
              Connect Puter.js to securely back up this project in the cloud. We use a dedicated AppData folder in your Puter account.
            </p>
            
            <div className="mt-6 flex items-center gap-4">
              {puterStatus === 'disconnected' ? (
                <button 
                  onClick={() => setPuterStatus('connected')}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Connect Puter Cloud
                </button>
              ) : (
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600 bg-green-50 px-3 py-1.5 rounded-lg">
                    <Check className="w-4 h-4" /> Connected
                  </span>
                  <button 
                    onClick={() => setPuterStatus('disconnected')}
                    className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
                  >
                    Disconnect
                  </button>
                </div>
              )}
            </div>
            
            <div className="mt-4 p-4 bg-slate-50 border border-slate-100 rounded-lg text-xs text-slate-500 flex gap-3">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
              <div>
                <strong className="text-slate-700">Phase 3 Notice:</strong> Puter cloud synchronization is currently a foundational placeholder. To enable real sync in the future, the application will integrate with the official Puter.js SDK.
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
