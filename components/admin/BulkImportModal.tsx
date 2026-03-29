// file: components/admin/BulkImportModal.tsx
'use client';
import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import { Upload, AlertCircle, CheckCircle } from 'lucide-react';

interface BulkImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  entity: string;
  apiEndpoint: string;
  sampleFields: string[];
  onSuccess: () => void;
}

export default function BulkImportModal({ isOpen, onClose, entity, apiEndpoint, sampleFields, onSuccess }: BulkImportModalProps) {
  const [jsonInput, setJsonInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'importing' | 'success' | 'error'>('idle');
  const [results, setResults] = useState<{ success: number; failed: number; errors: string[] }>({ success: 0, failed: 0, errors: [] });

  const doImport = async () => {
    let items: any[];
    try {
      items = JSON.parse(jsonInput);
      if (!Array.isArray(items)) throw new Error('Input must be a JSON array');
    } catch (e: any) {
      setStatus('error');
      setResults({ success: 0, failed: 0, errors: [e.message] });
      return;
    }

    setStatus('importing');
    let success = 0, failed = 0;
    const errors: string[] = [];

    for (const item of items) {
      try {
        const res = await fetch(apiEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(item) });
        const data = await res.json();
        if (data.success) success++;
        else { failed++; errors.push(`${item.title || item.name || 'item'}: ${data.error}`); }
      } catch (e: any) { failed++; errors.push(e.message); }
    }

    setResults({ success, failed, errors });
    setStatus(failed === 0 ? 'success' : 'error');
    if (success > 0) onSuccess();
  };

  const sampleJson = JSON.stringify([Object.fromEntries(sampleFields.map(f => [f, `Sample ${f}`]))], null, 2);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Bulk Import ${entity}`} size="lg">
      <div className="space-y-4">
        <p className="text-sm text-dark-400">Paste a JSON array of {entity.toLowerCase()} to import. Each object should have these fields: <code className="text-primary-400">{sampleFields.join(', ')}</code></p>
        <details className="text-xs">
          <summary className="cursor-pointer text-dark-400 hover:text-dark-200">Show sample JSON</summary>
          <pre className="mt-2 p-3 bg-dark-900 rounded-lg overflow-x-auto text-dark-300">{sampleJson}</pre>
        </details>
        <textarea className="input font-mono text-sm" rows={12} placeholder="Paste JSON array here..." value={jsonInput} onChange={e => { setJsonInput(e.target.value); setStatus('idle'); }} />

        {status === 'success' && (
          <div className="flex items-center gap-2 text-green-400 text-sm"><CheckCircle className="h-4 w-4" /> Imported {results.success} items successfully!</div>
        )}
        {status === 'error' && (
          <div className="text-sm">
            <div className="flex items-center gap-2 text-red-400 mb-1"><AlertCircle className="h-4 w-4" /> {results.success} succeeded, {results.failed} failed</div>
            {results.errors.slice(0, 5).map((e, i) => <p key={i} className="text-xs text-red-400/70">{e}</p>)}
          </div>
        )}

        <div className="flex gap-3">
          <button onClick={doImport} disabled={status === 'importing' || !jsonInput.trim()} className="btn-primary">
            <Upload className="h-4 w-4" />{status === 'importing' ? 'Importing...' : 'Import'}
          </button>
          <button onClick={onClose} className="btn-secondary">Close</button>
        </div>
      </div>
    </Modal>
  );
}
