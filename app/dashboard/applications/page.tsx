// file: app/dashboard/applications/page.tsx
import { FileText } from 'lucide-react';
import Link from 'next/link';

export default function ApplicationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold flex items-center gap-2"><FileText className="h-6 w-6" /> My Applications</h1>
      <div className="card text-center py-12">
        <FileText className="h-12 w-12 mx-auto text-dark-500 mb-3" />
        <h2 className="font-semibold mb-1">No applications yet</h2>
        <p className="text-sm text-dark-400 max-w-md mx-auto">Track your job applications here. When you apply through our platform, your applications will appear here.</p>
        <Link href="/jobs" className="btn-primary mt-4">Find Jobs</Link>
      </div>
    </div>
  );
}
