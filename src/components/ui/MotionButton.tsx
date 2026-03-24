'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface MotionButtonProps {
  children: ReactNode;
  href?: string;
  className?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export default function MotionButton({ 
  children, 
  href, 
  className = '', 
  onClick, 
  variant = 'primary' 
}: MotionButtonProps) {
  const baseClasses = 'inline-flex items-center gap-3 px-8 py-4 rounded-3xl font-semibold text-lg transition-all duration-300 focus:outline-none focus:ring-4';

  const variants = variant === 'primary' 
    ? 'bg-gradient-to-r from-black to-gray-900 text-white shadow-xl hover:shadow-2xl shadow-black/20 hover:scale-[1.02]' 
    : 'border-2 border-black hover:bg-black hover:text-white shadow-lg hover:shadow-xl';

  const content = (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseClasses} ${variants} ${className}`}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="no-underline">
        {content}
      </Link>
    );
  }

  return content;
}

