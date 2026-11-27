import { CheckCircle2 } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 pointer-events-none flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#181b22] border border-amber-500/40 text-sm font-medium text-white shadow-xl"
    >
      <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </div>
  );
}
