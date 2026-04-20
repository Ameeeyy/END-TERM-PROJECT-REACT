import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';
import { AlertTriangle } from 'lucide-react';

const DeleteConfirmDialog = ({ isOpen, onClose, onConfirm, expenseName }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Delete Expense" maxWidth="max-w-sm">
      <div className="text-center">
        <div className="mx-auto w-12 h-12 rounded-full bg-red-500/15 flex items-center justify-center mb-4">
          <AlertTriangle size={24} className="text-red-400" />
        </div>
        <p className="text-sm text-slate-300 mb-1">
          Are you sure you want to delete
        </p>
        <p className="text-sm font-semibold text-white mb-4">
          "{expenseName || 'this expense'}"?
        </p>
        <p className="text-xs text-slate-500 mb-6">
          This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} className="flex-1">
            Delete
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmDialog;
