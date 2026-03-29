// file: app/(public)/loading.tsx
import { PostCardSkeleton } from '@/components/ui/Skeleton';

export default function PublicLoading() {
  return (
    <div className="container-main py-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Array.from({ length: 6 }).map((_, i) => <PostCardSkeleton key={i} />)}
      </div>
    </div>
  );
}
