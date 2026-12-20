import { AlertCircle, CheckCircle2, Inbox, Loader2 } from 'lucide-react';

export function LoadingState({ label = 'กำลังโหลดข้อมูล...' }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-text-secondary gap-3">
      <Loader2 className="w-6 h-6 animate-spin text-accent" />
      <p className="text-sm">{label}</p>
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50/70 p-6 text-center space-y-3">
      <AlertCircle className="w-6 h-6 text-red-600 mx-auto" />
      <p className="text-sm text-red-700">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="px-4 py-2 rounded-xl bg-white border border-red-200 text-xs font-medium text-red-700 hover:bg-red-50"
        >
          ลองใหม่อีกครั้ง
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title = 'ยังไม่มีข้อมูล',
  description,
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-border-subtle bg-bg-primary p-10 text-center space-y-2">
      <Inbox className="w-7 h-7 text-text-secondary mx-auto" />
      <p className="text-sm font-medium text-text-primary">{title}</p>
      {description && (
        <p className="text-xs text-text-secondary">{description}</p>
      )}
    </div>
  );
}

export function FeedbackBanner({
  type,
  message,
}: {
  type: 'success' | 'error';
  message: string;
}) {
  const isSuccess = type === 'success';
  return (
    <div
      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
        isSuccess
          ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
          : 'border-red-200 bg-red-50 text-red-800'
      }`}
    >
      {isSuccess ? (
        <CheckCircle2 className="w-4 h-4 shrink-0" />
      ) : (
        <AlertCircle className="w-4 h-4 shrink-0" />
      )}
      <span>{message}</span>
    </div>
  );
}

