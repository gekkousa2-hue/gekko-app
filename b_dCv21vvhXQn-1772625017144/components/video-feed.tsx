"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { Heart, MessageCircle, Send, Bookmark, Music, Play, Pause, Volume2, VolumeX } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { UserAvatar } from "./user-avatar"
import { users } from "@/lib/data"

interface VideoItem {
  id: string
  user: typeof users[0]
  thumbnail: string
  caption: string
  likes: number
  comments: number
  shares: number
  song: string
}

const videoItems: VideoItem[] = [
  {
    id: "v1",
    user: users[0],
    thumbnail: "/images/registan.jpg",
    caption: "Registon maydoni tungi ko'rinishi. Samarqandning ajoyib arxitekturasi! #Samarqand #Registon",
    likes: 14200,
    comments: 342,
    shares: 128,
    song: "O'zbek xalq kuyi - Lazgi",
  },
  {
    id: "v2",
    user: users[2],
    thumbnail: "/images/plov.jpg",
    caption: "Osh tayyorlash jarayoni. Haqiqiy Toshkent palovi retsepti! #OzbekOshi #Plov #Toshkent",
    likes: 28900,
    comments: 891,
    shares: 456,
    song: "Yulduz Usmonova - Birinchi muhabbat",
  },
  {
    id: "v3",
    user: users[3],
    thumbnail: "/images/chimgan.jpg",
    caption: "Chimgon tog'larida chang'i uchish. Qish mavsumi boshlandi! #Chimgon #QishSporti #Uzbekistan",
    likes: 9800,
    comments: 213,
    shares: 87,
    song: "Shahzoda - Aldagan sen",
  },
]

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`
  return n.toString()
}

function VideoCard({ video, isVisible }: { video: VideoItem; isVisible: boolean }) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [likeCount, setLikeCount] = useState(video.likes)
  const [showHeartAnimation, setShowHeartAnimation] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  function handleLike() {
    if (!liked) {
      setLikeCount((prev) => prev + 1)
      setShowHeartAnimation(true)
      setTimeout(() => setShowHeartAnimation(false), 800)
    } else {
      setLikeCount((prev) => prev - 1)
    }
    setLiked(!liked)
  }

  function handleDoubleTap() {
    if (!liked) {
      setLiked(true)
      setLikeCount((prev) => prev + 1)
    }
    setShowHeartAnimation(true)
    setTimeout(() => setShowHeartAnimation(false), 800)
  }

  return (
    <div
      className="relative flex h-[calc(100vh-56px)] w-full snap-start items-end md:h-screen"
      onDoubleClick={handleDoubleTap}
    >
      {/* Background Image / Video Placeholder */}
      <div className="absolute inset-0">
        <img
          src={video.thumbnail}
          alt={video.caption}
          className="h-full w-full object-cover"
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/10 to-foreground/30" />
      </div>

      {/* Play/Pause indicator on tap */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute inset-0 z-10 flex items-center justify-center"
        aria-label={isPlaying ? "To'xtatish" : "Ijro etish"}
      >
        <AnimatePresence>
          {!isPlaying && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 0.7, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-background/30 backdrop-blur-sm"
            >
              <Play className="ml-1 h-10 w-10 fill-card text-card" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      {/* Double-tap heart animation */}
      <AnimatePresence>
        {showHeartAnimation && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
          >
            <Heart className="h-28 w-28 fill-card text-card drop-shadow-lg" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right side action buttons */}
      <div className="absolute bottom-24 right-3 z-30 flex flex-col items-center gap-5 md:bottom-32">
        {/* Like */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={handleLike}
          className="flex flex-col items-center gap-1"
          aria-label="Yoqtirish"
        >
          <motion.div animate={liked ? { scale: [1, 1.4, 1] } : {}} transition={{ duration: 0.3 }}>
            <Heart className={`h-7 w-7 ${liked ? "fill-red-500 text-red-500" : "fill-card/20 text-card"}`} />
          </motion.div>
          <span className="text-xs font-medium text-card">{formatCount(likeCount)}</span>
        </motion.button>

        {/* Comment */}
        <button className="flex flex-col items-center gap-1" aria-label="Izohlar">
          <MessageCircle className="h-7 w-7 fill-card/20 text-card" />
          <span className="text-xs font-medium text-card">{formatCount(video.comments)}</span>
        </button>

        {/* Share */}
        <button className="flex flex-col items-center gap-1" aria-label="Ulashish">
          <Send className="h-7 w-7 text-card" />
          <span className="text-xs font-medium text-card">{formatCount(video.shares)}</span>
        </button>

        {/* Save */}
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => setSaved(!saved)}
          className="flex flex-col items-center gap-1"
          aria-label="Saqlash"
        >
          <Bookmark className={`h-7 w-7 ${saved ? "fill-card text-card" : "text-card"}`} />
        </motion.button>

        {/* Mute toggle */}
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-background/30 backdrop-blur-sm"
          aria-label={isMuted ? "Ovozni yoqish" : "Ovozni o'chirish"}
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-card" />
          ) : (
            <Volume2 className="h-4 w-4 text-card" />
          )}
        </button>
      </div>

      {/* Bottom content overlay */}
      <div className="relative z-20 flex w-full flex-col gap-3 p-4 pb-6 pr-16 md:pb-8">
        {/* User info */}
        <div className="flex items-center gap-3">
          <UserAvatar name={video.user.name} size="sm" />
          <span className="text-sm font-semibold text-card">{video.user.username}</span>
          <button className="rounded-md border border-card/60 px-3 py-0.5 text-xs font-semibold text-card transition-colors hover:bg-card/20">
            Kuzatish
          </button>
        </div>

        {/* Caption */}
        <p className="text-sm leading-snug text-card/95">{video.caption}</p>

        {/* Song */}
        <div className="flex items-center gap-2">
          <Music className="h-3.5 w-3.5 text-card/80" />
          <motion.p
            animate={isVisible && isPlaying ? { x: [0, -120, 0] } : {}}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="text-xs text-card/80"
          >
            {video.song}
          </motion.p>
        </div>

        {/* Progress bar */}
        {isVisible && isPlaying && (
          <div className="h-0.5 w-full overflow-hidden rounded-full bg-card/20">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              className="h-full rounded-full bg-card/70"
            />
          </div>
        )}
      </div>
    </div>
  )
}

export function VideoFeed() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [visibleIndex, setVisibleIndex] = useState(0)

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return
    const container = containerRef.current
    const scrollTop = container.scrollTop
    const itemHeight = container.clientHeight
    const newIndex = Math.round(scrollTop / itemHeight)
    setVisibleIndex(newIndex)
  }, [])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.addEventListener("scroll", handleScroll, { passive: true })
    return () => container.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  return (
    <div
      ref={containerRef}
      className="snap-y h-[calc(100vh-56px)] overflow-y-scroll scrollbar-hide md:h-screen"
    >
      {videoItems.map((video, index) => (
        <VideoCard key={video.id} video={video} isVisible={index === visibleIndex} />
      ))}
    </div>
  )
}
