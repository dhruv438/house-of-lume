import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  variant?: 'line' | 'box';
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, variant = 'box', className = '', style, id, ...props }, ref) => {
    const inputClass = variant === 'line' ? 'input-field' : 'input-box';
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
        {label && (
          <label
            htmlFor={inputId}
            className="label-caps"
            style={{ fontSize: '11px', color: error ? 'var(--error)' : 'var(--muted)' }}
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`${inputClass} ${className}`.trim()}
          style={{
            borderColor: error ? 'var(--error)' : undefined,
            ...style,
          }}
          {...props}
        />
        {error && (
          <p style={{ fontSize: '12px', color: 'var(--error)', marginTop: '2px' }}>{error}</p>
        )}
        {hint && !error && (
          <p style={{ fontSize: '12px', color: 'var(--muted)', marginTop: '2px' }}>{hint}</p>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
export default Input;
