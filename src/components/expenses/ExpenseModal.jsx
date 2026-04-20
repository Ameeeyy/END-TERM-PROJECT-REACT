import React from 'react';
import Modal from '../ui/Modal';
import ExpenseForm from './ExpenseForm';

const ExpenseModal = ({ isOpen, onClose, expense, onSubmit }) => {
  const handleSubmit = async (data) => {
    await onSubmit(data);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={expense ? 'Edit Expense' : 'Add Expense'}
    >
      <ExpenseForm
        initialData={expense}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  );
};

export default ExpenseModal;
