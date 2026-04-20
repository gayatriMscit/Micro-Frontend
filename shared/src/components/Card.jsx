import React from 'react'
import './Card.css'

const Card = ({ 
  children, 
  title, 
  subtitle, 
  footer, 
  variant = 'default', 
  hover = false, 
  className = '',
  ...props 
}) => {
  const baseClass = 'shared-card'
  const variantClass = `shared-card--${variant}`
  const hoverClass = hover ? 'shared-card--hover' : ''
  
  const classes = [
    baseClass,
    variantClass,
    hoverClass,
    className
  ].filter(Boolean).join(' ')

  return (
    <div className={classes} {...props}>
      {(title || subtitle) && (
        <div className="shared-card__header">
          {title && <h3 className="shared-card__title">{title}</h3>}
          {subtitle && <p className="shared-card__subtitle">{subtitle}</p>}
        </div>
      )}
      
      <div className="shared-card__content">
        {children}
      </div>
      
      {footer && (
        <div className="shared-card__footer">
          {footer}
        </div>
      )}
    </div>
  )
}

export default Card
