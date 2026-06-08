function Pulse({ className }: { className: string }) {
  return <div className={`animate-pulse bg-gray-200 rounded ${className}`} />;
}

export function ScoreCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <Pulse className="h-4 w-32" />
      <Pulse className="h-14 w-20" />
      <Pulse className="h-3 w-40" />
    </div>
  );
}

export function TextSectionSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
      <Pulse className="h-5 w-48" />
      {Array.from({ length: rows }).map((_, i) => (
        <Pulse key={i} className={`h-3 ${i === rows - 1 ? "w-2/3" : "w-full"}`} />
      ))}
    </div>
  );
}

export function ListSectionSkeleton({ items = 5 }: { items?: number }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
      <Pulse className="h-5 w-40" />
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex gap-3 items-center">
          <Pulse className="h-4 w-4 rounded-full flex-shrink-0" />
          <Pulse className={`h-3 flex-1 ${i % 2 === 0 ? "w-full" : "w-4/5"}`} />
        </div>
      ))}
    </div>
  );
}

export function TableSkeleton({ rows = 4 }: { rows?: number }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-3">
      <Pulse className="h-5 w-52" />
      <div className="space-y-2">
        <div className="grid grid-cols-4 gap-3">
          {[1,2,3,4].map(i => <Pulse key={i} className="h-3" />)}
        </div>
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="grid grid-cols-4 gap-3">
            {[1,2,3,4].map(j => <Pulse key={j} className="h-8" />)}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MetricCardsSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {[1,2,3,4].map(i => (
        <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 space-y-2">
          <Pulse className="h-3 w-24" />
          <Pulse className="h-8 w-16" />
        </div>
      ))}
    </div>
  );
}

export function FullReportSkeleton() {
  return (
    <div className="space-y-6">
      <MetricCardsSkeleton />
      <TextSectionSkeleton rows={6} />
      <TextSectionSkeleton rows={4} />
      <ListSectionSkeleton items={6} />
      <TableSkeleton rows={5} />
      <ListSectionSkeleton items={4} />
      <TextSectionSkeleton rows={5} />
      <ListSectionSkeleton items={5} />
    </div>
  );
}
