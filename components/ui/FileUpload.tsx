// file: components/ui/FileUpload.tsx
'use client';
import { useState, useRef } from 'react';
import { Upload, X, File } from 'lucide-react';

interface FileUploadProps {
  onUpload: (url: string) => void;
  bucket?: string;
  folder?: string;
  accept?: string;
  maxSize?: number;
  label?: string;
  value?: string;
}

export default function FileUpload({ onUpload, bucket = 'uploads', folder = '', accept = '*', maxSize = 10, label = 'Upload File', value }: FileUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleUpload = async (file: File) => {
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File too large (max ${maxSize}MB)`);
      return;
    }
    setError('');
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    formData.append('bucket', bucket);
    if (folder) formData.append('folder', folder);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success) onUpload(data.data.url);
      else setError(data.error);
    } catch { setError('Upload failed'); }
    setUploading(false);
  };

  return (
    <div>
      <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={e => { const f = e.target.files?.[0]; if (f) handleUpload(f); }} />
      {value ? (
        <div className="flex items-center gap-2 p-2 rounded-lg bg-dark-800 border border-dark-700">
          <File className="h-4 w-4 text-primary-400 shrink-0" />
          <span className="text-sm truncate flex-1">{value.split('/').pop()}</span>
          <button onClick={() => onUpload('')} className="text-dark-400 hover:text-red-400"><X className="h-4 w-4" /></button>
        </div>
      ) : (
        <button onClick={() => inputRef.current?.click()} disabled={uploading} className="btn-secondary w-full justify-center">
          <Upload className="h-4 w-4" />{uploading ? 'Uploading...' : label}
        </button>
      )}
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}
