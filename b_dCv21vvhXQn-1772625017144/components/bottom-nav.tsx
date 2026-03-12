"use client"

import { Home, Search, Play, User } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

type Tab = "home" | "explore" | "video" | "profile"

interface BottomNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const navItems: { id: Tab; icon: typeof Home; label: string }[] = [
  { id: "home", icon: Home, label: "Asosiy" },
  { id: "explore", icon: Search, label: "Qidiruv" },
  { id: "video", icon: Play, label: "Video" },
  { id: "profile", icon: User, label: "Profil" },
]

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md md:hidden"
      role="navigation"
      aria-label="Asosiy navigatsiya"
    >
      <div className="mx-auto flex max-w-lg items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "relative flex flex-col items-center gap-0.5 px-4 py-1 transition-colors",
                isActive ? "text-foreground" : "text-muted-foreground"
              )}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <motion.div whileTap={{ scale: 0.85 }}>
                <Icon
                  className={cn(
                    "h-6 w-6",
                    isActive && item.id === "video" && "fill-foreground",
                    isActive && item.id !== "video" && "stroke-[2.5px]"
                  )}
                />
              </motion.div>
              <span className="text-[10px]">{item.label}</span>
              {isActive && (
                <motion.div
                  layoutId="bottomNavIndicator"
                  className="absolute -top-2 h-0.5 w-6 rounded-full bg-gekko"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
