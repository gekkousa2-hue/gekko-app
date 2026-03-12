"use client"

import { useState } from "react"
import { X, Image as ImageIcon, MapPin, Users, Camera, Film, Play } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { UserAvatar } from "./user-avatar"
import { currentUser, type Post } from "@/lib/data"

interface CreatePostModalProps {
  isOpen: boolean
  onClose: () => void
  onCreatePost?: (post: Post) => void
}

type MediaType = "image" | "video"

const predefinedImages = [
  '/images/registan.jpg',
  '/images/plov.jpg',
  '/images/tashkent-city.jpg',
  '/images/chimgan.jpg',
  '/images/minor-mosque.jpg',
  '/images/samsa.jpg',
]

const predefinedVideos = [
  { thumbnail: '/images/registan.jpg', label: 'Registon aylanmasi' },
  { thumbnail: '/images/chorsu-bazaar.jpg', label: 'Chorsu bozori' },
  { thumbnail: '/images/chimgan.jpg', label: "Chimgon tog'lari" },
]

export function CreatePostModal({ isOpen, onClose, onCreatePost }: CreatePostModalProps) {
  const [caption, setCaption] = useState("")
  const [location, setLocation] = useState("")
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null)
  const [selectedMediaType, setSelectedMediaType] = useState<MediaType>("image")
  const [isPosting, setIsPosting] = useState(false)
  const [activeTab, setActiveTab] = useState<MediaType>("image")

  function handlePost() {
    if (!caption.trim() && !selectedMedia) return

    const newPost: Post = {
      id: `post-${Date.now()}`,
      user: currentUser,
      image: selectedMedia ?? "/images/registan.jpg",
      caption: caption.trim() || "",
      likes: 0,
      comments: [],
      timeAgo: "hozir",
      location: location.trim() || undefined,
    }

    setIsPosting(true)
    if (onCreatePost) {
      onCreatePost(newPost)
    }
    setIsPosting(false)
    setCaption("")
    setLocation("")
    setSelectedMedia(null)
    onClose()
  }

  function selectImage(img: string) {
    setSelectedMedia(img)
    setSelectedMediaType("image")
  }

  function selectVideo(thumb: string) {
    setSelectedMedia(thumb)
    setSelectedMediaType("video")
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-foreground/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: "100%", scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: "100%", scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed inset-x-0 bottom-0 z-[70] max-h-[92vh] overflow-y-auto rounded-t-3xl bg-card shadow-2xl sm:inset-x-auto sm:inset-y-auto sm:left-1/2 sm:top-1/2 sm:max-h-[85vh] sm:w-full sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-2xl"
            role="dialog"
            aria-modal="true"
            aria-label="Yangi post yaratish"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <button onClick={onClose} className="text-foreground" aria-label="Yopish">
                <X className="h-6 w-6" />
              </button>
              <h2 className="text-base font-semibold text-foreground">Yangi Post</h2>
              <button
                onClick={handlePost}
                disabled={isPosting || (!caption.trim() && !selectedMedia)}
                className="text-sm font-semibold text-gekko disabled:opacity-40"
              >
                {isPosting ? "Joylanmoqda..." : "Ulashish"}
              </button>
            </div>

            <div className="p-4">
              {/* User row */}
              <div className="mb-4 flex items-center gap-3">
                <UserAvatar name={currentUser.name} size="sm" />
                <span className="text-sm font-semibold text-card-foreground">{currentUser.username}</span>
              </div>

              {/* Caption */}
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                placeholder="Nima haqida yozmoqchisiz..."
                rows={3}
                className="w-full resize-none bg-transparent text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none"
                maxLength={2200}
              />
              <div className="mb-3 text-right text-xs text-muted-foreground">
                {caption.length}/2200
              </div>

              {/* Selected Media Preview */}
              {selectedMedia && (
                <div className="relative mb-4 overflow-hidden rounded-xl">
                  <img src={selectedMedia} alt="Tanlangan media" className="aspect-square w-full object-cover" />
                  {selectedMediaType === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-foreground/20">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-card/90 shadow-lg">
                        <Play className="ml-0.5 h-7 w-7 fill-foreground text-foreground" />
                      </div>
                    </div>
                  )}
                  <button
                    onClick={() => setSelectedMedia(null)}
                    className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-foreground/60 text-card"
                    aria-label="Olib tashlash"
                  >
                    <X className="h-4 w-4" />
                  </button>
                  {selectedMediaType === "video" && (
                    <div className="absolute bottom-2 left-2 rounded-md bg-foreground/60 px-2 py-0.5 text-xs font-medium text-card">
                      Video
                    </div>
                  )}
                </div>
              )}

              {/* Media Selection Tabs */}
              {!selectedMedia && (
                <div className="mb-3">
                  <div className="mb-3 flex gap-1 rounded-xl bg-secondary p-1">
                    <button
                      onClick={() => setActiveTab("image")}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
                        activeTab === "image"
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground"
                      }`}
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      Rasm
                    </button>
                    <button
                      onClick={() => setActiveTab("video")}
                      className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-semibold transition-colors ${
                        activeTab === "video"
                          ? "bg-card text-foreground shadow-sm"
                          : "text-muted-foreground"
                      }`}
                    >
                      <Film className="h-3.5 w-3.5" />
                      Video
                    </button>
                  </div>

                  <AnimatePresence mode="wait">
                    {activeTab === "image" ? (
                      <motion.div
                        key="images"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.15 }}
                        className="grid grid-cols-3 gap-1.5"
                      >
                        {predefinedImages.map((img, i) => (
                          <button
                            key={i}
                            onClick={() => selectImage(img)}
                            className="relative aspect-square overflow-hidden rounded-lg transition-opacity hover:opacity-80"
                          >
                            <img src={img} alt={`Rasm ${i + 1}`} className="h-full w-full object-cover" />
                          </button>
                        ))}
                      </motion.div>
                    ) : (
                      <motion.div
                        key="videos"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.15 }}
                        className="flex flex-col gap-2"
                      >
                        {predefinedVideos.map((vid, i) => (
                          <button
                            key={i}
                            onClick={() => selectVideo(vid.thumbnail)}
                            className="flex items-center gap-3 rounded-xl bg-secondary p-2.5 transition-colors hover:bg-accent"
                          >
                            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                              <img src={vid.thumbnail} alt={vid.label} className="h-full w-full object-cover" />
                              <div className="absolute inset-0 flex items-center justify-center bg-foreground/30">
                                <Play className="h-5 w-5 fill-card text-card" />
                              </div>
                            </div>
                            <div className="flex flex-1 flex-col items-start gap-0.5">
                              <span className="text-sm font-medium text-foreground">{vid.label}</span>
                              <span className="text-xs text-muted-foreground">Qisqa video</span>
                            </div>
                            <Film className="h-5 w-5 text-muted-foreground" />
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Location */}
              <div className="mb-3 flex items-center gap-2 rounded-lg border border-border px-3 py-2.5">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Joylashuv qo'shish"
                  className="flex-1 bg-transparent text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none"
                />
              </div>

              {/* Quick actions */}
              <div className="flex items-center gap-4 border-t border-border pt-3">
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <Camera className="h-5 w-5" />
                  <span>Kamera</span>
                </button>
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <ImageIcon className="h-5 w-5" />
                  <span>Galereya</span>
                </button>
                <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
                  <Users className="h-5 w-5" />
                  <span>Belgilash</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
