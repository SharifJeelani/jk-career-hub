// file: components/ui/ConfirmDialog.tsx
'use client';
import Modal from './Modal';

interface ConfirmDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'info';
}

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title = 'Confirm', message, confirmText = 'Confirm', cancelText = 'Cancel', variant = 'danger' }: ConfirmDialogProps) {
  const btnClass = variant === 'danger' ? 'bg-red-500 hover:bg-red-600 text-white' : variant === 'warning' ? 'bg-yellow-500 hover:bg-yellow-600 text-black' : 'btn-primary';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <p className="text-sm text-dark-300 mb-6">{message}</p>
      <div className="flex gap-3 justify-end">
        <button onClick={onClose} className="btn-secondary">{cancelText}</button>
        <button onClick={() => { onConfirm(); onClose(); }} className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${btnClass}`}>{confirmText}</button>
      </div>
    </Modal>
  );
}
