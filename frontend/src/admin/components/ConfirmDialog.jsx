import { useEffect, useRef } from 'react';

export default function ConfirmDialog({ open, message, confirmLabel, onConfirm, onCancel }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog ref={ref} className="confirm-dialog" onClose={onCancel}>
      <p>{message}</p>
      <div className="confirm-actions">
        <button type="button" className="btn btn-outline" onClick={onCancel}>Cancel</button>
        <button type="button" className="btn" onClick={onConfirm}>{confirmLabel}</button>
      </div>
    </dialog>
  );
}
