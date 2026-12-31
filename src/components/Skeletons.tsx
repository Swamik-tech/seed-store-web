export function PageSkeleton() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6" aria-busy="true">
      <div className="h-8 w-64 rounded-xl skeleton" />
      <div className="h-4 w-96 max-w-full rounded-lg skeleton" />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-2">
        {[0, 1, 2].map((idx) => (
          <div key={idx} className="rounded-3xl border border-stone-200 bg-white p-4 space-y-3">
            <div className="aspect-[4/3] rounded-2xl skeleton" />
            <div className="h-5 w-2/3 rounded-lg skeleton" />
            <div className="h-4 w-full rounded-lg skeleton" />
            <div className="h-10 w-full rounded-xl skeleton" />
          </div>
        ))}
      </div>
    </div>
  );
}
