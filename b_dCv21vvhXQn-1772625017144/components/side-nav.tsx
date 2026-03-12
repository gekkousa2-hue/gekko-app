"use client"

import { Home, Search, Play, User, PlusSquare, Send, Menu } from "lucide-react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import { GekkoIcon } from "./gekko-icon"

type Tab = "home" | "explore" | "video" | "profile"

interface SideNavProps {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  onCreatePost?: () => void
  onMessengerClick?: () => void
  onNotificationsClick?: () => void
  unreadMessagesCount?: number
}

const navItems: { id: Tab | "create" | "notifications" | "messages"; icon: typeof Home; label: string }[] = [
  { id: "home", icon: Home, label: "Asosiy" },
  { id: "explore", icon: Search, label: "Qidiruv" },
  { id: "video", icon: Play, label: "Video" },
  { id: "messages", icon: Send, label: "Xabarlar" },
  { id: "notifications", icon: Home, label: "Bildirishnomalar" },
  { id: "create", icon: PlusSquare, label: "Yangi post" },
  { id: "profile", icon: User, label: "Profil" },
]

export function SideNav({
  activeTab,
  onTabChange,
  onCreatePost,
  onMessengerClick,
  onNotificationsClick,
  unreadMessagesCount = 0,
}: SideNavProps) {
  return (
    <nav
      className="fixed left-0 top-0 z-50 hidden h-full w-[72px] flex-col border-r border-border bg-card py-6 lg:flex xl:w-[244px]"
      role="navigation"
      aria-label="Asosiy navigatsiya"
    >
      {/* Logo */}
      <div className="mb-8 flex items-center px-4 xl:px-6">
        <div className="hidden items-center gap-2 xl:flex">
          <GekkoIcon size={28} className="text-gekko" />
          <h1 className="text-xl font-bold tracking-tight text-foreground" style={{ fontFamily: 'var(--font-display), sans-serif' }}>
            GEKKO
          </h1>
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gekko/10 xl:hidden">
          <GekkoIcon size={24} className="text-gekko" />
        </div>
      </div>

      {/* Nav Items */}
      <div className="flex flex-1 flex-col gap-1 px-3">
        {navItems.map((item) => {
          const isActive = item.id !== "create" && item.id !== "notifications" && item.id !== "messages" && activeTab === item.id
          const isNotification = item.id === "notifications"
          const isMessages = item.id === "messages"

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === "create") {
                  onCreatePost?.()
                } else if (item.id === "notifications") {
                  onNotificationsClick?.()
                } else if (item.id === "messages") {
                  onMessengerClick?.()
                } else {
                  onTabChange(item.id as Tab)
                }
              }}
              className={cn(
                "group relative flex items-center gap-4 rounded-xl px-3 py-3 transition-all hover:bg-accent",
                isActive ? "font-semibold text-foreground" : "text-muted-foreground"
              )}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              {isActive && (
                <motion.div
                  layoutId="sideNavIndicator"
                  className="absolute left-0 h-6 w-1 rounded-r-full bg-gekko"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                {isNotification ? (
                  <GekkoIcon size={24} className={cn(isActive ? "text-foreground" : "text-muted-foreground")} />
                ) : (
                  <item.icon className={cn("h-6 w-6", isActive && "stroke-[2.5px]")} />
                )}
              </motion.div>
              <span className="hidden xl:block">{item.label}</span>
              {isMessages && unreadMessagesCount > 0 && (
                <span className="hidden rounded-full bg-gekko px-1.5 py-0.5 text-[10px] font-bold text-background xl:inline-flex">
                  {unreadMessagesCount}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Bottom */}
      <div className="px-3">
        <button className="flex items-center gap-4 rounded-xl px-3 py-3 text-muted-foreground transition-all hover:bg-accent">
          <Menu className="h-6 w-6" />
          <span className="hidden xl:block">Yana</span>
        </button>
      </div>
    </nav>
  )
}
