import React from 'react'
import './Button.css'

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  loading = false, 
  onClick, 
  type = 'button',
  className = '',
  ...props 
}) => {
  const baseClass = 'shared-button'
  const variantClass = `shared-button--${variant}`
  const sizeClass = `shared-button--${size}`
  const disabledClass = disabled ? 'shared-button--disabled' : ''
  const loadingClass = loading ? 'shared-button--loading' : ''
  
  const classes = [
    baseClass,
    variantClass,
    sizeClass,
    disabledClass,
    loadingClass,
    className
  ].filter(Boolean).join(' ')

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <span className="shared-button__spinner"></span>}
      <span className="shared-button__content">{children}</span>
    </button>
  )
}

export default Button
