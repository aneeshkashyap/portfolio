export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="min-h-screen w-full bg-[var(--bg-0)] flex flex-col items-center justify-center px-6"
    >
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center justify-between font-mono text-xs text-[var(--text-2)]">
          <span className="inline-flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            Loading page
          </span>
          <span className="text-[var(--accent)]">AK</span>
        </div>
        <div className="h-[2px] w-full bg-[var(--bg-2)] rounded-full overflow-hidden">
          <div className="h-full w-1/2 bg-[var(--accent)] rounded-full animate-pulse" />
        </div>
      </div>
    </div>
  );
}
