"use client"

import { motion } from "framer-motion"
import type { Post } from "@/lib/data"
import { StoriesBar } from "./stories-bar"
import { PostCard } from "./post-card"

interface FeedPageProps {
  posts: Post[]
}

export function FeedPage({ posts }: FeedPageProps) {
  return (
    <div className="flex flex-col">
      <StoriesBar />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col"
      >
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <PostCard post={post} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
