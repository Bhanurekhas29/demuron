import { useEffect } from 'react';
import { CircleCheck, CircleAlert } from 'lucide-react';

export default function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onDone, toast.type === 'success' ? 3500 : 6000);
    return () => clearTimeout(timer);
  }, [toast, onDone]);

  return (
    <div className="toast-area" role="status" aria-live="polite">
      {toast && (
        <div key={toast.id} className={`toast ${toast.type}`}>
          {toast.type === 'success' ? <CircleCheck size={20} /> : <CircleAlert size={20} />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
