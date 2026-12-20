import { AlertCircle, Inbox, Loader2 } from 'lucide-react';

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-text-secondary gap-3">
      <Loader2 className="w-6 h-6 animate-spin text-accent" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function ErrorState({
  message,
  retryLabel,
  onRetry,
}: {
  message: string;
  retryLabel: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-border-subtle bg-bg-secondary p-8 text-center space-y-3">
      <AlertCircle className="w-6 h-6 text-text-secondary mx-auto" />
      <p className="text-sm text-text-primary">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 rounded-full bg-text-primary text-white text-xs font-medium hover:opacity-90"
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title }: { title: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-border-subtle p-12 text-center space-y-2">
      <Inbox className="w-7 h-7 text-text-secondary mx-auto" />
      <p className="text-sm text-text-secondary">{title}</p>
    </div>
  );
}

