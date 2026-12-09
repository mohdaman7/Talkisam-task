const SkeletonCard = () => (
  <div className="flex flex-col justify-between rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5 shadow-lg shadow-black/20">
    <div>
      {/* Top badges & action icons */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="h-5 w-16 rounded-full skeleton-shimmer" />
          <div className="h-5 w-20 rounded-full skeleton-shimmer" />
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-6 w-6 rounded-lg skeleton-shimmer" />
          <div className="h-6 w-6 rounded-lg skeleton-shimmer" />
        </div>
      </div>

      {/* Title */}
      <div className="mt-4 h-5 w-4/5 rounded-lg skeleton-shimmer" />

      {/* Description lines */}
      <div className="mt-2.5 space-y-2">
        <div className="h-3.5 w-full rounded-md skeleton-shimmer" />
        <div className="h-3.5 w-2/3 rounded-md skeleton-shimmer" />
      </div>
    </div>

    {/* Footer: status select & due date */}
    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-800/70 pt-3.5">
      <div className="h-7 w-32 rounded-xl skeleton-shimmer" />
      <div className="h-4 w-20 rounded-md skeleton-shimmer" />
    </div>
  </div>
);

export const StatsSkeleton = () => (
  <div className="space-y-4">
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {[0, 1, 2, 3].map((idx) => (
        <div
          key={idx}
          className="rounded-2xl border border-slate-800/80 bg-slate-900/60 p-5"
        >
          <div className="flex items-center justify-between">
            <div className="h-3.5 w-24 rounded-md skeleton-shimmer" />
            <div className="h-9 w-9 rounded-xl skeleton-shimmer" />
          </div>
          <div className="mt-3 h-8 w-14 rounded-lg skeleton-shimmer" />
          <div className="mt-2 h-3 w-32 rounded-md skeleton-shimmer" />
        </div>
      ))}
    </div>
    <div className="rounded-xl border border-slate-800/70 bg-slate-900/40 px-4 py-3 flex items-center gap-4">
      <div className="h-3.5 w-24 rounded-md skeleton-shimmer shrink-0" />
      <div className="h-2 flex-1 rounded-full skeleton-shimmer" />
      <div className="h-3.5 w-8 rounded-md skeleton-shimmer shrink-0" />
    </div>
  </div>
);

export const TaskSkeleton = ({ viewMode = 'grid' }) => {
  if (viewMode === 'board') {
    const columnCardCounts = [2, 2, 1, 2];
    return (
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {columnCardCounts.map((count, colIdx) => (
          <div
            key={colIdx}
            className="flex flex-col rounded-2xl border border-slate-800/80 bg-slate-900/40 p-3.5"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full skeleton-shimmer" />
                <div className="h-4 w-24 rounded-md skeleton-shimmer" />
              </div>
              <div className="h-5 w-7 rounded-full skeleton-shimmer" />
            </div>
            <div className="flex flex-col gap-3">
              {Array.from({ length: count }).map((_, cardIdx) => (
                <SkeletonCard key={cardIdx} />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <SkeletonCard key={idx} />
      ))}
    </div>
  );
};
