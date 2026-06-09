import React from 'react';

/**
 * Button — reusable CTA button with two visual variants.
 *
 * Props:
 *   variant   — 'primary' (filled, dark) | 'text' (underline arrow). Default: 'primary'
 *   href      — when provided, renders an <a> tag instead of <button>
 *   onClick   — click handler (only for <button>)
 *   children  — button label
 *   className — additional CSS classes
 */
const Button = ({ variant = 'primary', href, onClick, children, className = '', ...rest }) => {
  const cls = `${variant === 'text' ? 'btn-text' : 'btn-primary'} ${className}`.trim();

  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls} {...rest}>
      {children}
    </button>
  );
};

export default Button;
