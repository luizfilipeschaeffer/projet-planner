import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  className?: string;
}

export function Modal({ isOpen, onClose, title, children, className }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div 
        className="fixed inset-0 bg-black/50" 
        onClick={onClose}
      />
      <div className={cn(
        "relative z-50 w-full max-w-lg rounded-lg bg-white p-6 shadow-xl",
        className
      )}>
        <div className="flex items-center justify-between mb-4">
          {title && <h2 className="text-sm font-semibold text-zinc-900">{title}</h2>}
          <button
            onClick={onClose}
            className="p-1.5 text-zinc-400 hover:text-zinc-600 hover:bg-zinc-100 rounded-md transition-colors"
          >
            <iconify-icon icon="solar:close-circle-linear" width={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
