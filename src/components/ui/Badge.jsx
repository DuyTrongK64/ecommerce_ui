import React from 'react';

const Badge = ({ children, type = 'info' }) => {
  const styles = {
    info: "bg-blue-50 text-blue-700 border border-blue-100",
    success: "bg-green-50 text-green-700 border border-green-100",
    warning: "bg-yellow-50 text-yellow-700 border border-yellow-100",
    danger: "bg-red-50 text-red-700 border border-red-100",
    gray: "bg-gray-100 text-gray-700 border border-gray-200",
  };
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[type]}`}>{children}</span>;
};

export default Badge;
