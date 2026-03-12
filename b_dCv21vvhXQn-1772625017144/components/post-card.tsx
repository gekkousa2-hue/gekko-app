"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, MapPin, BadgeCheck } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import type { Post } from "@/lib/data"
import { UserAvatar } from "./user-avatar"

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [likeCount, setLikeCount] = useState(post.likes)
  const [showComments, setShowComments] = useState(false)
  const [showHeartAnimation, setShowHeartAnimation] = useState(false)
  const [commentText, setCommentText] = useState("")
  const [comments, setComments] = useState(post.comments)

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

  function handleAddComment() {
    if (!commentText.trim()) return
    const newComment = {
      id: `new-${Date.now()}`,
      user: { id: 'current', name: 'Sardor Alimov', username: 'sardor_alimov', avatar: '' },
      text: commentText,
      timeAgo: "Hozir",
    }
    setComments((prev) => [...prev, newComment])
    setCommentText("")
  }

  return (
    <article className="border-b border-border bg-card">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <UserAvatar name={post.user.name} size="sm" />
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-card-foreground">{post.user.username}</span>
              {post.user.isVerified && (
                <BadgeCheck className="h-3.5 w-3.5 fill-gekko text-foreground" />
              )}
            </div>
            {post.location && (
              <div className="flex items-center gap-0.5 text-xs text-muted-foreground">
                <MapPin className="h-3 w-3" />
                <span>{post.location}</span>
              </div>
            )}
          </div>
        </div>
        <button className="text-card-foreground" aria-label="Ko'proq">
          <MoreHorizontal className="h-5 w-5" />
        </button>
      </div>

      {/* Image */}
      <div className="relative aspect-square w-full cursor-pointer" onDoubleClick={handleDoubleTap}>
        <Image
          src={post.image}
          alt={post.caption}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, 640px"
        />
        <AnimatePresence>
          {showHeartAnimation && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <Heart className="h-24 w-24 fill-primary-foreground text-primary-foreground drop-shadow-lg" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-4">
          <motion.button
            whileTap={{ scale: 0.8 }}
            onClick={handleLike}
            className="transition-colors"
            aria-label={liked ? "Yoqtirishni bekor qilish" : "Yoqtirish"}
          >
            <motion.div
              animate={liked ? { scale: [1, 1.3, 1] } : {}}
              transition={{ duration: 0.3 }}
            >
              <Heart
                className={`h-6 w-6 ${liked ? "fill-red-500 text-red-500" : "text-card-foreground"}`}
              />
            </motion.div>
          </motion.button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="text-card-foreground"
            aria-label="Izohlar"
          >
            <MessageCircle className="h-6 w-6" />
          </button>
          <button className="text-card-foreground" aria-label="Ulashish">
            <Send className="h-6 w-6" />
          </button>
        </div>
        <motion.button
          whileTap={{ scale: 0.8 }}
          onClick={() => setSaved(!saved)}
          aria-label={saved ? "Saqlashni bekor qilish" : "Saqlash"}
        >
          <Bookmark
            className={`h-6 w-6 ${saved ? "fill-card-foreground text-card-foreground" : "text-card-foreground"}`}
          />
        </motion.button>
      </div>

      {/* Likes */}
      <div className="px-4 pb-1">
        <p className="text-sm font-semibold text-card-foreground">
          {likeCount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ta yoqtirish
        </p>
      </div>

      {/* Caption */}
      <div className="px-4 pb-2">
        <p className="text-sm text-card-foreground">
          <span className="font-semibold">{post.user.username}</span>{" "}
          {post.caption}
        </p>
      </div>

      {/* Comments Toggle */}
      {comments.length > 0 && (
        <button
          className="px-4 pb-1 text-sm text-muted-foreground"
          onClick={() => setShowComments(!showComments)}
        >
          {showComments
            ? "Izohlarni yashirish"
            : `${comments.length} ta izohni ko'rish`}
        </button>
      )}

      {/* Comments Section */}
      <AnimatePresence>
        {showComments && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="flex flex-col gap-2 px-4 py-2">
              {comments.map((comment) => (
                <div key={comment.id} className="flex items-start gap-2">
                  <UserAvatar name={comment.user.name} size="sm" className="mt-0.5 h-6 w-6 text-[10px]" />
                  <div className="flex-1">
                    <p className="text-sm text-card-foreground">
                      <span className="font-semibold">{comment.user.username}</span>{" "}
                      {comment.text}
                    </p>
                    <span className="text-xs text-muted-foreground">{comment.timeAgo}</span>
                  </div>
                </div>
              ))}
            </div>
            {/* Add comment */}
            <div className="flex items-center gap-2 border-t border-border px-4 py-3">
              <UserAvatar name="Sardor Alimov" size="sm" className="h-7 w-7 text-[10px]" />
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddComment()}
                placeholder="Izoh qo'shish..."
                className="flex-1 bg-transparent text-sm text-card-foreground placeholder:text-muted-foreground focus:outline-none"
              />
              {commentText.trim() && (
                <button
                  onClick={handleAddComment}
                  className="text-sm font-semibold text-gekko"
                >
                  Joylash
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Timestamp */}
      <div className="px-4 pb-3 pt-1">
        <span className="text-xs text-muted-foreground">{post.timeAgo}</span>
      </div>
    </article>
  )
}
