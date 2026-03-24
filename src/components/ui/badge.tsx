import * as React from "react"

export function Badge({ 
  className, 
  variant = "default",
  ...props 
}: React.HTMLAttributes<HTMLDivElement> & { variant?: 'default' | 'secondary' | 'destructive' | 'outline' }) {
  return (
    <div 
      className={`
        inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors
        ${variant === 'default' ? 'bg-blue-500 text-white border-transparent hover:bg-blue-600' : ''}
        ${variant === 'secondary' ? 'bg-gray-200 text-gray-800 border-transparent hover:bg-gray-300' : ''}
        ${variant === 'destructive' ? 'bg-red-500 text-white border-transparent hover:bg-red-600' : ''}
        ${variant === 'outline' ? 'border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50' : ''}
        ${className || ''}
      `}
      {...props}
    />
  )
}

