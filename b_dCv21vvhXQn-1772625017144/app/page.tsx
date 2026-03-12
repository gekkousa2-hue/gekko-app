"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Header } from "@/components/header"
import { BottomNav } from "@/components/bottom-nav"
import { SideNav } from "@/components/side-nav"
import { FeedPage } from "@/components/feed-page"
import { ExplorePage } from "@/components/explore-page"
import { ProfilePage } from "@/components/profile-page"
import { VideoFeed } from "@/components/video-feed"
import { CreatePostModal } from "@/components/create-post-modal"
import { NotificationsPage } from "@/components/notifications-page"
import { MessengerPage } from "@/components/messenger-page"
import {
  posts as initialPosts,
  notifications as initialNotifications,
  type Post,
} from "@/lib/data"

type Tab = "home" | "explore" | "video" | "profile"
type Overlay = "notifications" | "messenger" | null

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("home")
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [activeOverlay, setActiveOverlay] = useState<Overlay>(null)
  const [feedPosts, setFeedPosts] = useState<Post[]>(initialPosts)
  const [notifications, setNotifications] = useState(
    () =>
      initialNotifications.map((n) => ({
        ...n,
        read: false as boolean,
      })) satisfies (typeof initialNotifications)[number][]
  )

  const isVideoTab = activeTab === "video"
  const hasOverlay = activeOverlay !== null

  function handleNotificationsClick() {
    setActiveOverlay(activeOverlay === "notifications" ? null : "notifications")
  }

  function handleMessengerClick() {
    setActiveOverlay(activeOverlay === "messenger" ? null : "messenger")
  }

  function handleCloseOverlay() {
    setActiveOverlay(null)
  }

  function handleTabChange(tab: Tab) {
    setActiveOverlay(null)
    setActiveTab(tab)
  }

  function handleCreatePost(newPost: Post) {
    setFeedPosts((prev) => [newPost, ...prev])
  }

  function handleMarkAllNotificationsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const unreadNotificationsCount = notifications.filter((n) => !n.read).length

  return (
    <div className="min-h-screen bg-background">
      {/* Side Nav (Desktop) */}
      <SideNav
        activeTab={activeTab}
        onTabChange={handleTabChange}
        onCreatePost={() => setShowCreateModal(true)}
        onMessengerClick={handleMessengerClick}
        onNotificationsClick={handleNotificationsClick}
      />

      {/* Main Content */}
      <div className="lg:ml-[72px] xl:ml-[244px]">
        <div className={isVideoTab && !hasOverlay ? "" : "mx-auto max-w-[640px]"}>
          {/* Mobile Header */}
          {activeTab === "home" && !hasOverlay && (
            <Header
              onNotificationsClick={handleNotificationsClick}
              onMessengerClick={handleMessengerClick}
              notificationCount={unreadNotificationsCount}
            />
          )}

          {/* Page Content */}
          <main className={isVideoTab && !hasOverlay ? "" : "pb-20 md:pb-0"}>
            <AnimatePresence mode="wait">
              {/* Overlays take priority */}
              {activeOverlay === "notifications" ? (
                <motion.div
                  key="notifications"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="min-h-screen"
                >
                  <NotificationsPage
                    notifications={notifications}
                    onMarkAllRead={handleMarkAllNotificationsRead}
                    onBack={handleCloseOverlay}
                  />
                </motion.div>
              ) : activeOverlay === "messenger" ? (
                <motion.div
                  key="messenger"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="fixed inset-0 z-50 bg-background lg:static lg:min-h-screen"
                >
                  <MessengerPage onBack={handleCloseOverlay} />
                </motion.div>
              ) : activeTab === "home" ? (
                <motion.div
                  key="home"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                >
                  <FeedPage posts={feedPosts} />
                </motion.div>
              ) : activeTab === "explore" ? (
                <motion.div
                  key="explore"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                >
                  <ExplorePage />
                </motion.div>
              ) : activeTab === "video" ? (
                <motion.div
                  key="video"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                >
                  <VideoFeed />
                </motion.div>
              ) : activeTab === "profile" ? (
                <motion.div
                  key="profile"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.12 }}
                >
                  <ProfilePage />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Bottom Nav (Mobile) */}
      {!hasOverlay && <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />}

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={showCreateModal}
        onCreatePost={handleCreatePost}
        onClose={() => setShowCreateModal(false)}
      />

    </div>
  )
}
