export default function Loading() {
  return (
    <article
      role="status"
      aria-label="Loading project case study"
      aria-busy="true"
      className="min-h-full bg-[var(--bg)] px-4 py-10"
    >
      <span className="sr-only">Loading project case study</span>
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8">
        <div className="animate-pulse rounded-[6px] border border-black/10 bg-[var(--bg2)] p-6 sm:p-10">
          <div className="mb-8 h-4 w-32 rounded bg-[var(--bg3)]" />
          <div className="mb-5 h-12 max-w-xl rounded bg-[var(--bg3)]" />
          <div className="h-4 max-w-2xl rounded bg-[var(--bg3)]" />
        </div>
        <div className="animate-pulse rounded-[6px] border border-black/10 bg-[var(--bg2)] p-6">
          <div className="h-[280px] rounded bg-[var(--bg3)] sm:h-[420px]" />
        </div>
      </div>
    </article>
  );
}
