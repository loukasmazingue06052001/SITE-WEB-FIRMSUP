"use client"

import React, { useRef } from 'react'
import { cn } from '@/lib/utils'

interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
}

export const RippleButton = ({ children, className, onClick, ...props }: RippleButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null)

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current
    if (!button) return

    const rect = button.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.max(rect.width, rect.height) * 2

    const ripple = document.createElement('span')
    ripple.style.cssText = `
      position: absolute;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: rgba(255,255,255,0.35);
      top: ${y - size / 2}px;
      left: ${x - size / 2}px;
      transform: scale(0);
      animation: ripple-effect 0.55s ease-out forwards;
      pointer-events: none;
    `
    button.appendChild(ripple)
    setTimeout(() => ripple.remove(), 600)
    onClick?.(e)
  }

  return (
    <>
      <style>{`@keyframes ripple-effect { to { transform: scale(1); opacity: 0; } }`}</style>
      <button
        ref={buttonRef}
        className={cn('relative overflow-hidden', className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </button>
    </>
  )
}
