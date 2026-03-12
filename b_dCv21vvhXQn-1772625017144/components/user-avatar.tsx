"use client"

import { cn } from "@/lib/utils"

interface UserAvatarProps {
  name: string
  size?: "sm" | "md" | "lg" | "xl"
  hasStory?: boolean
  storyViewed?: boolean
  className?: string
}

const sizeMap = {
  sm: "h-8 w-8 text-xs",
  md: "h-12 w-12 text-sm",
  lg: "h-16 w-16 text-base",
  xl: "h-24 w-24 text-xl",
}

const ringSize = {
  sm: "ring-2",
  md: "ring-2",
  lg: "ring-[3px]",
  xl: "ring-[3px]",
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2)
}

function getColor(name: string) {
  const colors = [
    "bg-gekko text-foreground",
    "bg-gekko-dark text-card",
    "bg-gekko-dim text-card",
    "bg-muted-foreground text-card",
    "bg-foreground/80 text-card",
  ]
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  return colors[Math.abs(hash) % colors.length]
}

export function UserAvatar({ name, size = "md", hasStory, storyViewed, className }: UserAvatarProps) {
  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center rounded-full font-semibold",
        sizeMap[size],
        getColor(name),
        hasStory && !storyViewed && `${ringSize[size]} ring-gekko ring-offset-2 ring-offset-background`,
        hasStory && storyViewed && `${ringSize[size]} ring-muted-foreground/30 ring-offset-2 ring-offset-background`,
        className
      )}
      aria-label={`${name} profil rasmi`}
    >
      {getInitials(name)}
    </div>
  )
}
