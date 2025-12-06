import React from 'react';

const Input = ({ label, className = '', ...props }) => (
  <div className={`mb-3 ${className}`}>
    {label && <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>}
    <input className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder-gray-400" {...props} />
  </div>
);

export default Input;
