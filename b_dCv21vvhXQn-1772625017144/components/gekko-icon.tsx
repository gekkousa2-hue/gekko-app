"use client"

import { cn } from "@/lib/utils"

interface GekkoIconProps {
  className?: string
  size?: number
}

export function GekkoIcon({ className, size = 24 }: GekkoIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("", className)}
    >
      {/* Gecko body */}
      <path
        d="M12 3C9.5 3 7.5 4.5 7 6.5C6.5 8.5 7 10 8 11L6 14C5.5 14.8 5.5 15.5 6 16L7 17C7.5 17.5 8 17.3 8.5 17L10 15.5L9.5 18C9.3 19 9.5 19.8 10 20.5L11 21.5C11.5 22 12 22 12.5 21.5L14 20C14.5 19.5 14.8 19 14.5 18L14 15.5L15.5 17C16 17.3 16.5 17.5 17 17L18 16C18.5 15.5 18.5 14.8 18 14L16 11C17 10 17.5 8.5 17 6.5C16.5 4.5 14.5 3 12 3Z"
        fill="currentColor"
        opacity="0.9"
      />
      {/* Left eye */}
      <circle cx="10" cy="6.5" r="1.5" fill="currentColor" />
      <circle cx="10" cy="6.5" r="0.7" fill="var(--card, white)" />
      {/* Right eye */}
      <circle cx="14" cy="6.5" r="1.5" fill="currentColor" />
      <circle cx="14" cy="6.5" r="0.7" fill="var(--card, white)" />
      {/* Toes - left front */}
      <path d="M6.5 13.5L5 12.5M6.5 14L4.5 14M6.5 14.5L5 15.5" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      {/* Toes - right front */}
      <path d="M17.5 13.5L19 12.5M17.5 14L19.5 14M17.5 14.5L19 15.5" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      {/* Toes - left back */}
      <path d="M9.5 18L8 19M9.5 18.5L8 20M9.5 19L9 21" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      {/* Toes - right back */}
      <path d="M14.5 18L16 19M14.5 18.5L16 20M14.5 19L15 21" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  )
}
