import type { ReactNode } from 'react';

export interface AlertProps {
  children: ReactNode;
  variant?: "info" | "success" | "warning" | "error";
  title?: string;
  dismissible?: boolean;
  onDismiss?: () => void;
  className?: string;
}

export default function Alert({
  children,
  variant = "info",
  title,
  dismissible = false,
  onDismiss,
  className = ""
}: AlertProps) {
  const variants = {
    info: `border-blue-500 text-blue-800 bg-blue-50 dark:bg-blue-900/40 dark:text-blue-200`,
    success: `border-green-500 text-green-800 bg-green-50 dark:bg-green-900/40 dark:text-green-200`,
    warning: `border-amber-500 text-amber-800 bg-amber-50 dark:bg-amber-900/40 dark:text-amber-200`,
    error: `border-red-500 text-red-800 bg-red-50 dark:bg-red-900/40 dark:text-red-200`,
  };

  return (
    <div role="alert" className={`border-l-4 rounded-r-xl p-5 flex shadow-sm ${variants[variant]} ${className}`}>
      <div className="flex-1">
        {title && <h4 className="font-bold text-lg mb-1">{title}</h4>}
        <div className="text-sm opacity-90 leading-relaxed font-medium">{children}</div>
      </div>
      {dismissible && (
        <button
          onClick={onDismiss}
          className="ml-4 opacity-60 hover:opacity-100 transition-opacity p-1 hover:bg-black/5 dark:hover:bg-white/10 rounded-md"
          aria-label="Kapat"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
