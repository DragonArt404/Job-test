import { useState } from 'react';

export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  type?: 'text' | 'password';
  clearable?: boolean;
  showPasswordToggle?: boolean;
}

const sizeMap = {
  sm: 'py-1 px-2 text-sm',
  md: 'py-2 px-3 text-base',
  lg: 'py-3 px-4 text-lg',
};

const variantMap = {
  filled: 'bg-gray-100 border-transparent',
  outlined: 'bg-transparent border',
  ghost: 'bg-transparent border-0',
};

export const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled,
  invalid,
  loading,
  variant = 'outlined',
  size = 'md',
  type = 'text',
  clearable = false,
  showPasswordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword && showPasswordToggle && showPassword ? 'text' : type;

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="font-medium text-sm mb-1" aria-label={label}>
          {label}
        </label>
      )}
      <div className="relative">
        <input
          aria-disabled={disabled}
          aria-invalid={invalid}
          className={`w-full rounded transition outline-none
            ${sizeMap[size]}
            ${variantMap[variant]}
            ${invalid ? 'border-red-500' : 'border-gray-300'}
            ${disabled ? 'bg-gray-200 cursor-not-allowed' : ''}
            ${loading ? 'pr-8' : ''}`}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          type={inputType}
          autoComplete="off"
        />
        {clearable && value && !disabled && (
          <button
            onClick={() =>
              onChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>)
            }
            type="button"
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900"
            aria-label="Clear input"
            tabIndex={-1}
          >
            ✕
          </button>
        )}
        {isPassword && showPasswordToggle && (
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            className="absolute right-7 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-900"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            tabIndex={-1}
          >
            {showPassword ? '🙈' : '👁'}
          </button>
        )}
        {loading && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2 animate-spin">⏳</span>
        )}
      </div>
      {invalid && errorMessage ? (
        <div className="text-xs text-red-500">{errorMessage}</div>
      ) : helperText ? (
        <div className="text-xs text-gray-500">{helperText}</div>
      ) : null}
    </div>
  );
};
