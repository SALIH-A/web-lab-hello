import { InputHTMLAttributes } from 'react';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helpText?: string;
}

export default function Input({
  label,
  error,
  helpText,
  id,
  ...props
}: InputProps) {
  return (
    <div className={`flex flex-col gap-1.5 ${props.className || ''}`}>
      {label && (
        <label htmlFor={id} className="text-sm font-semibold text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`w-full px-4 py-2.5 rounded-xl border text-gray-900 focus:outline-none focus:ring-4 transition-all duration-200 dark:bg-gray-800 dark:text-gray-100 ${
          error
            ? "border-red-500 focus:border-red-500 focus:ring-red-500/20"
            : "border-gray-200 dark:border-gray-700 focus:border-blue-500 focus:ring-blue-500/20"
        } ${props.disabled ? "bg-gray-100 dark:bg-gray-900 cursor-not-allowed opacity-75" : "bg-white dark:bg-gray-800"}`}
        aria-describedby={
          error ? `${id}-error` : helpText ? `${id}-help` : undefined
        }
        {...props}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-sm text-red-600 dark:text-red-400 font-medium mt-1">
          {error}
        </p>
      )}
      {helpText && !error && (
        <p id={`${id}-help`} className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {helpText}
        </p>
      )}
    </div>
  );
}
