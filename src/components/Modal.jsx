import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal = ({
  isOpen,
  onClose,
  children
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return <div className="fixed inset-0 z-50 flex items-center justify-center">
    <div className="absolute inset-0 bg-black bg-opacity-50" onClick={onClose} />
    <div className="relative bg-white rounded-lg w-full max-w-[552px] mx-4">
      <button onClick={onClose} className="absolute top-4 right-4 text-[rgba(0,0,0,0.6)] hover:bg-[rgba(0,0,0,0.08)] p-1 rounded-full transition-colors">
        <X className="w-5 h-5" />
      </button>
      {children}
    </div>
  </div>;
};

export default Modal;