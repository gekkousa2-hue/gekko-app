"use client"

import Image from "next/image"
import { Heart, MessageCircle, UserPlus, ArrowLeft, CheckCheck } from "lucide-react"
import { motion } from "framer-motion"
import type { notifications as notificationsSource } from "@/lib/data"
import { UserAvatar } from "./user-avatar"

const typeIcons = {
  like: Heart,
  comment: MessageCircle,
  follow: UserPlus,
}

const typeColors = {
  like: "text-red-500",
  comment: "text-gekko",
  follow: "text-gekko-dark",
}

type NotificationItem = (typeof notificationsSource)[number] & { read?: boolean }

interface NotificationsPageProps {
  notifications?: NotificationItem[]
  onMarkAllRead?: () => void
  onBack: () => void
}

export function NotificationsPage({ notifications, onMarkAllRead, onBack }: NotificationsPageProps) {
  const safeNotifications = notifications ?? []
  const todayNotifications = safeNotifications.slice(0, 4)
  const olderNotifications = safeNotifications.slice(4)

  return (
    <div className="flex flex-col pb-4">
      <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-border bg-card/95 px-4 py-3 backdrop-blur-md lg:top-0">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-foreground" aria-label="Orqaga">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h2 className="text-lg font-bold text-foreground">Bildirishnomalar</h2>
        </div>
        {notifications.some((n) => !n.read) && (
          <button
            onClick={onMarkAllRead}
            className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground hover:bg-accent"
          >
            <CheckCheck className="h-3 w-3" />
            Hammasini o‘qilgan deb belgilash
          </button>
        )}
      </div>

      {/* Today */}
      <div className="px-4">
        <p className="mb-2 mt-3 text-sm font-semibold text-foreground">Bugun</p>
        {todayNotifications.map((notification, i) => {
          const Icon = typeIcons[notification.type]
          const isUnread = !notification.read
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              className={`flex items-center gap-3 rounded-xl py-3 transition-colors ${
                isUnread ? "bg-accent/40" : ""
              }`}
            >
              <div className="relative">
                <UserAvatar name={notification.user.name} size="md" />
                <div className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-card ${typeColors[notification.type]}`}>
                  <Icon className="h-3 w-3 fill-current" />
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">{notification.user.name}</span>{" "}
                  {notification.text}
                </p>
                <span className="text-xs text-muted-foreground">{notification.timeAgo}</span>
              </div>
              {notification.postImage && (
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                  <Image src={notification.postImage} alt="Post" fill className="object-cover" sizes="44px" />
                </div>
              )}
              {notification.type === "follow" && (
                <button className="shrink-0 rounded-lg bg-gekko px-4 py-1.5 text-xs font-semibold text-background">
                  Kuzatish
                </button>
              )}
            </motion.div>
          )
        })}
      </div>

      {/* Older */}
      <div className="mt-4 px-4">
        <p className="mb-2 text-sm font-semibold text-foreground">Oldingi</p>
        {olderNotifications.map((notification, i) => {
          const Icon = typeIcons[notification.type]
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2, delay: i * 0.05 }}
              className="flex items-center gap-3 rounded-xl py-3 transition-colors"
            >
              <div className="relative">
                <UserAvatar name={notification.user.name} size="md" />
                <div className={`absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-card ${typeColors[notification.type]}`}>
                  <Icon className="h-3 w-3 fill-current" />
                </div>
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">{notification.user.name}</span>{" "}
                  {notification.text}
                </p>
                <span className="text-xs text-muted-foreground">{notification.timeAgo}</span>
              </div>
              {notification.postImage && (
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-lg">
                  <Image src={notification.postImage} alt="Post" fill className="object-cover" sizes="44px" />
                </div>
              )}
              {notification.type === "follow" && (
                <button className="shrink-0 rounded-lg bg-secondary px-4 py-1.5 text-xs font-semibold text-secondary-foreground">
                  Kuzatilmoqda
                </button>
              )}
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
