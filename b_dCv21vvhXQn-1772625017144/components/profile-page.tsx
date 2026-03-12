"use client"

import { useState } from "react"
import Image from "next/image"
import { Settings, Grid3X3, Bookmark, Tag, ChevronDown, BadgeCheck } from "lucide-react"
import { motion } from "framer-motion"
import { currentUser, profilePosts } from "@/lib/data"
import { UserAvatar } from "./user-avatar"

type ProfileTab = "posts" | "saved" | "tagged"

const stats = [
  { label: "post", value: 47 },
  { label: "kuzatuvchi", value: "2.8K" },
  { label: "kuzatish", value: 892 },
]

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>("posts")
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="flex flex-col pb-4">
      {/* Profile Header */}
      <div className="border-b border-border bg-card">
        {/* Top Bar */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-1.5">
            <h2 className="text-lg font-bold text-foreground">{currentUser.username}</h2>
            <BadgeCheck className="h-4.5 w-4.5 fill-gekko text-card" />
            <ChevronDown className="h-4 w-4 text-foreground" />
          </div>
          <button className="text-foreground" aria-label="Sozlamalar">
            <Settings className="h-6 w-6" />
          </button>
        </div>

        {/* Profile Info */}
        <div className="flex items-center gap-6 px-6 py-4">
          <UserAvatar name={currentUser.name} size="xl" />
          <div className="flex flex-1 justify-around">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center">
                <span className="text-lg font-bold text-foreground">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div className="px-6 pb-4">
          <p className="text-sm font-semibold text-foreground">{currentUser.name}</p>
          <p className="mt-1 text-sm text-foreground">
            {"Toshkentlik. Sayohat va taom tayyorlash sevuvchi. O'zbekistonning go'zalliklarini dunyoga ko'rsataman! 🇺🇿"}
          </p>
          <p className="mt-0.5 text-sm text-gekko">toshkent.uz</p>
        </div>

        {/* Edit Button */}
        <div className="flex gap-2 px-6 pb-4">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={() => setIsEditing(!isEditing)}
            className="flex-1 rounded-lg bg-secondary py-2 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent"
          >
            Profilni tahrirlash
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            className="rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground transition-colors hover:bg-accent"
          >
            Ulashish
          </motion.button>
        </div>

        {/* Edit Profile Form */}
        {isEditing && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-border px-6 py-4"
          >
            <div className="flex flex-col gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Ism</label>
                <input
                  type="text"
                  defaultValue={currentUser.name}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gekko/30"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Foydalanuvchi nomi</label>
                <input
                  type="text"
                  defaultValue={currentUser.username}
                  className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gekko/30"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Bio</label>
                <textarea
                  defaultValue="Toshkentlik. Sayohat va taom tayyorlash sevuvchi."
                  rows={3}
                  className="w-full resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-gekko/30"
                />
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 rounded-lg bg-gekko py-2 text-sm font-semibold text-background transition-colors hover:bg-gekko-dark"
                >
                  Saqlash
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 rounded-lg bg-secondary py-2 text-sm font-semibold text-secondary-foreground"
                >
                  Bekor qilish
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* Tabs */}
        <div className="flex border-t border-border">
          {([
            { id: "posts" as ProfileTab, icon: Grid3X3, label: "Postlar" },
            { id: "saved" as ProfileTab, icon: Bookmark, label: "Saqlangan" },
            { id: "tagged" as ProfileTab, icon: Tag, label: "Belgilangan" },
          ]).map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex flex-1 items-center justify-center gap-1.5 py-3 text-xs transition-colors ${
                  isActive ? "text-foreground" : "text-muted-foreground"
                }`}
                aria-label={tab.label}
              >
                <Icon className="h-5 w-5" />
                <span className="hidden sm:inline">{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="profileTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="grid grid-cols-3 gap-0.5 px-0.5 pt-0.5">
        {profilePosts.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, delay: i * 0.05 }}
            className="relative aspect-square cursor-pointer overflow-hidden"
          >
            <Image
              src={img}
              alt={`Post ${i + 1}`}
              fill
              className="object-cover transition-opacity hover:opacity-80"
              sizes="(max-width: 640px) 33vw, 200px"
            />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
