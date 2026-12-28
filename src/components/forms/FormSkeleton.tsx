export function FormSkeleton() {
  return (
    <div role="status" className="min-h-[75rem] animate-pulse sm:min-h-[62rem]">
      <span className="sr-only">Loading the quote form</span>
      <div className="h-8 w-56 rounded bg-line" />
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {Array.from({ length: 10 }, (_, index) => (
          <div key={index}>
            <div className="h-4 w-28 rounded bg-line" />
            <div className="mt-3 h-[3.25rem] rounded-lg bg-mist" />
          </div>
        ))}
      </div>
    </div>
  );
}
