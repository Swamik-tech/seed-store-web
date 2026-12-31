import { useStore } from '../hooks/useStore';

export function ToastContainer() {
  const { toasts } = useStore();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] flex flex-col gap-2 items-center pointer-events-none no-print"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-item flex items-center gap-2.5 px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold border ${
            toast.type === 'error'
              ? 'bg-red-950 text-white border-red-800'
              : 'bg-forest-900 text-white border-forest-700'
          }`}
        >
          <span
            className={`w-2 h-2 rounded-full ${
              toast.type === 'error' ? 'bg-red-400' : 'bg-harvest-400'
            }`}
          />
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
