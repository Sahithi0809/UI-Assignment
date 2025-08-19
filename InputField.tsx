import React from 'react';

interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  clearButton?: boolean;
  passwordToggle?: boolean;
}

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  variant = 'outlined',
  size = 'md',
  clearButton,
  passwordToggle,
}) => {
  const sizeClasses = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
  };

  const variantClasses = {
    filled: 'bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600',
    outlined: 'bg-white dark:bg-gray-800 border border-gray-400 dark:border-gray-600',
    ghost: 'bg-transparent border border-transparent',
  };

  const inputType = passwordToggle ? 'password' : 'text';

  return (
    <div className="mb-4 relative">
      {label && (
        <label className="block mb-1 font-medium text-gray-900 dark:text-gray-200">
          {label}
        </label>
      )}

      <div className="relative">
        <input
          type={inputType}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={`${sizeClasses[size]} ${variantClasses[variant]} w-full rounded-lg
            focus:outline-none focus:ring-2 focus:ring-purple-400 dark:focus:ring-pink-500
            transition-colors duration-200
            ${invalid ? 'border-red-500 dark:border-red-400' : 'border-gray-400 dark:border-gray-600'}
            hover:border-purple-400 dark:hover:border-pink-500`}
        />

        {/* Clear Button */}
        {clearButton && value && (
          <button
            type="button"
            onClick={() => onChange && onChange({ target: { value: '' } } as any)}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300"
          >
            ✕
          </button>
        )}

        {/* Static Eye Icon */}
        {passwordToggle && (
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 text-gray-500 dark:text-gray-300">
            
          </div>
        )}
      </div>

      {helperText && !invalid && (
        <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{helperText}</p>
      )}
      {invalid && errorMessage && (
        <p className="text-red-500 text-sm mt-1">{errorMessage}</p>
      )}
    </div>
  );
};
