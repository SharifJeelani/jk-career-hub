// file: app/dashboard/loading.tsx
export default function DashboardLoading() {
  return (
    <div className="space-y-6">
      <div className="h-8 w-64 bg-dark-700 rounded animate-pulse" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="card space-y-3">
            <div className="h-5 w-5 bg-dark-700 rounded animate-pulse" />
            <div className="h-8 w-16 bg-dark-700 rounded animate-pulse" />
            <div className="h-4 w-24 bg-dark-700 rounded animate-pulse" />
          </div>
        ))}
      </div>
    </div>
  );
}
