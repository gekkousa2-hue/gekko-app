"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, TrendingUp, X } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { exploreCategories, posts } from "@/lib/data"

const trendingTags = [
  { tag: "#Toshkent", posts: "12.5k" },
  { tag: "#Samarqand", posts: "8.3k" },
  { tag: "#OzbekOshi", posts: "15.1k" },
  { tag: "#Uzbekistan", posts: "22.7k" },
  { tag: "#IpakYoli", posts: "6.9k" },
  { tag: "#Navro'z", posts: "9.4k" },
]

const exploreImages = [
  '/images/registan.jpg',
  '/images/plov.jpg',
  '/images/tashkent-city.jpg',
  '/images/minor-mosque.jpg',
  '/images/chimgan.jpg',
  '/images/chorsu-bazaar.jpg',
  '/images/bukhara.jpg',
  '/images/samsa.jpg',
  '/images/sport.jpg',
]

export function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [searchFocused, setSearchFocused] = useState(false)

  const filteredResults = searchQuery
    ? posts.filter(
        (p) =>
          p.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.location && p.location.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : []

  return (
    <div className="flex flex-col pb-4">
      {/* Search Bar */}
      <div className="sticky top-0 z-30 bg-card/95 px-4 py-3 backdrop-blur-md lg:top-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setTimeout(() => setSearchFocused(false), 200)}
            placeholder="Qidiruv..."
            className="w-full rounded-xl bg-secondary py-2.5 pl-10 pr-10 text-sm text-secondary-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-gekko/30"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              aria-label="Qidiruvni tozalash"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Search Results or Content */}
      <AnimatePresence mode="wait">
        {searchQuery && filteredResults.length > 0 ? (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="px-4"
          >
            <p className="mb-3 text-sm text-muted-foreground">
              {filteredResults.length} ta natija topildi
            </p>
            {filteredResults.map((post) => (
              <div key={post.id} className="mb-3 flex items-center gap-3 rounded-xl bg-card p-3">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                  <Image src={post.image} alt={post.caption} fill className="object-cover" sizes="56px" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-semibold text-card-foreground">{post.user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{post.caption}</p>
                </div>
              </div>
            ))}
          </motion.div>
        ) : searchQuery ? (
          <motion.div
            key="no-results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center px-4 py-16"
          >
            <Search className="mb-4 h-12 w-12 text-muted-foreground/40" />
            <p className="text-sm text-muted-foreground">Hech narsa topilmadi</p>
          </motion.div>
        ) : (
          <motion.div
            key="explore"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Categories */}
            <div className="px-4 pb-4">
              <h2 className="mb-3 text-base font-semibold text-foreground">Kategoriyalar</h2>
              <div className="flex gap-3 overflow-x-auto scrollbar-hide">
                {exploreCategories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                    className={`relative flex h-28 w-36 shrink-0 items-end overflow-hidden rounded-2xl transition-all ${
                      activeCategory === cat.id ? "ring-2 ring-gekko ring-offset-2 ring-offset-background" : ""
                    }`}
                  >
                    <Image src={cat.image} alt={cat.nameUz} fill className="object-cover" sizes="144px" />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 to-transparent" />
                    <div className="relative p-3">
                      <p className="text-sm font-semibold text-primary-foreground">{cat.nameUz}</p>
                      <p className="text-xs text-primary-foreground/80">
                        {cat.postCount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} post
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div className="px-4 pb-4">
              <div className="mb-3 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-gekko" />
                <h2 className="text-base font-semibold text-foreground">Trendda</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingTags.map((item) => (
                  <button
                    key={item.tag}
                    className="rounded-full bg-secondary px-4 py-2 text-sm text-secondary-foreground transition-colors hover:bg-accent"
                  >
                    <span className="font-medium">{item.tag}</span>
                    <span className="ml-1.5 text-xs text-muted-foreground">{item.posts}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Explore Grid */}
            <div className="px-4">
              <h2 className="mb-3 text-base font-semibold text-foreground">Kashf qiling</h2>
              <div className="grid grid-cols-3 gap-1">
                {exploreImages.map((img, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2, delay: i * 0.05 }}
                    className={`relative overflow-hidden ${
                      i % 5 === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`Kashfiyot ${i + 1}`}
                      fill
                      className="object-cover transition-transform hover:scale-105"
                      sizes="(max-width: 640px) 33vw, 200px"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
