import { AlertTriangle } from 'lucide-react';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export const DeleteConfirmModal = ({ isOpen, onClose, onConfirm, taskTitle, deleting }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Delete Task"
      subtitle="This action cannot be undone."
      maxWidth="max-w-md"
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3.5 rounded-xl border border-rose-500/20 bg-rose-500/10 p-4">
          <AlertTriangle className="h-5 w-5 shrink-0 text-rose-400 mt-0.5" />
          <p className="text-sm text-slate-300 leading-relaxed">
            Are you sure you want to permanently delete{' '}
            <span className="font-semibold text-white">&ldquo;{taskTitle}&rdquo;</span>?
          </p>
        </div>

        <div className="flex items-center justify-end gap-3">
          <Button variant="secondary" onClick={onClose} disabled={deleting}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={deleting}>
            Delete Task
          </Button>
        </div>
      </div>
    </Modal>
  );
};
