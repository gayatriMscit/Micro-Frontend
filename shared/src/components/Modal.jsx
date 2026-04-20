import React, { useEffect } from 'react'
import './Modal.css'

const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  size = 'medium', 
  closeOnOverlayClick = true,
  showCloseButton = true,
  className = '',
  ...props 
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleOverlayClick = (e) => {
    if (closeOnOverlayClick && e.target === e.currentTarget) {
      onClose()
    }
  }

  const baseClass = 'shared-modal'
  const sizeClass = `shared-modal--${size}`
  
  const classes = [
    baseClass,
    sizeClass,
    className
  ].filter(Boolean).join(' ')

  return (
    <div className="shared-modal-overlay" onClick={handleOverlayClick}>
      <div className={classes} {...props}>
        {(title || showCloseButton) && (
          <div className="shared-modal__header">
            {title && <h2 className="shared-modal__title">{title}</h2>}
            {showCloseButton && (
              <button 
                className="shared-modal__close" 
                onClick={onClose}
                aria-label="Close modal"
              >
                ×
              </button>
            )}
          </div>
        )}
        
        <div className="shared-modal__content">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Modal
