import type { ReactNode } from 'react';

export interface CardProps {
  children: ReactNode;
  variant?: "elevated" | "outlined" | "filled";
  title?: string;
  image?: string;
  imageAlt?: string;
  className?: string;
}

export default function Card({
  children,
  variant = "outlined",
  title,
  image,
  imageAlt = "Card image",
  className = ""
}: CardProps) {
  const base = `rounded-2xl transition-all duration-300 overflow-hidden flex flex-col h-full`;

  const variants = {
    elevated: `bg-white shadow-xl hover:-translate-y-2 hover:shadow-2xl dark:bg-gray-800 dark:shadow-gray-900/50`,
    outlined: `border-2 border-gray-200 dark:border-gray-700 bg-transparent`,
    filled: `bg-gray-100 dark:bg-gray-800`,
  };

  return (
    <div className={`${base} ${variants[variant]} ${className}`}>
      {image && (
        <div className="w-full h-48 overflow-hidden">
          <img src={image} alt={imageAlt} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-6 flex flex-col flex-1">
        {title && <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
