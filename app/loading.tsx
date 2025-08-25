export default function Loading() {
  return (
    <div className="min-h-[50vh] grid place-items-center">
      <div className="flex items-center gap-3 text-muted-foreground">
        <span className="inline-block h-3 w-3 rounded-full bg-primary animate-pulse" />
        <span>Loading…</span>
      </div>
    </div>
  );
}
