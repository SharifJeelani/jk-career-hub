// file: app/admin/automations/page.tsx
'use client';

import { useState } from 'react';
import { Zap, Clock, Send, Bell, RefreshCw, Play, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

interface CronJob {
  name: string;
  description: string;
  endpoint: string;
  schedule: string;
  icon: typeof Zap;
  color: string;
}

const cronJobs: CronJob[] = [
  {
    name: 'Close Expired Posts',
    description: 'Auto-closes posts past their last date. Moves active posts to "closed" status.',
    endpoint: '/api/cron/close-expired',
    schedule: 'Daily at 12:00 AM',
    icon: RefreshCw,
    color: 'text-blue-400',
  },
  {
    name: 'Deadline Reminders',
    description: 'Sends notifications for posts closing in the next 3 days.',
    endpoint: '/api/cron/deadline-reminders',
    schedule: 'Daily at 9:00 AM',
    icon: Bell,
    color: 'text-amber-400',
  },
  {
    name: 'Daily Digest',
    description: 'Sends a summary of new posts to the Telegram channel.',
    endpoint: '/api/cron/daily-digest',
    schedule: 'Daily at 8:00 AM',
    icon: Send,
    color: 'text-green-400',
  },
];

export default function AutomationsPage() {
  const [running, setRunning] = useState<Record<string, boolean>>({});
  const [results, setResults] = useState<Record<string, { success: boolean; message: string }>>({});

  const runJob = async (job: CronJob) => {
    setRunning(prev => ({ ...prev, [job.name]: true }));
    setResults(prev => { const n = { ...prev }; delete n[job.name]; return n; });
    try {
      const res = await fetch(job.endpoint, { method: 'POST' });
      const data = await res.json();
      setResults(prev => ({ ...prev, [job.name]: { success: data.success !== false, message: data.message || JSON.stringify(data) } }));
    } catch (err: any) {
      setResults(prev => ({ ...prev, [job.name]: { success: false, message: err.message } }));
    }
    setRunning(prev => ({ ...prev, [job.name]: false }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Automations</h1>
        <p className="text-dark-400 text-sm mt-1">Manage and manually trigger automated tasks</p>
      </div>

      <div className="grid gap-4">
        {cronJobs.map((job) => {
          const Icon = job.icon;
          const result = results[job.name];
          const isRunning = running[job.name];

          return (
            <div key={job.name} className="card-static">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="h-12 w-12 rounded-2xl bg-dark-800 flex items-center justify-center shrink-0">
                    <Icon className={`h-6 w-6 ${job.color}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold">{job.name}</h3>
                      <span className="badge-info text-xs flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {job.schedule}
                      </span>
                    </div>
                    <p className="text-sm text-dark-400 mt-1">{job.description}</p>
                    <p className="text-xs text-dark-600 mt-1 font-mono">{job.endpoint}</p>
                    {result && (
                      <div className={`flex items-start gap-2 mt-3 text-sm rounded-xl px-3 py-2 ${result.success ? 'bg-emerald-500/10 text-emerald-300' : 'bg-red-500/10 text-red-300'}`}>
                        {result.success ? <CheckCircle className="h-4 w-4 shrink-0 mt-0.5" /> : <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />}
                        <span className="break-all">{result.message}</span>
                      </div>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => runJob(job)}
                  disabled={isRunning}
                  className="btn-primary shrink-0"
                >
                  {isRunning ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
                  {isRunning ? 'Running...' : 'Run Now'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="card-static">
        <h2 className="font-semibold mb-3">Production Cron Setup</h2>
        <p className="text-sm text-dark-400 mb-4">To automate these jobs in production, set up these URLs as cron jobs using Vercel Cron, GitHub Actions, or an external service like cron-job.org:</p>
        <div className="space-y-2">
          {cronJobs.map(job => (
            <div key={job.name} className="flex items-center justify-between py-2.5 px-4 rounded-xl bg-dark-800/60 text-sm">
              <span className="text-dark-300">{job.name}</span>
              <code className="text-primary-400 text-xs font-mono">{job.schedule} → POST {job.endpoint}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
