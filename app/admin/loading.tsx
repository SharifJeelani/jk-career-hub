// file: app/admin/loading.tsx
import { TableSkeleton } from '@/components/ui/Skeleton';

export default function AdminLoading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-48 bg-dark-700 rounded animate-pulse" />
      <TableSkeleton rows={8} cols={5} />
    </div>
  );
}
