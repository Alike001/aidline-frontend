export default function EmbedCampaignLoading() {
  return (
    <div className="min-h-screen bg-paper p-4 font-sans text-ink antialiased">
      <div className="mx-auto max-w-sm rounded-[2px] border border-ink bg-paper-raised p-5">
        <div className="flex items-center justify-between border-b border-rule pb-3">
          <div className="h-5 w-28 animate-pulse bg-rule" />
          <div className="h-4 w-16 animate-pulse bg-rule" />
        </div>
        <div className="mt-3">
          <div className="h-6 w-full animate-pulse bg-rule" />
          <div className="mt-2 h-3 w-24 animate-pulse bg-rule" />
        </div>
        <div className="mt-4">
          <div className="h-2 w-full animate-pulse bg-rule" />
          <div className="mt-2 flex justify-between">
            <div className="h-3 w-16 animate-pulse bg-rule" />
            <div className="h-3 w-16 animate-pulse bg-rule" />
          </div>
        </div>
        <div className="mt-5 border-t border-rule pt-4">
          <div className="h-10 w-full animate-pulse bg-rule" />
          <div className="mt-2 h-10 w-full animate-pulse bg-rule" />
        </div>
        <div className="mt-4 border-t border-rule pt-3">
          <div className="mx-auto h-3 w-40 animate-pulse bg-rule" />
        </div>
        <span className="sr-only" role="status">
          Loading
        </span>
      </div>
    </div>
  );
}
