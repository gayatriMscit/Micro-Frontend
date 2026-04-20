import React from 'react'
import './LoadingSpinner.css'

const LoadingSpinner = ({ 
  size = 'medium', 
  color = 'primary', 
  text = '', 
  className = '',
  ...props 
}) => {
  const baseClass = 'shared-loading-spinner'
  const sizeClass = `shared-loading-spinner--${size}`
  const colorClass = `shared-loading-spinner--${color}`
  
  const classes = [
    baseClass,
    sizeClass,
    colorClass,
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={classes} {...props}>
      <div className="shared-loading-spinner__circle"></div>
      {text && <div className="shared-loading-spinner__text">{text}</div>}
    </div>
  )
}

export default LoadingSpinner
