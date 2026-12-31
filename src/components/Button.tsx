import React from 'react'
import { BUTTON_CLASSES } from '../styles/buttons'

interface ButtonProps {
  children: React.ReactNode
  className?: string
  disabled?: boolean
  onClick?: (event?: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void
  type?: HTMLButtonElement['type']
  value?: string
}

export function Button({
  children,
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  value,
  ...rest
}: ButtonProps) {
  return (
    <button
      className={`${BUTTON_CLASSES.pressable} disabled:bg-gray-300 disabled:inset-shadow-none ${className}`}
      disabled={disabled}
      type={type}
      onClick={onClick}
      value={value}
      {...rest}
    >
      {children}
    </button>
  )
}
