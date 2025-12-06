import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', size = 'md', type = 'button', disabled = false }) => {
  const base = "rounded-lg font-medium transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const sizes = { xs: "px-2 py-1 text-xs", sm: "px-3 py-1.5 text-sm", md: "px-4 py-2 text-sm", lg: "px-6 py-3 text-base" };
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-100",
    secondary: "bg-white hover:bg-gray-50 text-gray-700 border border-gray-200",
    danger: "bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-100",
    success: "bg-green-600 hover:bg-green-700 text-white shadow-md shadow-green-100",
    warning: "bg-yellow-400 hover:bg-yellow-500 text-blue-900 shadow-md shadow-yellow-100",
    ghost: "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
  };
  return (
    <button 
      type={type}
      onClick={onClick} 
      disabled={disabled}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
