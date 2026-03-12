"use client"

import { Send } from "lucide-react"
import { motion } from "framer-motion"
import { GekkoIcon } from "./gekko-icon"

interface HeaderProps {
  onNotificationsClick?: () => void
  onMessengerClick?: () => void
  notificationCount?: number
  unreadMessagesCount?: number
}

export function Header({
  onNotificationsClick,
  onMessengerClick,
  notificationCount = 0,
  unreadMessagesCount = 0,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-card/95 px-4 py-3 backdrop-blur-md lg:hidden">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex items-center gap-1.5"
      >
        <GekkoIcon size={22} className="text-gekko" />
        <span className="text-xl font-bold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-display), sans-serif' }}>
          GEKKO
        </span>
      </motion.div>
      <div className="flex items-center gap-1">
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={onNotificationsClick}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-accent"
          aria-label="Bildirishnomalar"
        >
          <GekkoIcon size={26} className="text-foreground" />
          {notificationCount > 0 && (
            <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gekko px-1 text-[9px] font-bold text-background">
              {notificationCount}
            </span>
          )}
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={onMessengerClick}
          className="relative flex h-10 w-10 items-center justify-center rounded-xl text-foreground transition-colors hover:bg-accent"
          aria-label="Xabarlar"
        >
          <Send className="h-6 w-6" />
          {unreadMessagesCount > 0 && (
            <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gekko px-1 text-[9px] font-bold text-background">
              {unreadMessagesCount}
            </span>
          )}
        </motion.button>
      </div>
    </header>
  )
}
